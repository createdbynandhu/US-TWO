// Only encrypted payloads are accepted. The server cannot decrypt them.
export const newChat=()=>({keys:[null,null],messages:[],typing:[0,0],read:[0,0],delivered:[0,0],seq:0,bytes:0});
const b64=/^[A-Za-z0-9_-]+$/;
export function validEnvelope(v,max=560000){return !!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===2&&typeof v.iv==='string'&&v.iv.length===16&&b64.test(v.iv)&&typeof v.data==='string'&&v.data.length>=23&&v.data.length<=max&&b64.test(v.data);}
export function chatState(r,i,since=0,keysOnly=false){const c=r.chat;return {keys:c.keys,messages:keysOnly?[]:c.messages.filter(m=>m.id>since),last:c.seq,typing:c.typing[1-i]>Date.now(),read:c.read[1-i],delivered:c.delivered[1-i],unread:c.messages.filter(m=>m.from!==i&&m.id>c.read[i]).length};}
export function chatAction(r,i,b,need){const c=r.chat;switch(b.action){case 'key':{const k=b.key;need(k&&k.kty==='EC'&&k.crv==='P-256'&&typeof k.x==='string'&&typeof k.y==='string'&&k.x.length===43&&k.y.length===43&&b64.test(k.x)&&b64.test(k.y),400,'Invalid public key.');const clean={kty:'EC',crv:'P-256',x:k.x,y:k.y};need(!c.keys[i]||JSON.stringify(c.keys[i])===JSON.stringify(clean),409,'Your encryption key changed. Start a new room.');c.keys[i]=clean;break;}
case 'send':{need(r.players.length===2&&c.keys.every(Boolean),409,'Connect to your partner first.');need(validEnvelope(b.payload),400,'Invalid encrypted message.');need(c.messages.length<250&&c.bytes+b.payload.data.length<=4000000,429,'Room chat storage is full. Start a new room to continue.');c.bytes+=b.payload.data.length;c.messages.push({id:++c.seq,from:i,at:Date.now(),payload:b.payload});c.typing[i]=0;break;}
case 'typing':c.typing[i]=Date.now()+3000;break;
case 'read':case 'delivered':need(Number.isInteger(b.id)&&b.id>=0&&b.id<=c.seq,400,'Invalid message receipt.');c[b.action][i]=Math.max(c[b.action][i],b.id);if(b.action==='read')c.delivered[i]=Math.max(c.delivered[i],b.id);break;
default:need(false,400,'Unknown chat action.');}}
