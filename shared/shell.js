// 三个游戏共用的外壳：画质、最高分、浮层切换、静音 / 暂停按钮、切后台自动暂停
export const MOBILE = matchMedia('(pointer: coarse)').matches;

// 渲染分辨率系数：逻辑画布永远是 1080×1920，实际像素按屏幕大小缩放
export function quality() {
  const h = Math.min(innerHeight, innerWidth * 16 / 9);
  const dpr = Math.min(devicePixelRatio || 1, 2);
  let q = Math.max(0.45, Math.min(1, h * dpr / 1920));
  if (MOBILE) q = Math.min(q, 0.7);
  const forced = +new URLSearchParams(location.search).get('q');
  if (forced > 0) q = Math.min(1, forced);
  return Math.round(q * 100) / 100;
}

export const best = {
  get(k) { try { return +localStorage.getItem('gd:' + k) || 0; } catch { return 0; } },
  set(k, v) { try { localStorage.setItem('gd:' + k, String(v)); } catch { /* 隐私模式 */ } },
};

export function show(id) {
  document.querySelectorAll('.overlay').forEach(o => { o.classList.toggle('show', o.id === id); o.inert = o.id !== id; });
  document.body.classList.toggle('playing', !id);
}

// 右上角：静音 + 暂停。回调由各游戏自己实现
export function chrome({ onMute, onPause, canPause }) {
  const wrap = document.createElement('div');
  wrap.id = 'chrome';
  wrap.innerHTML = '<button id="pauseBtn" aria-label="暂停 Pause">⏸</button><button id="muteBtn" aria-label="静音 Mute">🔊</button>';
  document.getElementById('stage').appendChild(wrap);
  let muted = false;
  try { muted = localStorage.getItem('gd:muted') === '1'; } catch {}
  const mb = wrap.querySelector('#muteBtn');
  const apply = () => { mb.textContent = muted ? '🔇' : '🔊'; onMute(muted); };
  mb.addEventListener('click', e => { e.stopPropagation(); muted = !muted; try { localStorage.setItem('gd:muted', muted ? '1' : '0'); } catch {} apply(); });
  wrap.querySelector('#pauseBtn').addEventListener('click', e => { e.stopPropagation(); onPause(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && canPause()) onPause(); });
  apply();
  return { get muted() { return muted; } };
}
