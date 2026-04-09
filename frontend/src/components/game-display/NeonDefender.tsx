import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { WebView } from 'react-native-webview';

type NeonDefenderProps = {
  style?: ViewStyle;
  fireTick?: number;
};

const PLAYER_Y_POS = 90;
const MONSTER_SIZE = 6;
const BULLET_SPEED = 2.0;
const BASE_SPAWN_RATE_MS = 800;
const PLAYER_X_FIXED = 50;

const getNeonDefenderHTML = () => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>Neon Defender - Standalone</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@500;700&display=swap" rel="stylesheet">
  <style>
    html, body { width: 100%; height: 100%; margin: 0; overflow: hidden; background: #000; }
    body {
      overscroll-behavior: none;
      touch-action: none;
      font-family: 'Rajdhani', sans-serif;
      user-select: none;
      -webkit-user-select: none;
    }
    .cyber-grid {
      background-image:
        linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px);
      background-size: 40px 40px;
      background-position: center top;
      transform: perspective(500px) rotateX(60deg) translateY(-100px) scale(2);
      animation: gridMove 2s linear infinite;
      opacity: 0.3;
    }
    @keyframes gridMove {
      0% { background-position: 0 0; }
      100% { background-position: 0 40px; }
    }
    .game-layer { position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; }
    #game-container { position: relative; width: 100%; height: 100%; perspective: 500px; }
  </style>
