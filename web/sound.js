// Synthesized lute, frame drum and metallic impact partials. No external samples.
let ac,master,musicTimer,beat=0,muted=false,noiseBuffer;
function wake(){
 if(muted||document.hidden)return;
 try{
 if(!ac){
 ac=new AudioContext();master=ac.createGain();master.gain.value=.42;master.connect(ac.destination);
 noiseBuffer=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);
 let a=noiseBuffer.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
 musicTimer=setInterval(score,225);
 }
 if(ac.state==='suspended')ac.resume();
 }catch{}
}
function note(hz,amp,life,delay=0,kind='sine',to=0){
 if(!ac||muted||ac.state!=='running')return;
 let t=ac.currentTime+delay, g=ac.createGain(),v;
 if(kind==='noise'){
 v=ac.createBufferSource();v.buffer=noiseBuffer;let f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=hz;if(to)f.frequency.exponentialRampToValueAtTime(to,t+life);v.connect(f);f.connect(g)
 }else{
 v=ac.createOscillator();v.type=kind;v.frequency.value=hz;if(to)v.frequency.exponentialRampToValueAtTime(to,t+life);v.connect(g)
 }
 g.connect(master);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(amp,t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+life);v.start(t);v.stop(t+life+.01)
}
function lute(h,v=.1,t=0){note(h,v,1.25,t,'triangle');note(h*2.007,v*.55,.59,t);note(h*3,v*.18,.31,t);note(h,v*.27,.9,t+.16)}
function score(){
 if(muted||!ac||document.hidden||ac.state!=='running')return;
 let battle=typeof fight!='undefined'&&fight, i=beat++%64,b=[146.83,130.81,116.54,110][i>>4],k=i%16;
 if(!(k%8)){lute(b,.135);note(b/2,.15,2.4);lute(b*1.5,.055,.042)}
 if(battle){
 if([0,3,6,8,12,14].includes(k)){note(110,.25,.33,0,'sine',43);note(280,.27,.17,0,'noise')}
 if(k%4===2)lute(b*(k===14?2.66:2),.085)
 }else{
 let m=[2,0,3,0,2.5,0,0,2.25,0,0,2,3,0,0,0,0][k];
 if(m)lute(b*m,.095)
 }
}
function sound(s){
 if(s==='hit'){note(147,.7,.24,0,'sine',42);note(980,.55,.23,0,'noise',160);note(1800,.075,.23)}
 else if(s==='parry'){[771,1230,2077,3180].forEach((f,i)=>note(f,.21/(i+1),.7));note(4000,.35,.14,0,'noise')}
 else if(s==='swing')note(240,.48,.26,0,'noise',4200);
 else if(s==='step')note(225,.45,.18,0,'noise');
 else if(s==='crowd'){for(let i=0;i<5;i++)note(520+i*70,.21,.92,i*.1,'noise',1100)}
 else if(s==='buy'){lute(622,.17);lute(932,.14,.09)}
 else if(s==='win'||s==='loss'){(s==='win'?[220,330,440,554,660,880]:[294,220,174,146]).forEach((f,i)=>lute(f,.23,i*.17))}
 else if(s==='warn'){note(330,.28,.32);note(660,.23,.35,.08)}
 else note(495,.07,.13,0,'triangle',327)
}
window.silence=()=>{if(ac)ac.suspend()};
document.addEventListener('visibilitychange',()=>document.hidden?silence():wake());
