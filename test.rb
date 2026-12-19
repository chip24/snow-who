require_relative 'server'
require 'stringio'
@server = build_server(listen: false)
def request(path, data=nil, status=200)
  body = data ? data.to_json : ''
  raw = "#{data ? 'POST' : 'GET'} #{path} HTTP/1.1\r\nHost: localhost\r\nContent-Type: application/json\r\nContent-Length: #{body.bytesize}\r\n\r\n#{body}"
  req = WEBrick::HTTPRequest.new(@server.config)
  req.parse(StringIO.new(raw))
  res = WEBrick::HTTPResponse.new(@server.config)
  @server.service(req,res)
  raise res.status.to_s unless res.status == status
  return JSON.parse(res.body) if data
  res.body.close if res.body.respond_to?(:close)
end
def play(player, action, id=nil, status=200)
  request('/game',player.slice('key','code').merge(action:action,id:id),status)
end
traits=JSON.parse(File.read('public/traits.json'))
raise unless traits.size == 24 && traits.uniq.size == 24 && traits.all?{|s| s.match?(/^[01]{8}$/)}
raise unless traits.map(&:chars).transpose.all?{|xs| xs.count('1')==12}
%w[/ /index.html /app.js /style.css /traits.json].each{|path| request(path)}
24.times{|n| request("/#{n}.png")}
a=play({},'create')
b=play({'code'=>a['code']},'join')
play({'code'=>a['code']},'join',nil,400)
a=play(a,'poll')
raise if a['answer'] || b['answer'] || a['secret']==b['secret']
play(b,'ask',1,400)
raise unless play(b,'flip',0)['flips']==[0] && play(a,'poll')['flips'].empty?
raise unless play(a,'ask',1)['log'].last.last == (traits[b['secret']][1]=='1')
play(b,'ask',3)
wrong=(b['secret']+1)%24
raise if play(a,'guess',wrong)['winner']
play(b,'ask',4)
raise unless play(a,'guess',(wrong+1)%24)['winner']==1
play(a,'again')
b=play(b,'again')
raise unless b['log'].empty? && play(a,'guess',b['secret'])['winner']==0
puts 'Game tests passed'
%w[snow elf tree cookie deer gift].each do |theme|
  host = request('/game', {'action'=>'create','theme'=>theme})
  guest = play({'code'=>host['code']},'join')
  raise unless [host,guest].all?{|seat| seat['theme']==theme}
  8.times do |index|
    raise unless play(host,'ask',index)['log'].last.last == (traits[guest['secret']][index]=='1')
    play(guest,'ask',index)
  end
  play(host,'guess',guest['secret'])
  play(host,'again')
  raise unless play(guest,'again')['theme']==theme
end
puts 'All six sets passed'
