window.GPBots={
 create(team,climate,teams,startTime){
  return [1,2,3].map(i=>{
   const t=(team+i)%8;
   return{
    n:'CPU '+teams[t][0],c:t,d:-i*9,x:i%2?3:-3,v:0,max:74+i*3,
    cf:{gomas:climate==3&&i<3?3:1},lap:0,ls:startTime,best:0,pen:0,fin:0
   }
  })
 },
 update(bots,dt,{lapDistance,laps,segmentLength,curvature,climate,startTime,now}){
  bots.forEach(bot=>{
   if(bot.d>=lapDistance*(bot.lap+1)){
    const time=(now-bot.ls)/1000;
    bot.best=bot.best?Math.min(bot.best,time):time;
    bot.ls=now;
    bot.lap++;
   }
   if(!bot.fin&&bot.d>=lapDistance*laps)bot.fin=(now-startTime)/1000;
   bot.home??=bot.x;
   bot.x+=(bot.home-bot.x)*Math.min(1,dt*.8);
   const section=((Math.floor(bot.d/segmentLength)%curvature.length)+curvature.length)%curvature.length;
   const corner=Math.abs(curvature[section]);
   bot.v+=((bot.max-corner*6)*(climate==3?(bot.cf.gomas==3?.9:.8):1)*(1-.008*bot.lap)-bot.v)*dt*.45;
   bot.d+=bot.v*dt;
  })
 }
};
