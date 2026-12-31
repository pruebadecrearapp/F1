(function(global){
 // Nombres de archivos dentro de ./audio, sin la extensión .mp3.
 const AUDIO_FILES=[];
 let AC,master,engOsc,engGain,engSrc,skidGain,noiseBuf,lastCount=null,mute=false,volume=50;
 const buffers={};
 try{mute=localStorage.getItem('gp-mute')=='1'}catch(_){}
 function source(buffer,dest,looping){
  const node=AC.createBufferSource();
  node.buffer=buffer;node.loop=looping;node.connect(dest);node.start();
  return node
 }
 function init(){
  if(AC){if(AC.state=='suspended')AC.resume();return}
  const Ctx=typeof AudioContext!='undefined'?AudioContext:global.webkitAudioContext;
  if(!Ctx)return;
  AC=new Ctx();master=AC.createGain();master.connect(AC.destination);
  noiseBuf=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);
  const data=noiseBuf.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
  engGain=AC.createGain();engGain.gain.value=0;engGain.connect(master);
  engOsc=AC.createOscillator();engOsc.type='sawtooth';engOsc.connect(engGain);engOsc.start();
  const filter=AC.createBiquadFilter();filter.type='bandpass';filter.frequency.value=1400;
  skidGain=AC.createGain();skidGain.gain.value=0;filter.connect(skidGain);skidGain.connect(master);
  const hiss=source(noiseBuf,filter,true);
  AUDIO_FILES.forEach(name=>fetch('audio/'+name+'.mp3')
   .then(r=>r.ok?r.arrayBuffer():Promise.reject())
   .then(bytes=>AC.decodeAudioData(bytes))
   .then(decoded=>{
    buffers[name]=decoded;
    if(name=='motor'){engOsc.disconnect();engSrc=source(decoded,engGain,true)}
    if(name=='derrape'){hiss.stop();source(decoded,skidGain,true)}
   })
   .catch(()=>{}));
 }
 function beep(freq,duration,level,delay=0,type='square'){
  const oscillator=AC.createOscillator(),gain=AC.createGain(),time=AC.currentTime+delay;
  oscillator.type=type;oscillator.frequency.value=freq;
  gain.gain.setValueAtTime(Math.max(.001,level),time);
  gain.gain.exponentialRampToValueAtTime(.001,time+duration);
  oscillator.connect(gain);gain.connect(master);
  oscillator.start(time);oscillator.stop(time+duration)
 }
 function thud(freq,duration,level){
  const filter=AC.createBiquadFilter(),gain=AC.createGain(),time=AC.currentTime;
  filter.type='lowpass';filter.frequency.value=freq;
  gain.gain.setValueAtTime(Math.max(.001,level),time);
  gain.gain.exponentialRampToValueAtTime(.001,time+duration);
  filter.connect(gain);gain.connect(master);
  source(noiseBuf,filter,false).stop(time+duration)
 }
 const synth={
  choque_auto:level=>thud(1800,.25,level*.8),
  choque_muro:level=>thud(600,.4,level),
  pit:level=>{beep(900,.08,level*.25);beep(1200,.08,level*.25,.12)},
  semaforo:(level,rate)=>beep(440*rate,.18,level*.25),
  monedas:level=>{beep(1320,.1,level*.2);beep(1760,.2,level*.2,.09)},
  podio:level=>[523,659,784,1047].forEach((freq,i)=>beep(freq,.35,level*.25,i*.16,'triangle'))
 };
 function play(name,level=1,rate=1){
  if(!AC||mute)return;
  if(buffers[name]){
   const gain=AC.createGain();gain.gain.value=level;gain.connect(master);
   source(buffers[name],gain,false).playbackRate.value=rate;
  }else if(synth[name])synth[name](level,rate)
 }
 function update(state){
  if(!AC)return;
  master.gain.value=mute?0:volume/100;
  const speed=Math.max(0,state.speed||0),live=!!state.live;
  const gear=Math.min(7,speed/12|0),rpm=(speed-gear*12)/12;
  if(engSrc)engSrc.playbackRate.value=.7+gear*.07+rpm*.6;
  else engOsc.frequency.value=60+gear*12+rpm*108;
  engGain.gain.value=live?(engSrc ? .5 : .07):0;
  const lockUp=state.braking&&speed>30&&Math.abs(state.steering)>.5;
  const skid=live&&speed>6?Math.max(state.slide||0,state.understeer ? .25 : 0,state.spinning ? .5 : 0,lockUp ? .3 : 0):0;
  skidGain.gain.value=Math.min(.45,skid);
  if(!live){lastCount=null;return}
  const count=Math.ceil(state.countdown/1000);
  if(count!==lastCount&&count>=0&&count<=3)play('semaforo',1,count?1:2);
  lastCount=count
 }
 function toggleMute(){
  mute=!mute;
  try{localStorage.setItem('gp-mute',mute?'1':'0')}catch(_){}
  updateMuteLabel()
 }
 function updateMuteLabel(){const button=document.getElementById('mute');if(button)button.textContent=mute?'Sonido: no':'Sonido: sí'}
 function setVolume(value){volume=Math.max(0,Math.min(100,+value||0))}
 global.GPSound={init,play,update,toggleMute,setVolume,isMuted:()=>mute};
 global.addEventListener('pointerdown',init);
 global.addEventListener('keydown',init);
 const ready=()=>{const button=document.getElementById('mute');if(button)button.addEventListener('click',toggleMute);updateMuteLabel()};
 if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready()
})(window);
