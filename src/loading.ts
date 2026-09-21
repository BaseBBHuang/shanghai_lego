const screen=document.querySelector<HTMLElement>('#loadingScreen');
const app=document.querySelector<HTMLElement>('#app');
const status=document.querySelector<HTMLElement>('#loadingStatus');
const progress=document.querySelector<HTMLElement>('#loadingProgress');
const number=document.querySelector<HTMLElement>('#loadingNumber');
const bar=document.querySelector<HTMLElement>('#loadingBar');
const steps=[...document.querySelectorAll<HTMLElement>('[data-loading-step]')];
let current=0;

/** Yield a paint before CPU-heavy construction; hidden tabs can still finish. */
function paint() {
  return new Promise<void>(resolve=>{
    let frame=0,task=0;
    const finish=()=>{cancelAnimationFrame(frame);window.clearTimeout(task);window.clearTimeout(fallback);resolve();};
    const fallback=window.setTimeout(finish,80);
    frame=requestAnimationFrame(()=>{task=window.setTimeout(finish,0);});
  });
}

export async function loadingStage(value:number,message:string,step:number) {
  if(!screen)return;
  current=Math.max(current,Math.min(100,value));
  if(status)status.textContent=message;
  if(number)number.textContent=String(Math.round(current)).padStart(2,'0');
  if(bar)bar.style.transform=`scaleX(${current/100})`;
  progress?.setAttribute('aria-valuenow',String(Math.round(current)));
  progress?.setAttribute('aria-valuetext',message);
  steps.forEach((item,index)=>{
    item.classList.toggle('is-done',index<step);
    item.classList.toggle('is-current',index===step);
    if(index===step)item.setAttribute('aria-current','step');else item.removeAttribute('aria-current');
  });
  await paint();
}

export async function finishLoading() {
  await loadingStage(100,'乐园已就绪，出发！',4);
  if(app){app.inert=false;app.setAttribute('aria-busy','false');}
  if(!screen)return;
  screen.classList.add('is-leaving');screen.setAttribute('aria-hidden','true');
  const remove=()=>screen.remove();
  screen.addEventListener('transitionend',event=>{if(event.target===screen)remove();},{once:true});
  // Covers reduced motion and backgrounds where transition events may not fire.
  setTimeout(remove,matchMedia('(prefers-reduced-motion:reduce)').matches?0:650);
}

export function loadingFailed(error:unknown) {
  console.error('Park loading failed:',error);
  if(!screen)return;
  screen.dataset.state='error';
  if(status)status.textContent='乐园暂时没能准备好，请重试';
  progress?.setAttribute('aria-valuetext','加载失败，请重新加载');
  const retry=document.querySelector<HTMLButtonElement>('#loadingRetry');
  if(retry){retry.hidden=false;retry.addEventListener('click',()=>location.reload(),{once:true});}
}
