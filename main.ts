f=require('fs'),p='/input/'+f.readdirSync('/input')
f.writeFileSync(p.replace('input','output').replace(/in$/,'out'),f.readFileSync(p,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))
