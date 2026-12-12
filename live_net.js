/* Live-Netz für das Mythos-Duell: MQTT über WebSocket (zwei öffentliche Broker). Ausweich ?broker=bc nur zum Testen im selben Browser. Gleiche Technik wie die Einstieg_live-Dateien. */
(function(){"use strict";
const TE=new TextEncoder(),TD=new TextDecoder();
function mqStr(s){const b=TE.encode(s);return [b.length>>8,b.length&255,...b];}
function mqLen(n){const o=[];do{let d=n%128;n=Math.floor(n/128);if(n>0)d|=128;o.push(d);}while(n>0);return o;}
function mqPacket(h,body){return new Uint8Array([h,...mqLen(body.length),...body]);}
class MqttLink{
  constructor(url,cid,onMsg,onStatus){this.url=url;this.cid=cid;this.onMsg=onMsg;this.onStatus=onStatus;this.subs=new Set();this.up=false;this.buf=new Uint8Array(0);this.pid=1;this.tries=0;this.connect();}
  connect(){clearTimeout(this.rt);clearInterval(this.ping);let ws;
    try{ws=new WebSocket(this.url,["mqtt"]);}catch(e){this.retry();return;}
    this.ws=ws;ws.binaryType="arraybuffer";
    const guard=setTimeout(()=>{if(!this.up){try{ws.close();}catch(e){}}},9000);
    ws.onopen=()=>{ws.send(mqPacket(0x10,[...mqStr("MQTT"),4,0x02,0,30,...mqStr(this.cid+"-"+Math.random().toString(36).slice(2,6))]));};
    ws.onmessage=(ev)=>{const d=new Uint8Array(ev.data);const nb=new Uint8Array(this.buf.length+d.length);nb.set(this.buf);nb.set(d,this.buf.length);this.buf=nb;this.parse();};
    ws.onclose=()=>{clearTimeout(guard);this.up=false;clearInterval(this.ping);this.onStatus();this.retry();};
    ws.onerror=()=>{};}
  retry(){this.tries++;const w=Math.min(15000,800*Math.pow(1.6,this.tries));this.rt=setTimeout(()=>this.connect(),w);}
  parse(){while(this.buf.length>=2){let mult=1,len=0,i=1,b;
      do{if(i>=this.buf.length)return;b=this.buf[i++];len+=(b&127)*mult;mult*=128;}while(b&128);
      if(this.buf.length<i+len)return;
      const type=this.buf[0]>>4,flags=this.buf[0]&15,body=this.buf.subarray(i,i+len);this.buf=this.buf.slice(i+len);
      if(type===2){if(body[1]===0){this.up=true;this.tries=0;for(const t of this.subs)this.sendSub(t);
          this.ping=setInterval(()=>{try{this.ws.send(new Uint8Array([0xC0,0]));}catch(e){}},20000);this.onStatus(true);}else{try{this.ws.close();}catch(e){}}}
      else if(type===3){const tl=(body[0]<<8)|body[1];const topic=TD.decode(body.subarray(2,2+tl));let p=2+tl;const qos=(flags>>1)&3;
        if(qos>0){const id=(body[p]<<8)|body[p+1];p+=2;if(qos===1){try{this.ws.send(new Uint8Array([0x40,2,id>>8,id&255]));}catch(e){}}}
        let payload=null;try{payload=JSON.parse(TD.decode(body.subarray(p)));}catch(e){}
        if(payload!==null)this.onMsg(topic,payload);}}}
  sendSub(t){const id=this.pid=(this.pid%60000)+1;try{this.ws.send(mqPacket(0x82,[id>>8,id&255,...mqStr(t),0]));}catch(e){}}
  subscribe(t){this.subs.add(t);if(this.up)this.sendSub(t);}
  publish(t,obj,retain){if(!this.up)return false;const body=[...mqStr(t),...TE.encode(JSON.stringify(obj))];
    try{this.ws.send(mqPacket(retain?0x31:0x30,body));return true;}catch(e){return false;}}
}
class BcLink{ /* nur zum Testen in einem Browser: ?broker=bc */
  constructor(cid,onMsg,onStatus){this.up=true;this.subs=new Set();this.ch=new BroadcastChannel(window.LIVE_NS||"mythosduell1");this.ch.onmessage=(e)=>{if(this.subs.has(e.data.t))onMsg(e.data.t,e.data.p);};setTimeout(()=>onStatus(true),50);}
  subscribe(t){this.subs.add(t);} publish(t,obj){this.ch.postMessage({t,p:obj});return true;}
}
const BR=new URLSearchParams(location.search).get("broker");
const BROKERS=BR&&BR!=="bc"?[BR]:["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt"];
const NS=(window.LIVE_NS||"mythosduell1")+"/";
function rnd(n){const a="abcdefghijkmnpqrstuvwxyz23456789";let s="";const r=crypto.getRandomValues(new Uint8Array(n));for(const x of r)s+=a[x%a.length];return s;}
class Net{
  constructor(onMsg,onStatus){this.cid="c"+rnd(9);this.seen=new Map();this.onMsg=onMsg;
    const cb=()=>onStatus(this.count());
    this.links=BR==="bc"?[new BcLink(this.cid,(t,p)=>this.recv(t,p),cb)]:BROKERS.map(u=>new MqttLink(u,this.cid,(t,p)=>this.recv(t,p),cb));}
  count(){return {up:this.links.filter(l=>l.up).length,all:this.links.length};}
  recv(t,p){if(p&&p.mid){if(this.seen.has(p.mid))return;this.seen.set(p.mid,Date.now());if(this.seen.size>4000)this.seen.clear();}this.onMsg(t.slice(NS.length),p);}
  sub(t){this.links.forEach(l=>l.subscribe(NS+t));}
  pub(t,obj,retain){obj.mid=rnd(12);let ok=false;this.links.forEach(l=>{if(l.publish(NS+t,obj,retain))ok=true;});return ok;}
}
window.LiveNet={Net:Net,rnd:rnd,broker:BR};
})();
