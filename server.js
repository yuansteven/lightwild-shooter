const http = require('http');
const fs = require('fs');
const path = require('path');
const WebSocket = require('ws');
const server = http.createServer((req,res)=>{
  const file = new URL(req.url, 'http://localhost').pathname === '/' ? 'multiplayer.html' : new URL(req.url, 'http://localhost').pathname.slice(1);
  const full = path.join(__dirname,file);
  if(!fs.existsSync(full)) return res.writeHead(404).end();
  res.writeHead(200,{'Content-Type':file.endsWith('.html')?'text/html':'application/javascript'});res.end(fs.readFileSync(full));
});
const wss = new WebSocket.Server({server});
const rooms = new Map();
wss.on('connection',ws=>{
  let room, id;
  ws.on('message',raw=>{
    let m; try{m=JSON.parse(raw)}catch{return}
    if(m.type==='join'){
      room=m.room||'demo'; id=Math.random().toString(36).slice(2,8);
      if(!rooms.has(room)) rooms.set(room,new Set()); const peers=rooms.get(room);
      if(peers.size>=2) return ws.send(JSON.stringify({type:'full'}));
      ws.id=id;peers.add(ws);ws.send(JSON.stringify({type:'welcome',id}));
      peers.forEach(p=>p!==ws&&p.send(JSON.stringify({type:'peer',id}))); return;
    }
    if(!room)return; const peers=rooms.get(room)||new Set(); if(m.type==='ready'){ws.ready=true; if([...peers].length===2 && [...peers].every(p=>p.ready)) for(const p of peers) p.send(JSON.stringify({type:'ready'})); return;} for(const p of peers) if(p!==ws&&p.readyState===1) p.send(JSON.stringify({...m,from:id}));
  });
  ws.on('close',()=>{if(room&&rooms.has(room)){rooms.get(room).delete(ws);for(const p of rooms.get(room))p.send(JSON.stringify({type:'left',id}));if(!rooms.get(room).size)rooms.delete(room)}});
});
server.listen(process.env.PORT || 8080,()=>console.log('微光枪战 server ready'));
