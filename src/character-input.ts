import type { MoveInput } from './character-motion';

const movementKeys=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight']);
type Action='up'|'down'|'left'|'right'|'run';

/** Pointer capture supports direction + sprint on separate fingers, with reliable release. */
export function createCharacterInput(container:HTMLElement,enabled:()=>boolean) {
  const keys=new Set<string>(),pointers=new Map<number,Action>();
  const buttons=[...container.querySelectorAll<HTMLButtonElement>('[data-control]')];
  function held(action:Action) { return [...pointers.values()].includes(action); }
  function paint() { for(const button of buttons)button.setAttribute('aria-pressed',String(held(button.dataset.control as Action))); }
  function clear() { keys.clear();pointers.clear();paint(); }
  for(const button of buttons) {
    button.addEventListener('pointerdown',event=>{
      if(!enabled()||event.button>0)return;
      event.preventDefault();button.setPointerCapture(event.pointerId);
      pointers.set(event.pointerId,button.dataset.control as Action);paint();
    });
    const release=(event:PointerEvent)=>{pointers.delete(event.pointerId);paint();};
    button.addEventListener('pointerup',release);
    button.addEventListener('pointercancel',release);
    button.addEventListener('lostpointercapture',release);
    button.addEventListener('contextmenu',event=>event.preventDefault());
  }
  window.addEventListener('keydown',event=>{
    const target=event.target as HTMLElement;
    if(!enabled()||target.matches('input,textarea,select,[contenteditable="true"]'))return;
    if(movementKeys.has(event.code)) {event.preventDefault();keys.add(event.code);}
  });
  window.addEventListener('keyup',event=>keys.delete(event.code));
  window.addEventListener('blur',clear);
  document.addEventListener('visibilitychange',clear);
  return {clear,read():MoveInput {
    if(!enabled()) {clear();return {x:0,forward:0,running:false};}
    return {
      x:Number(held('right')||keys.has('KeyD')||keys.has('ArrowRight'))-Number(held('left')||keys.has('KeyA')||keys.has('ArrowLeft')),
      forward:Number(held('up')||keys.has('KeyW')||keys.has('ArrowUp'))-Number(held('down')||keys.has('KeyS')||keys.has('ArrowDown')),
      running:held('run')||keys.has('ShiftLeft')||keys.has('ShiftRight'),
    };
  }};
}
