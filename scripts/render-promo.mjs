import {chromium} from 'playwright';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {mkdir, writeFile, rm} from 'node:fs/promises';
import {resolve} from 'node:path';

// Render actual project geometry at a deterministic 24 fps, independent of the
// recorder's wall-clock speed. No capture/debug interface ships in the app.
const out=resolve('output'),fps=24,seconds=48,width=1920,height=1080;
await mkdir(out,{recursive:true});
const wav=resolve(out,'.promo-score.wav'),video=resolve(out,'brick-world-promo.mp4');

// Original, light toy-piano/electronic score, generated locally.
const rate=48000,samples=new Float32Array(rate*seconds);
const frequency=note=>440*2**((note-69)/12);
function note(at,midi,length,gain,bass=false) {
  const first=Math.round(at*rate),count=Math.min(Math.round(length*rate),samples.length-first),f=frequency(midi);
  for(let i=0;i<count;i++) {
    const t=i/rate,attack=Math.min(1,t/.009),envelope=attack*Math.exp(-t/(bass?.3:.24))*Math.min(1,(length-t)/.04);
    const tone=Math.sin(2*Math.PI*f*t)+(bass?.14:.28)*Math.sin(2*Math.PI*f*2*t)+.08*Math.sin(2*Math.PI*f*3.01*t);
    samples[first+i]+=tone*envelope*gain;
  }
}
const chords=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,67]],pattern=[0,2,1,3,2,1,3,2];
for(let bar=0;bar<24;bar++) {
  const chord=chords[bar%4],at=bar*2;
  for(let i=0;i<8;i++)note(at+i*.25,chord[pattern[i]]+12,.85,.13);
  note(at,chord[0]-12,1.1,.23,true);note(at+1,chord[0]-12,.9,.17,true);
  for(let beat=0;beat<4;beat++) {
    const first=Math.round((at+beat*.5)*rate);
    for(let i=0;i<rate*.16&&first+i<samples.length;i++) {
      const t=i/rate;
      samples[first+i]+=.15*Math.sin(2*Math.PI*(45*t+50*.025*(1-Math.exp(-t/.025))))*Math.exp(-t*30);
    }
  }
}
const pcm=Buffer.alloc(44+samples.length*4);
pcm.write('RIFF');pcm.writeUInt32LE(pcm.length-8,4);pcm.write('WAVEfmt ',8);pcm.writeUInt32LE(16,16);pcm.writeUInt16LE(1,20);pcm.writeUInt16LE(2,22);pcm.writeUInt32LE(rate,24);pcm.writeUInt32LE(rate*4,28);pcm.writeUInt16LE(4,32);pcm.writeUInt16LE(16,34);pcm.write('data',36);pcm.writeUInt32LE(samples.length*4,40);
for(let i=0;i<samples.length;i++) {
  const t=i/rate,fade=Math.min(1,t/.8,(seconds-t)/2.5),value=Math.round(Math.tanh(samples[i])*.72*fade*32767);
  pcm.writeInt16LE(value,44+i*4);pcm.writeInt16LE(value,46+i*4);
}
await writeFile(wav,pcm);

