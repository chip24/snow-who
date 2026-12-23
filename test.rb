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
%w[snow elf boys tree cookie deer gift].each do |theme|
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
puts 'All seven sets passed'

cards = JSON.parse(File.read('public/app.js').split('const sheets=').last.split('function illustrated').first.strip)
trees = cards.fetch('tree').fetch('rows')
gifts = cards.fetch('gift').fetch('rows')
raise unless trees.size == 24 && trees.uniq.size == 24 && trees.all?{|x| x.match?(/^[01]{8}$/)}
raise unless gifts.size == 24 && gifts.uniq.size == 24 && gifts.all?{|x| x.match?(/^[01]{2}[0-3][01]{2}$/)}
tops = trees.group_by{|x| x[0]+x[3]}
raise unless tops.keys.sort == %w[00 01 10]
tops.each_value do |group|
  raise unless group.size == 8 && [1,2,4,5,6,7].all?{|i| group.count{|x| x[i]=='1'} == 4}
end
%w[0 1 2 3].each do |pattern|
  group = gifts.select{|x| x[2]==pattern}
  raise unless group.size == 6 && [0,1,3,4].all?{|i| group.count{|x| x[i]=='1'} == 3}
end
puts 'Topper and wrapping counts passed'

boys = cards.fetch('boys').fetch('rows')
raise unless boys.size == 24 && boys.uniq.size == 24
raise unless boys.all?{|row| row.match?(/^[01][0-3][01][01][0-2][0-2][01][01][0-3]$/)}
[2,4,2,2,3,3,2,2,4].each_with_index do |choices,i|
  choices.times{|v| raise unless boys.count{|row| row[i]==v.to_s}==24/choices}
end
raise unless boys.group_by{|row|row[2,2]}.values.map(&:size)==[6,6,6,6]
%w[boys extras].each{|sheet|request("/#{sheet}.png")}
puts "Male Elves balance and assets passed"
