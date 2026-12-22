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
%w[snow elf tree cookie deer gift].each do |theme|
  a=request('/game',{action:'create',theme:theme,name:'Ann'})
  b=request('/game',{action:'join',code:a['code'],name:'Jo'})
  a=play(a,'poll')
  raise unless a['players']==%w[Ann Jo] && b['theme']==theme
  raise unless play(b,'flip',0)['flips']==[0] && play(a,'poll')['flips'].empty?
  wrong=(a['secret']+1)%24
  raise unless play(b,'guess',wrong)['misses']==1
  play(a,'flip',2)
  play(b,'flip',1)
  restored=play(b,'show_all')
  raise unless restored['flips'].empty? && restored['secret']==b['secret'] && restored['misses']==1
  raise unless restored['log'].size==1 && play(a,'poll')['flips']==[2]
  raise unless play(b,'guess',wrong)['winner']==0
  play(a,'again')
  b=play(b,'again')
  raise unless b['players']==%w[Ann Jo] && play(a,'guess',b['secret'])['winner']==0
end
puts 'All six sets passed'