const browser=await chromium.launch({headless:true,channel:process.env.BROWSER_CHANNEL??'chrome'});
const encoder=spawn('ffmpeg',['-hide_banner','-loglevel','error','-y','-f','image2pipe','-vcodec','mjpeg','-framerate',String(fps),'-i','pipe:0','-i',wav,'-c:v','h264_videotoolbox','-b:v','12M','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','-shortest',video],{stdio:['pipe','ignore','inherit']});
const encoded=once(encoder,'close');
try {
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1});
  page.on('pageerror',error=>{throw error;});
  await page.route('**/src/main.ts*',async route=>{
    const response=await route.fetch();
    await route.fulfill({response,body:await response.text()+'\nrenderer.setAnimationLoop(null);window.__film={THREE,renderer,scene,camera,park,player,walkSurface,renderScene,landmarks};'});
  });
  await page.goto(process.env.TEST_URL??'http://localhost:5175/?view=overview');
  await page.waitForFunction(()=>window.__film,null,{timeout:120000});
  await page.locator('#loadingScreen').waitFor({state:'detached'});
  await page.evaluate(()=>document.fonts.ready);
  await page.evaluate(({width,height})=>{
    const q=window.__film,T=q.THREE;
    q.renderer.setPixelRatio(1);q.renderer.setSize(width,height);q.camera.aspect=width/height;
    const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
    const ctx=canvas.getContext('2d');q.canvas=canvas;q.ctx=ctx;
    const up=new T.Vector3(0,1,0),at=new T.Vector3(),offset=new T.Vector3();
    const ease=x=>x*x*(3-2*x);
    const shots=[
      {start:0,end:5,id:'overview',title:'把想象，',second:'拼成一座乐园。',tag:'A LITTLE WORLD. A BIG ADVENTURE.'},
      {start:5,end:14,id:'overview',title:'整个乐园，一眼心动。',tag:'360° 全景探索  /  每个角落，都有惊喜'},
      {start:14,end:21,id:'entrance',title:'从大门出发，让好奇带路。',tag:'积木街道  /  缤纷建筑  /  会走动的小小游客'},
      {start:21,end:28,id:'kingdom-castle',title:'童话与冒险，就在下一转角。',tag:'走进城堡园区，发现积木里的奇妙世界'},
      {start:28,end:38,id:'player',title:'这一次，你就是主角。',tag:'控制乐高小人  /  自由行走  /  加速跑步'},
      {start:38,end:43,id:'portrait',title:'小小的你，大大的冒险。',tag:'桌面与手机，随时走进这座乐园'},
      {start:43,end:48,id:'overview',title:'下一站，你的积木冒险。',tag:'BRICK WORLD  /  让想象，即刻发生'},
    ];
    function text(value,x,y,size,color='#fff',weight=700) {ctx.fillStyle=color;ctx.font=`${weight} ${size}px "PingFang SC", "Noto Sans SC", sans-serif`;ctx.fillText(value,x,y);}
    q.frame=(time)=>{
      const index=shots.findIndex(s=>time>=s.start&&time<s.end),shot=shots[Math.max(0,index)],u=(time-shot.start)/(shot.end-shot.start);
      q.player.root.visible=shot.id==='player'||shot.id==='portrait';q.camera.fov=q.player.root.visible?39:42;q.camera.updateProjectionMatrix();
      q.park.update(18000+time*1000);
      if(shot.id==='player') {
        const elapsed=time-shot.start,speed=elapsed>5?4.2:2,z=60-Math.min(5,elapsed)*2-Math.max(0,elapsed-5)*4.2,x=-19.5;
        q.player.root.position.set(x,q.walkSurface.heightAt(x,z,.67)??.67,z);q.player.root.rotation.y=Math.PI;
        q.player.pose(speed/24,elapsed>5,1/24);
        at.copy(q.player.root.position).add(new T.Vector3(0,1,0));offset.set(3.8-u*2,3.1,6.6-u*.9);q.camera.position.copy(at).add(offset);
      } else if(shot.id==='portrait') {
        q.player.root.position.set(-19.5,.67,56);q.player.root.rotation.y=Math.PI*.82;q.player.pose(0,false,.15);
        at.copy(q.player.root.position).add(new T.Vector3(0,.88,0));
        const a=Math.PI*.75+u*.48;offset.set(Math.sin(a)*4.5,1.45,Math.cos(a)*4.5);q.camera.position.copy(at).add(offset);
      } else {
        const landmark=q.landmarks.find(l=>l.id===shot.id);
        at.copy(landmark.lookAt);offset.copy(typeof landmark.position==='function'?landmark.position():landmark.position).sub(at);
        if(shot.id==='overview') {offset.multiplyScalar(index===0?1.06-u*.09:index===6?.94+u*.12:1.02-u*.09);offset.applyAxisAngle(up,index===1?-.15+u*.3:index===6?.18-u*.12:-.1+u*.09);}
        else {offset.multiplyScalar(1.03-ease(u)*.25);offset.applyAxisAngle(up,-.12+u*.24);}
        q.camera.position.copy(at).add(offset);
      }
      q.camera.lookAt(at);q.renderScene();ctx.drawImage(q.renderer.domElement,0,0,width,height);
      const shade=ctx.createLinearGradient(0,height*.42,0,height);shade.addColorStop(0,'rgba(12,28,31,0)');shade.addColorStop(1,'rgba(12,28,31,.85)');ctx.fillStyle=shade;ctx.fillRect(0,0,width,height);
      if(index===0){const g=ctx.createLinearGradient(0,0,width*.85,0);g.addColorStop(0,'rgba(12,28,31,.83)');g.addColorStop(1,'rgba(12,28,31,0)');ctx.fillStyle=g;ctx.fillRect(0,0,width,height);}
      ctx.fillStyle='rgba(12,28,31,.7)';ctx.beginPath();ctx.roundRect(66,48,364,101,14);ctx.fill();
      ctx.beginPath();ctx.roundRect(width-381,58,312,64,12);ctx.fill();
      ctx.fillStyle='#ffda38';ctx.beginPath();ctx.roundRect(84,64,44,50,7);ctx.fill();
      for(const x of [96,115])for(const y of [77,99]){ctx.fillStyle='#ffeb93';ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.fill();}
      text('BRICK WORLD',150,100,31,'#fff',800);text('一砖一瓦，拼出想象',151,129,16,'rgba(255,255,255,.8)',500);
      text('THE PARK, ALIVE.',width-354,102,20,'rgba(255,255,255,.86)',600);
      const alpha=Math.min(1,Math.max(0,(time-shot.start)/.65));ctx.globalAlpha=alpha;
      if(index===0){text(shot.tag,90,430,21,'#ffda38',600);text(shot.title,84,566,104);text(shot.second,84,700,104,'#ffda38');text('全景模型 · 小人漫游 · 缤纷探索',90,778,30,'rgba(255,255,255,.84)',500);}
      else {ctx.fillStyle='#ffda38';ctx.fillRect(88,839,44,5);text(String(index).padStart(2,'0')+'  /  EXPLORE',151,852,20,'#ffda38',600);text(shot.title,84,940,65);text(shot.tag,89,994,25,'rgba(255,255,255,.84)',500);}
      ctx.globalAlpha=1;ctx.fillStyle='#ffda38';ctx.fillRect(0,height-5,width*time/48,5);
      const edge=Math.min(1,(time-shot.start)/.24,(shot.end-time)/.24,time/.8,(48-time)/.75);
      if(edge<1){ctx.fillStyle=`rgba(11,23,28,${1-Math.max(0,edge)})`;ctx.fillRect(0,0,width,height);}
      return canvas.toDataURL('image/jpeg',.94).split(',')[1];
    };
  },{width,height});
  for(let frame=0;frame<seconds*fps;frame++) {
    const jpg=Buffer.from(await page.evaluate(t=>window.__film.frame(t),frame/fps),'base64');
    if(encoder.exitCode!==null)throw new Error(`ffmpeg exited ${encoder.exitCode}`);
    if(!encoder.stdin.write(jpg))await Promise.race([once(encoder.stdin,'drain'),encoded.then(([code])=>{throw new Error(`ffmpeg exited ${code}`);})]);
    if([10*fps,30*fps,36*fps,40*fps].includes(frame))await writeFile(resolve(out,frame===10*fps?'brick-world-promo-poster.jpg':`.promo-review-${frame/fps}.jpg`),jpg);
    if(frame%(fps*4)===0)console.log(`Rendering ${Math.round(frame/fps)} / ${seconds}s`);
  }
  encoder.stdin.end();
  const [code]=await encoded;if(code!==0)throw new Error(`ffmpeg exited ${code}`);
  console.log(video);
} finally {
  await browser.close();encoder.stdin.destroy();if(encoder.exitCode===null)encoder.kill();await rm(wav,{force:true});
}