</head>
<body class="text-cyan-50 h-screen w-screen">
  <div id="game-container">
    <div class="absolute inset-0 cyber-grid pointer-events-none z-0"></div>
    <div id="monsters-layer" class="game-layer z-10"></div>
    <div id="bullets-layer" class="game-layer z-20"></div>
    <div id="player" class="absolute bottom-0 z-30 transition-all duration-75"
         style="left: 50%; top: 90%; transform: translate(-50%, -50%);">
      <div class="relative">
        <div class="absolute -bottom-4 left-1/2 -translate-x-1/2 w-4 h-8 bg-cyan-400 blur-md animate-pulse"></div>
        <div class="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[30px] border-b-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
      </div>
    </div>
  </div>

  <script>
  // From gameplay.html with tap-to-fire added for mobile
  // RN can also request a shot via postMessage({type:'fire'})
  // and we attach a listener below.
  const PLAYER_Y_POS = 90;
  const MONSTER_SIZE = 6;
  const BULLET_SPEED = 2.0;
  const BASE_SPAWN_RATE_MS = 800;
  const PLAYER_X_FIXED = 50;

  let audioCtx = null;
  const getAudioContext = () => {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioCtx;
  };

  const playShootSound = (isPowered = false) => {
    try {
      const ctx = getAudioContext();
      if (ctx.state === 'suspended') ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      if (isPowered) {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(300, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.4);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        osc.start(); osc.stop(ctx.currentTime + 0.4);
      } else {
        osc.type = 'square';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
        osc.start(); osc.stop(ctx.currentTime + 0.15);
      }
    } catch (e) {}
  };

  const playExplosionSound = () => {
    try {
      const ctx = getAudioContext();
      if (ctx.state === 'suspended') ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(100, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
      osc.start(); osc.stop(ctx.currentTime + 0.15);
    } catch (e) {}
  };

  const state = { monsters: [], bullets: [], lastTime: Date.now(), spawnTimer: 0, isSpawnPaused: false, shotCount: 0 };
  const monstersLayer = document.getElementById('monsters-layer');
  const bulletsLayer = document.getElementById('bullets-layer');

  function createId(){ return Math.random().toString(36).substr(2, 9); }

  function gameLoop() {
    const now = Date.now();
    const dt = Math.min(now - state.lastTime, 50);
    state.lastTime = now;
    state.spawnTimer += dt;
    updateLogic(dt);
    render();
    requestAnimationFrame(gameLoop);
  }

  function updateLogic(dt) {
    const currentMonsterCount = state.monsters.length;
    if (state.isSpawnPaused) {
      if (currentMonsterCount <= 5) state.isSpawnPaused = false;
    } else {
      if (currentMonsterCount > 20) state.isSpawnPaused = true;
    }
    if (!state.isSpawnPaused) {
      let currentSpawnRate = BASE_SPAWN_RATE_MS;
      if (currentMonsterCount > 5) currentSpawnRate = 1200;
      if (currentMonsterCount > 10) currentSpawnRate = 1500;
      if (state.spawnTimer > currentSpawnRate) {
        spawnMonster();
        state.spawnTimer = 0;
      }
    }
    state.bullets.forEach(b => {
      let closest = null; let minDistSq = Infinity;
      state.monsters.forEach(m => {
        if (m.y > -5 && m.y < 95) {
          const distSq = (m.x - b.x)**2 + (m.y - b.y)**2;
          if (distSq < minDistSq) { minDistSq = distSq; closest = m; }
        }
      });
      if (closest) {
        const dx = closest.x - b.x; const dy = closest.y - b.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist > 0) { b.vx = (dx/dist) * BULLET_SPEED; b.vy = (dy/dist) * BULLET_SPEED; }
      } else if (b.vx === 0 && b.vy === 0) {
        b.vy = -BULLET_SPEED;
      }
      b.x += b.vx * (dt/16); b.y += b.vy * (dt/16);
    });
    const usedBullets = new Set();
    state.monsters.forEach(m => {
      if (m.y < 85) { m.y += m.speed * (dt/16); }
      if (m.hp > 0) {
        state.bullets.forEach(b => {
          if (usedBullets.has(b.id)) return;
          const dx = Math.abs(b.x - m.x); const dy = Math.abs(b.y - m.y);
          if (dx < (m.width/2 + b.width/2) && dy < (m.height/2 + b.height/2)) {
            m.hp = 0; playExplosionSound();
            if (!b.isPowered) { usedBullets.add(b.id); }
          }
        });
      }
    });
    state.bullets = state.bullets.filter(b => !usedBullets.has(b.id) && b.y > -10 && b.y < 110 && b.x > -10 && b.x < 110);
    state.monsters = state.monsters.filter(m => m.hp > 0);
  }

  function spawnMonster() {
    const types = ['basic', 'basic', 'basic', 'fast', 'tank'];
    const type = types[Math.floor(Math.random() * types.length)];
    let speed = 0.15; let hp = 1;
    let color = 'shadow-[0_0_15px_#d946ef] text-fuchsia-400'; let symbol = '◈';
    if (type === 'fast') { speed = 0.3; color = 'shadow-[0_0_15px_#facc15] text-yellow-400'; symbol = '⚡'; }
    else if (type === 'tank') { speed = 0.08; color = 'shadow-[0_0_20px_#ef4444] text-red-500'; symbol = '⫸'; }
    state.monsters.push({ id: createId(), x: Math.random() * (100 - ${MONSTER_SIZE}), y: -10, width: ${MONSTER_SIZE}, height: ${MONSTER_SIZE}, color, speed, type, hp, symbol });
  }

  function fire() {
    state.shotCount++;
    const isPowered = state.shotCount % 3 === 0;
    playShootSound(isPowered);
    state.bullets.push({ id: createId(), x: ${PLAYER_X_FIXED}, y: ${PLAYER_Y_POS} - 4, width: isPowered ? 8 : 1.5, height: isPowered ? 8 : 1.5, vx: 0, vy: -${BULLET_SPEED}, isPowered });
  }

  function render() {
    syncDomEntities(monstersLayer, state.monsters, createMonsterEl, updateMonsterEl);
    syncDomEntities(bulletsLayer, state.bullets, createBulletEl, updateBulletEl);
  }

  function syncDomEntities(container, entities, createFn, updateFn) {
    const currentIds = new Set(entities.map(e => e.id));
    Array.from(container.children).forEach(child => { if (!currentIds.has(child.id)) child.remove(); });
    entities.forEach(entity => {
      let el = document.getElementById(entity.id);
      if (!el) { el = createFn(entity); container.appendChild(el); }
      updateFn(el, entity);
    });
  }

  function createMonsterEl(m) {
    const el = document.createElement('div');
    el.id = m.id;
    el.className = \`absolute flex items-center justify-center font-bold text-2xl transition-transform \${m.color}\`;
    el.style.transform = 'translate(-50%, -50%)';
    el.style.textShadow = '0 0 10px currentColor';
    const inner = document.createElement('div');
    inner.className = \`w-full h-full border-2 border-current rounded-sm flex items-center justify-center bg-black/50 backdrop-blur-sm \${m.type === 'fast' ? 'rotate-45' : ''}\`;
    inner.textContent = m.symbol;
    el.appendChild(inner);
    return el;
  }

  function updateMonsterEl(el, m) {
    el.style.left = \`\${m.x}%\`; el.style.top = \`\${m.y}%\`;
    el.style.width = \`\${m.width}%\`; el.style.height = \`\${m.height}%\`;
  }

  function createBulletEl(b) {
    const el = document.createElement('div');
    el.id = b.id;
    el.className = 'absolute flex items-center justify-center';
    el.innerHTML = \`
      <div class="relative w-full h-full">
        <div class="warhead absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-3/4 rounded-t-full"></div>
        <div class="fins absolute bottom-1/4 left-1/2 -translate-x-1/2 w-full h-1/4">
          <div class="fin-l absolute bottom-0 left-0 w-1/3 h-full rounded-tl-md skew-y-12"></div>
          <div class="fin-r absolute bottom-0 right-0 w-1/3 h-full rounded-tr-md -skew-y-12"></div>
          <div class="engine absolute bottom-0 left-1/3 w-1/3 h-1/2 bg-gray-800"></div>
        </div>
        <div class="flame absolute top-[75%] left-1/2 -translate-x-1/2 w-1/3 h-1/3 blur-sm animate-pulse rounded-b-full"></div>
      </div>\`;
    const warhead = el.querySelector('.warhead');
    const finL = el.querySelector('.fin-l');
    const finR = el.querySelector('.fin-r');
    const flame = el.querySelector('.flame');
    if (b.isPowered) {
      warhead.className += ' bg-orange-500';
      warhead.style.boxShadow = '0 0 20px 4px rgba(245, 158, 11, 0.8), inset 0 0 10px rgba(255,255,255,0.5)';
      finL.className += ' bg-orange-700'; finR.className += ' bg-orange-700'; flame.className += ' bg-yellow-300';
    } else {
      warhead.className += ' bg-cyan-400';
      warhead.style.boxShadow = '0 0 10px 2px rgba(34, 211, 238, 0.8), inset 0 0 5px rgba(255,255,255,0.5)';
      finL.className += ' bg-cyan-700'; finR.className += ' bg-cyan-700'; flame.className += ' bg-cyan-200';
    }
    return el;
  }

  function updateBulletEl(el, b) {
    el.style.left = \`\${b.x}%\`; el.style.top = \`\${b.y}%\`;
    el.style.width = b.isPowered ? '3rem' : '1rem';
    el.style.height = b.isPowered ? '5rem' : '2rem';
    const angle = Math.atan2(b.vy, b.vx) * (180 / Math.PI) + 90;
    el.style.transform = \`translate(-50%, -50%) rotate(\${angle}deg)\`;
  }

  // Disable manual shooting (touch/keyboard). Only RN messages can trigger fire().
  function onMessage(event){
    try{
      const data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data;
      if (data && data.type === 'fire') {
        fire();
      }
    }catch(e){}
  }
  document.addEventListener('message', onMessage);
  window.addEventListener('message', onMessage);
  requestAnimationFrame(gameLoop);
  </script>
</body>
</html>`;

const NeonDefender: React.FC<NeonDefenderProps> = ({ style, fireTick }) => {
  const webRef = useRef<WebView>(null);
  useEffect(() => {
    if (fireTick !== undefined) {
      webRef.current?.postMessage(JSON.stringify({ type: 'fire' }));
    }
  }, [fireTick]);

  return (
    <View style={[styles.container, style]}>
      <WebView
        ref={webRef}
        source={{ html: getNeonDefenderHTML() }}
        style={styles.webView}
        javaScriptEnabled
        domStorageEnabled
        originWhitelist={['*']}
        scrollEnabled={false}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        allowsInlineMediaPlayback
        mediaPlaybackRequiresUserAction={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    aspectRatio: 1,
    maxWidth: 380,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.5)',
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  webView: {
    width: '100%',
    height: '100%',
    backgroundColor: 'transparent',
  },
});

export default NeonDefender;

