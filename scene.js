const stage = document.querySelector('#stage');
const cube = document.querySelector('#cube');
let pitch = -24, yaw = 34, pointer;
function render() {
  pitch = Math.max(-80, Math.min(80, pitch));
  cube.style.setProperty('--rx', pitch + 'deg');
  cube.style.setProperty('--ry', yaw + 'deg');
}
function reset() { pitch = -24; yaw = 34; render(); }
stage.addEventListener('pointerdown', (e) => {
  if (!e.isPrimary || e.button !== 0) return;
  pointer = { id: e.pointerId, x: e.clientX, y: e.clientY };
  stage.setPointerCapture(e.pointerId);
});
stage.addEventListener('pointermove', (e) => {
  if (e.pointerId !== pointer?.id) return;
  yaw += (e.clientX - pointer.x) * .7;
  pitch -= (e.clientY - pointer.y) * .7;
  pointer.x = e.clientX; pointer.y = e.clientY; render();
});
stage.addEventListener('lostpointercapture', () => { pointer = undefined; });
stage.addEventListener('keydown', (e) => {
  switch (e.key) {
    case 'ArrowLeft': yaw -= 12; break;
    case 'ArrowRight': yaw += 12; break;
    case 'ArrowUp': pitch -= 12; break;
    case 'ArrowDown': pitch += 12; break;
    case 'Home': reset(); break;
    default: return;
  }
  e.preventDefault(); render();
});
document.querySelector('#reset').addEventListener('click', reset);
