require 'webrick'
require 'json'
require 'securerandom'

class Games
  def initialize
    @rooms = {}
  end

  def player
    {key: SecureRandom.hex(20), misses: 0, flips: []}
  end

  def start(room)
    pair = (0...24).to_a.sample(2)
    room[:players].each_with_index do |p,i|
      p.merge!(player.merge(key: p[:key], secret: pair[i]))
    end
    room.merge!(winner: nil, log: [], again: [])
  end

  def call(data)
    action, code = data.values_at('action','code')
    if %w[create join].include?(action)
      name = data['name'].to_s.strip
      raise 'Enter a name or nickname.' unless name.length.between?(1,20)
    end
    if action == 'create'
      @rooms.delete_if { |_,r| Time.now - r[:seen] > 7200 }
      loop do
        code = Array.new(5){'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[SecureRandom.random_number(32)]}.join
        break unless @rooms.key?(code)
      end
      theme = data.fetch('theme','snow')
      raise 'Pick a set.' unless %w[snow elf boys tree cookie deer gift].include?(theme)
      @rooms[code] = {theme: theme, players: [player.merge(name: name)], seen: Time.now}
    end
    r = @rooms[code]
    raise 'Check your code or start a new game.' unless r && Time.now - r[:seen] <= 7200
    players = r[:players]
    if action == 'join'
      raise 'This game is full.' if players.size == 2
      players << player.merge(name: name)
      start(r)
    end
    i = %w[create join].include?(action) ? players.size-1 : players.index{|p| p[:key] == data['key']}
    raise 'Please join again.' unless i
    p = players[i]
    other = players[1-i]
    n = data['id']
    r[:seen] = Time.now
    case action
    when 'again'
      raise 'Finish this round first.' unless r[:winner]
      r[:again] |= [i]
      start(r) if r[:again].size == 2
    when 'show_all'
      raise 'Round is not active.' unless other && !r[:winner]
      p[:flips].clear
    when 'flip','guess'
      raise 'Round is not active.' unless other && !r[:winner]
      raise 'Pick a card.' unless n.is_a?(Integer) && n.between?(0,23)
      if action == 'flip'
        p[:flips].include?(n) ? p[:flips].delete(n) : p[:flips] << n
      else
        yes = n == other[:secret]
        p[:misses] += 1 unless yes
        r[:winner] = i if yes
        r[:winner] = 1-i if p[:misses] == 2
        r[:log] << [i,action,n,yes]
      end
    when 'create','join','poll'
    else
      raise 'Unknown action.'
    end
    p.merge(theme: r[:theme], code: code, me: i, ready: !!other, players: players.map{|seat| seat[:name]}, winner: r[:winner],
            log: r[:log], again: r[:again], answer: r[:winner] && other[:secret])
  end
end

def build_server(listen: true)
  Dir.chdir(__dir__)
  games = Games.new
  lock = Mutex.new
  server = WEBrick::HTTPServer.new(DoNotListen: !listen, Port: ENV.fetch('PORT',3000).to_i, BindAddress: '0.0.0.0',
    DocumentRoot: File.expand_path('public'), AccessLog: [])
  server.mount_proc '/game' do |req,res|
    res['Content-Type'] = 'application/json'
    res['Cache-Control'] = 'no-store'
    begin
      raise 'Invalid request' unless req.request_method == 'POST' && req['content-type'] == 'application/json'
      data = JSON.parse(req.body)
      res.body = lock.synchronize { games.call(data).to_json }
    rescue RuntimeError, JSON::ParserError => e
      res.status = 400
      res.body = {error: e.message}.to_json
    end
  end
  server
end

if __FILE__ == $0
  server = build_server
  %w[INT TERM].each{|sig| trap(sig){server.shutdown}}
  server.start
end
