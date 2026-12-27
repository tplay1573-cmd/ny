/* ============================================================================
   NY Gift Site — Template Engine v4 (2026 -> 2027)
   - Clean final UI: NO top theme/music selector bars (only sleek mute button)
   - 1 to 3 customizable Memory Pages: uniform non-overlapping responsive grid
     where each tap reveals the next photo/video/Telegram-circle in place
   - Rich multi-instrument ensemble AudioEngine (6 distinct musical arrangements + custom MP3)
   - Full multi-correct Quiz (2-5 options, multiple correct checkboxes, custom right/wrong texts)
   - 16 Gift Unwrapping styles across 4 interactive mechanics:
       * 3 metallic scratch foils (gold, silver, platinum) — no % text on label
       * 10 tearing gift-wrap papers (jagged paper tear + flying scraps + paper rip SFX)
       * Ribbon Gift Box (untie bow -> lid flies off)
       * 3 signature bonus mechanics: Melting Frost Window, 3 Wax Seals, 5-Tap Magic Cracker
   - Custom certificate typography (font, sizes, horizontal & vertical alignment) + PNG export
   ============================================================================ */

(function (global) {
  'use strict';

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeJsonForScript(obj) {
    return JSON.stringify(obj)
      .replace(/</g, '\\u003c')
      .replace(/>/g, '\\u003e')
      .replace(/&/g, '\\u0026')
      .replace(/\u2028/g, '\\u2028')
      .replace(/\u2029/g, '\\u2029');
  }

  function generateGiftHtml(rawConfig) {
    const config = Object.assign({
      theme: 'romance',
      musicTrack: 'yolochka',
      sceneImages: {},
      badgeText: '✨ Новогодний подарок · 2027',
      recipientName: 'Для Ани',
      introSubtitle: 'Нажми на конверт — внутри тёплые моменты и подарок под обёрткой',
      openButtonText: 'Открыть подарок ✨',
      pages: [],
      wishesEnabled: true,
      wishesBadge: '✨ Главное на 2027 год',
      wishesTitle: 'Почему ты — человек года',
      wishesSubtitle: 'Три тёплых слова от души',
      wishesItems: [],
      plansEnabled: true,
      plansBadge: '🎯 Контракт на 2027 год',
      plansTitle: 'Наши планы на 2027',
      plansSubtitle: 'Нажми на каждый пункт, чтобы утвердить ✨',
      plansItems: [],
      predictionEnabled: true,
      predictionBadge: '🔮 Новогоднее предсказание',
      predictionTitle: 'Твоё предсказание на 2027',
      predictionText: 'В 2027 году тебя ждёт неожиданное путешествие, много тёплых вечеров и исполнение желания, о котором ты пока молчишь ✨',
      scratchHeader: 'А теперь — главный подарок 🎁',
      scratchSubheader: 'Раскрой свой подарок',
      scratchThreshold: 62,
      wrapperStyle: 'scratch_gold',
      wrapperImage: '',
      prizeBadge: 'ПЕРСОНАЛЬНЫЙ СЕРТИФИКАТ',
      prizeTitle: 'Ужин в нашем любимом месте + главный сюрприз под ёлкой',
      finalWish: 'Спасибо тебе за каждый день 2026 года. Пусть 2027-й будет ещё теплее, ярче и счастливее!',
      senderSign: 'С любовью, Максим ❤️',
      couponFooter: 'Действительно весь 2027 год ✨',
      certStyle: {
        fontFamily: 'Cormorant Garamond',
        titleSize: 27,
        wishSize: 14,
        textAlign: 'center',
        verticalAlign: 'space-between'
      },
      customAudio: ''
    }, rawConfig || {});

    // Embed ONLY the active theme's background photo so every exported site is lightweight
    const outConfig = Object.assign({}, config);
    if (outConfig.sceneImages && typeof outConfig.sceneImages === 'object') {
      const activeKey = outConfig.theme || 'romance';
      const trimmed = {};
      if (outConfig.sceneImages[activeKey]) trimmed[activeKey] = outConfig.sceneImages[activeKey];
      outConfig.sceneImages = trimmed;
    }

    const pageTitle = escapeHtml((outConfig.recipientName || 'Новогодний подарок') + ' — 2027 ✨');
    const embeddedConfig = safeJsonForScript(outConfig);

    return `<!DOCTYPE html>
<html lang="ru" data-theme="${escapeHtml(outConfig.theme || 'romance')}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
<meta name="theme-color" content="#14070d">
<title>${pageTitle}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,600&family=Manrope:wght@400;500;600;700;800&family=Marck+Script&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,600&display=swap" rel="stylesheet">
<style>
  :root,
  [data-theme="romance"] {
    --bg-1: #1a0710; --bg-2: #340e20; --bg-3: #10040a;
    --glow-a: rgba(238, 102, 146, 0.34); --glow-b: rgba(247, 203, 120, 0.28);
    --scrim-top: rgba(18, 5, 11, 0.56); --scrim-mid: rgba(20, 6, 12, 0.16); --scrim-bot: rgba(16, 4, 10, 0.76);
    --accent: #f6d591; --accent-strong: #ffe7b0;
    --btn-grad: linear-gradient(135deg, #fbe0a3 0%, #df9b4b 52%, #f7cf7c 100%);
    --btn-text: #250b12;
    --card-bg: rgba(22, 8, 15, 0.58); --card-border: rgba(247, 212, 140, 0.38);
    --text-main: #fff9f5; --text-muted: rgba(255, 238, 240, 0.86);
  }
  [data-theme="fireplace"] {
    --bg-1: #1b0c05; --bg-2: #3b1908; --bg-3: #120703;
    --glow-a: rgba(255, 134, 48, 0.38); --glow-b: rgba(255, 206, 110, 0.30);
    --scrim-top: rgba(22, 9, 3, 0.54); --scrim-mid: rgba(26, 10, 4, 0.14); --scrim-bot: rgba(18, 7, 2, 0.74);
    --accent: #ffd485; --accent-strong: #ffe9b8;
    --btn-grad: linear-gradient(135deg, #ffe09e 0%, #e58b35 55%, #f9c66c 100%);
    --btn-text: #270e03;
    --card-bg: rgba(26, 11, 5, 0.60); --card-border: rgba(255, 198, 110, 0.40);
    --text-main: #fff9f0; --text-muted: rgba(255, 238, 218, 0.88);
  }
  [data-theme="rink"] {
    --bg-1: #061324; --bg-2: #0f2b49; --bg-3: #040d18;
    --glow-a: rgba(110, 196, 255, 0.34); --glow-b: rgba(250, 219, 138, 0.28);
    --scrim-top: rgba(6, 17, 32, 0.54); --scrim-mid: rgba(8, 22, 42, 0.14); --scrim-bot: rgba(5, 14, 28, 0.74);
    --accent: #f8dd96; --accent-strong: #ffefc2;
    --btn-grad: linear-gradient(135deg, #fbe4a4 0%, #dfa44d 52%, #f5d482 100%);
    --btn-text: #0a192b;
    --card-bg: rgba(8, 22, 40, 0.58); --card-border: rgba(190, 228, 255, 0.36);
    --text-main: #f5fbff; --text-muted: rgba(226, 240, 255, 0.88);
  }
  [data-theme="square"] {
    --bg-1: #080d22; --bg-2: #141f48; --bg-3: #060917;
    --glow-a: rgba(255, 200, 96, 0.34); --glow-b: rgba(244, 96, 140, 0.28);
    --scrim-top: rgba(7, 11, 28, 0.38); --scrim-mid: rgba(9, 14, 34, 0.12); --scrim-bot: rgba(7, 10, 24, 0.74);
    --accent: #ffe08a; --accent-strong: #fff0be;
    --btn-grad: linear-gradient(135deg, #ffe69c 0%, #e49f3f 52%, #ffd473 100%);
    --btn-text: #151026;
    --card-bg: rgba(10, 15, 36, 0.58); --card-border: rgba(255, 220, 130, 0.38);
    --text-main: #fffdf8; --text-muted: rgba(236, 240, 255, 0.88);
  }

  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }

  html, body {
    width: 100%; height: 100%; overflow: hidden; overscroll-behavior: none;
    background: var(--bg-3); color: var(--text-main);
    font-family: 'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    -webkit-font-smoothing: antialiased;
  }

  body {
    display: flex; align-items: center; justify-content: center;
    background:
      radial-gradient(circle at 20% 15%, var(--glow-a), transparent 48%),
      radial-gradient(circle at 80% 85%, var(--glow-b), transparent 48%),
      linear-gradient(160deg, var(--bg-1) 0%, var(--bg-2) 52%, var(--bg-3) 100%);
  }

  .app-shell {
    position: relative; width: 100%; height: 100dvh; overflow: hidden;
    background: linear-gradient(165deg, var(--bg-1) 0%, var(--bg-2) 50%, var(--bg-3) 100%);
    display: flex; flex-direction: column;
  }
  @media (min-width: 520px) {
    .app-shell {
      width: 430px; height: min(865px, 94dvh); border-radius: 36px;
      border: 1.5px solid rgba(255, 232, 180, 0.24);
      box-shadow: 0 32px 95px rgba(0, 0, 0, 0.72), 0 0 65px var(--glow-a), inset 0 1px 0 rgba(255, 255, 255, 0.22);
    }
  }

  .scene-bg-layer {
    position: absolute; inset: 0; z-index: 0;
    background-size: cover; background-position: center;
    transform: scale(1.04); animation: bgBreathe 18s ease-in-out infinite alternate;
  }
  @keyframes bgBreathe {
    0% { transform: scale(1.03) translate(0, 0); }
    100% { transform: scale(1.08) translate(-6px, -4px); }
  }
  .scene-scrim {
    position: absolute; inset: 0; z-index: 1; pointer-events: none;
    background: linear-gradient(180deg, var(--scrim-top) 0%, var(--scrim-mid) 36%, var(--scrim-mid) 62%, var(--scrim-bot) 100%);
  }

  /* Festive top fairy-light garland */
  .garland-bar {
    position: absolute; top: -4px; left: 0; right: 0; height: 28px; z-index: 4;
    pointer-events: none; display: flex; justify-content: space-around; align-items: flex-start; padding: 0 12px;
  }
  .garland-wire { position: absolute; top: 0; left: 0; width: 100%; height: 20px; }
  .bulb {
    width: 7px; height: 10px; border-radius: 50% 50% 55% 55%; margin-top: 8px;
    background: #ffe9a8; box-shadow: 0 0 10px 3px rgba(255, 218, 120, 0.85);
    animation: bulbTwinkle 2.4s ease-in-out infinite alternate;
  }
  .bulb:nth-child(even) { background: #ffd180; margin-top: 12px; animation-delay: -1.1s; box-shadow: 0 0 12px 3px rgba(255, 178, 86, 0.85); }
  .bulb:nth-child(3n) { background: #fff5d6; margin-top: 10px; animation-delay: -0.6s; }
  @keyframes bulbTwinkle { 0% { opacity: 0.45; transform: scale(0.9); } 100% { opacity: 1; transform: scale(1.12); } }

  #sceneCanvas, #confettiCanvas {
    position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;
  }
  #sceneCanvas { z-index: 3; }
  #confettiCanvas { z-index: 40; }

  /* Clean minimal sound button only — zero clutter! */
  .sound-pill {
    position: absolute; top: max(18px, env(safe-area-inset-top)); right: 14px; z-index: 35;
    width: 38px; height: 38px; border-radius: 50%;
    border: 1px solid rgba(255, 232, 180, 0.3);
    background: rgba(8, 6, 12, 0.56); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
    color: var(--text-main); display: flex; align-items: center; justify-content: center;
    cursor: pointer; font-size: 16px; transition: transform 0.2s ease;
  }
  .sound-pill:active { transform: scale(0.92); }

  /* Bulletproof screen routing */
  .screen {
    position: absolute; inset: 0; z-index: 10;
    display: flex; flex-direction: column;
    opacity: 0; visibility: hidden; pointer-events: none;
    transform: translateY(16px) scale(0.985);
    transition: opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1), transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.45s;
  }
  .screen.active {
    z-index: 20; opacity: 1; visibility: visible; pointer-events: auto;
    transform: translateY(0) scale(1);
  }
  .screen:not(.active) * { pointer-events: none !important; }

  .serif { font-family: 'Cormorant Garamond', Georgia, serif; letter-spacing: -0.01em; }

  .pill-badge {
    display: inline-flex; align-items: center; gap: 6px; padding: 6px 14px; border-radius: 999px;
    background: rgba(12, 8, 14, 0.58); border: 1px solid var(--card-border);
    backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
    font-size: 11px; font-weight: 800; letter-spacing: 0.05em; color: var(--accent-strong); text-transform: uppercase;
  }

  .primary-btn {
    position: relative; overflow: hidden; width: 100%; padding: 15px 22px;
    border: none; border-radius: 18px; background: var(--btn-grad); color: var(--btn-text);
    font-family: inherit; font-size: 15.5px; font-weight: 800; cursor: pointer;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45), 0 0 24px var(--glow-b);
    transition: transform 0.18s ease;
  }
  .primary-btn::after {
    content: ''; position: absolute; top: 0; left: -120%; width: 75%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.52), transparent);
    transform: skewX(-22deg); animation: btnShimmer 3.2s infinite;
  }
  @keyframes btnShimmer { 0%, 55% { left: -120%; } 100% { left: 160%; } }
  .primary-btn:active { transform: scale(0.97); }

  .secondary-btn {
    padding: 12px 15px; border-radius: 14px; border: 1px solid var(--card-border);
    background: var(--card-bg); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
    color: var(--text-main); font-family: inherit; font-size: 13px; font-weight: 700; cursor: pointer;
  }
  .secondary-btn:active { transform: scale(0.96); }

  /* ================= SCREEN 1: INTRO ================= */
  .intro-screen {
    padding: 64px 22px max(24px, env(safe-area-inset-bottom));
    justify-content: flex-end; align-items: center; text-align: center;
  }
  .intro-glass-card {
    width: 100%; padding: 24px 20px 20px; border-radius: 28px;
    background: var(--card-bg); border: 1px solid var(--card-border);
    backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
    box-shadow: 0 22px 50px rgba(0, 0, 0, 0.48);
    display: flex; flex-direction: column; align-items: center; gap: 11px;
  }
  .envelope-stage {
    position: relative; width: 124px; height: 110px;
    display: flex; align-items: center; justify-content: center; cursor: pointer;
  }
  .envelope-halo {
    position: absolute; width: 120px; height: 120px; border-radius: 50%;
    background: radial-gradient(circle, var(--glow-b) 0%, transparent 70%);
    animation: haloPulse 3s ease-in-out infinite;
  }
  @keyframes haloPulse { 0%, 100% { transform: scale(0.92); opacity: 0.72; } 50% { transform: scale(1.14); opacity: 1; } }
  .envelope-svg {
    position: relative; width: 114px; height: 114px;
    filter: drop-shadow(0 12px 22px rgba(0, 0, 0, 0.55));
    animation: floatY 3.4s ease-in-out infinite;
  }
  @keyframes floatY { 0%, 100% { transform: translateY(0px) rotate(-1.5deg); } 50% { transform: translateY(-7px) rotate(1.5deg); } }
  .intro-title { font-size: clamp(36px, 9.5vw, 46px); line-height: 1.02; font-weight: 700; color: #fff; text-shadow: 0 4px 20px rgba(0, 0, 0, 0.55); overflow-wrap: anywhere; }
  .intro-subtitle { font-size: 14px; line-height: 1.48; color: var(--text-muted); max-width: 310px; white-space: pre-line; overflow-wrap: anywhere; }
  .intro-cta-wrap { width: 100%; margin-top: 6px; display: flex; flex-direction: column; gap: 8px; }
  .hint-small { font-size: 11.5px; color: var(--text-muted); opacity: 0.85; }

  /* ================= MEMORY GRID PAGES (1 to 3 customizable pages!) ================= */
  .page-screen {
    padding: 58px 16px max(18px, env(safe-area-inset-bottom));
    justify-content: space-between;
    align-items: center;
    gap: 10px;
  }
  .page-head {
    width: 100%; text-align: center; padding: 10px 14px; border-radius: 18px;
    background: rgba(12, 8, 16, 0.46); border: 1px solid rgba(255, 232, 180, 0.22);
    backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
  }
  .page-title {
    font-size: 27px; line-height: 1.08; color: #fff; text-shadow: 0 3px 14px rgba(0, 0, 0, 0.6);
  }
  .page-desc {
    margin-top: 4px; font-size: 13px; line-height: 1.4; color: var(--text-muted);
  }

  /* Adaptive balanced grid — zero overlap, uniform spacing for 1..6 items! */
  .tap-grid-stage {
    position: relative;
    flex: 1;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    min-height: 0;
  }
  .tap-empty-prompt {
    position: absolute;
    padding: 12px 18px;
    border-radius: 99px;
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    backdrop-filter: blur(12px);
    font-size: 13.5px;
    font-weight: 700;
    color: var(--accent-strong);
    animation: gentleBounce 2s ease-in-out infinite;
    pointer-events: none;
    transition: opacity 0.3s ease;
  }
  .tap-empty-prompt.hidden { opacity: 0; }
  @keyframes gentleBounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }

  .memory-grid {
    width: 100%;
    height: 100%;
    display: grid;
    gap: 12px;
    align-content: center;
    justify-items: center;
    align-items: center;
  }
  .memory-grid.count-1 { grid-template-columns: 1fr; padding: 8px; }
  .memory-grid.count-2 { grid-template-columns: 1fr; grid-template-rows: repeat(2, minmax(0, 1fr)); padding: 4px 16px; gap: 14px; }
  .memory-grid.count-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .memory-grid.count-3 .grid-slot:nth-child(3) { grid-column: 1 / -1; width: 62%; }
  .memory-grid.count-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .memory-grid.count-5 { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(3, minmax(0, 1fr)); gap: 10px; }
  .memory-grid.count-5 .grid-slot:nth-child(5) { grid-column: 1 / -1; width: 54%; }
  .memory-grid.count-6 { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: repeat(3, minmax(0, 1fr)); gap: 10px; }

  .grid-slot {
    width: 100%;
    height: 100%;
    max-width: 310px;
    max-height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-48px) scale(0.76);
    pointer-events: none;
    transition: transform 0.56s cubic-bezier(0.22, 1.24, 0.36, 1), opacity 0.38s ease, visibility 0s linear 0.38s;
  }
  .grid-slot.revealed {
    opacity: 1;
    visibility: visible;
    transform: translateY(0) scale(1);
    pointer-events: auto;
    transition: transform 0.56s cubic-bezier(0.22, 1.24, 0.36, 1), opacity 0.38s ease, visibility 0s linear 0s;
  }

  .slot-media-box {
    position: relative;
    width: 100%;
    aspect-ratio: 1 / 1;
    max-height: calc(100% - 22px);
    max-width: 100%;
    overflow: hidden;
    background: rgba(12, 8, 16, 0.65);
    box-shadow: 0 14px 32px rgba(0, 0, 0, 0.52), 0 0 18px var(--glow-b);
  }
  .memory-grid.count-1 .slot-media-box { max-width: 295px; max-height: 295px; }
  .memory-grid.count-2 .slot-media-box { width: auto; height: 100%; max-height: 220px; }
  .memory-grid.count-3 .slot-media-box,
  .memory-grid.count-4 .slot-media-box { width: auto; height: 100%; max-height: 190px; }
  .memory-grid.count-5 .slot-media-box,
  .memory-grid.count-6 .slot-media-box { width: auto; height: 100%; max-height: 145px; }

  .slot-media-box.fmt-square {
    border-radius: 22px;
    border: 2px solid var(--card-border);
  }
  .slot-media-box.fmt-circle {
    border-radius: 50%;
    border: 3px solid var(--accent-strong);
    box-shadow: 0 14px 34px rgba(0, 0, 0, 0.58), 0 0 22px var(--glow-b);
  }
  .slot-media-box.fmt-circle::after {
    content: ''; position: absolute; inset: 3px; border-radius: 50%;
    border: 1px dashed rgba(255, 255, 255, 0.42); pointer-events: none;
  }

  .slot-media-box img,
  .slot-media-box video {
    width: 100%; height: 100%; object-fit: cover; display: block;
  }

  .slot-caption {
    font-size: 11.5px;
    line-height: 1.25;
    font-weight: 700;
    color: #fff;
    text-align: center;
    padding: 3px 9px;
    border-radius: 10px;
    background: rgba(10, 6, 14, 0.62);
    border: 1px solid rgba(255, 232, 180, 0.22);
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Lightbox modal to view any revealed photo/video big — custom Telegram-style circle ring, zero ugly native bars! */
  .media-lightbox {
    position: absolute; inset: 0; z-index: 60;
    background: rgba(6, 4, 10, 0.92); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
    display: none; flex-direction: column; align-items: center; justify-content: center;
    padding: 24px; gap: 14px;
  }
  .media-lightbox.open { display: flex; }
  .lightbox-stage {
    position: relative; display: flex; align-items: center; justify-content: center;
    max-width: 92%; max-height: 62%;
  }
  .lightbox-frame {
    position: relative; max-width: 100%; max-height: 56vh; border-radius: 24px; overflow: hidden;
    border: 2px solid var(--accent); box-shadow: 0 24px 60px rgba(0, 0, 0, 0.72);
    cursor: pointer; background: #000;
  }
  .lightbox-frame.is-circle {
    width: 286px; height: 286px; border-radius: 50%; border: none;
    box-shadow: 0 20px 58px rgba(0, 0, 0, 0.75);
  }
  .lightbox-frame img, .lightbox-frame video {
    width: 100%; height: 100%; max-height: 55vh; object-fit: contain; display: block;
  }
  .lightbox-frame.is-circle img, .lightbox-frame.is-circle video { width: 286px; height: 286px; object-fit: cover; }
  .circle-ring-svg {
    position: absolute; inset: -7px; width: calc(100% + 14px); height: calc(100% + 14px);
    pointer-events: none; transform: rotate(-90deg);
  }
  .circle-ring-bg { fill: none; stroke: rgba(255, 232, 180, 0.25); stroke-width: 4; }
  .circle-ring-fg { fill: none; stroke: var(--accent-strong); stroke-width: 4.5; stroke-linecap: round; transition: stroke-dashoffset 0.1s linear; }
  .video-pause-badge {
    position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
    background: rgba(0, 0, 0, 0.32); font-size: 44px; color: #fff;
    opacity: 0; pointer-events: none; transition: opacity 0.2s ease;
  }
  .video-pause-badge.visible { opacity: 1; }
  .lightbox-vid-bar {
    width: 286px; max-width: 90%; display: none; align-items: center; gap: 10px;
    padding: 8px 14px; border-radius: 99px;
    background: rgba(255, 255, 255, 0.08); border: 1px solid var(--card-border);
  }
  .lightbox-vid-bar.show { display: flex; }
  .vid-play-mini {
    background: none; border: none; color: var(--accent-strong); font-size: 16px; cursor: pointer; line-height: 1;
  }
  .vid-seek-track {
    flex: 1; height: 5px; border-radius: 99px; background: rgba(255, 255, 255, 0.2); overflow: hidden; cursor: pointer;
  }
  .vid-seek-fill { width: 0%; height: 100%; background: var(--btn-grad); border-radius: 99px; }
  .vid-time-lbl { font-size: 11.5px; font-weight: 700; color: var(--text-muted); min-width: 36px; text-align: right; }
  .lightbox-text { font-size: 14.5px; text-align: center; color: #fff; max-width: 330px; line-height: 1.45; }

  .stage-bottom-nav { width: 100%; display: flex; align-items: center; gap: 10px; }
  .nav-chip {
    padding: 12px 16px; border-radius: 16px; border: 1px solid var(--card-border);
    background: var(--card-bg); backdrop-filter: blur(12px);
    color: #fff; font-family: inherit; font-size: 13.5px; font-weight: 700; cursor: pointer;
  }
  .nav-chip:active { transform: scale(0.96); }
  .nav-chip.accent {
    flex: 1; border: none; background: var(--btn-grad); color: var(--btn-text);
    font-weight: 800; text-align: center; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  }

  /* ================= WISHES SCREEN ================= */
  .wishes-screen { padding: 62px 20px max(22px, env(safe-area-inset-bottom)); justify-content: space-between; }
  .wishes-header { text-align: center; }
  .wishes-header h2 { font-size: 34px; line-height: 1.06; margin-top: 8px; color: #fff; text-shadow: 0 4px 18px rgba(0, 0, 0, 0.65); }
  .wishes-header p { margin-top: 5px; font-size: 13.5px; color: var(--text-muted); }
  .wishes-list { display: flex; flex-direction: column; gap: 11px; margin: 12px 0; }
  .wish-card {
    padding: 14px 16px; border-radius: 20px; background: var(--card-bg);
    border: 1px solid var(--card-border); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
    display: flex; align-items: center; gap: 14px; box-shadow: 0 12px 28px rgba(0, 0, 0, 0.36);
    overflow: hidden;
  }
  .wish-icon {
    min-width: 48px; min-height: 48px; max-width: 118px;
    width: auto; height: auto; flex-shrink: 0; padding: 8px 10px;
    border-radius: 14px;
    background: rgba(255, 224, 150, 0.14); border: 1px solid rgba(255, 224, 150, 0.32);
    display: inline-flex; align-items: center; justify-content: center; text-align: center;
    font-size: 20px; line-height: 1.25; font-weight: 800; color: var(--accent-strong);
    word-break: break-word; overflow-wrap: anywhere;
  }
  .wish-body { font-size: 14px; line-height: 1.45; color: var(--text-main); font-weight: 600; flex: 1; min-width: 0; }

  /* ================= PLANS 2027 SCREEN ================= */
  .plans-screen { padding: 60px 20px max(22px, env(safe-area-inset-bottom)); justify-content: space-between; }
  .plans-header { text-align: center; }
  .plans-header h2 { font-size: 33px; line-height: 1.06; margin-top: 8px; color: #fff; text-shadow: 0 4px 18px rgba(0, 0, 0, 0.65); }
  .plans-header p { margin-top: 5px; font-size: 13.5px; color: var(--text-muted); }
  .plans-list { display: flex; flex-direction: column; gap: 10px; margin: 12px 0; overflow-y: auto; max-height: 58dvh; padding-right: 2px; }
  .plan-card {
    width: 100%; text-align: left; padding: 13px 14px; border-radius: 18px;
    background: var(--card-bg); border: 1.5px solid var(--card-border);
    backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
    display: flex; align-items: center; justify-content: space-between; gap: 12px;
    cursor: pointer; color: var(--text-main); font-family: inherit;
    transition: transform 0.18s ease, border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
  }
  .plan-card:active { transform: scale(0.98); }
  .plan-card-left { display: flex; align-items: center; gap: 11px; flex: 1; min-width: 0; }
  .plan-emoji {
    min-width: 40px; min-height: 40px; padding: 4px 6px; border-radius: 12px;
    background: rgba(255, 224, 150, 0.12); border: 1px solid rgba(255, 224, 150, 0.28);
    display: inline-flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0;
  }
  .plan-text { font-size: 13.5px; line-height: 1.4; font-weight: 600; color: var(--text-main); }
  .plan-stamp {
    flex-shrink: 0; padding: 5px 10px; border-radius: 99px; font-size: 11px; font-weight: 800;
    border: 1px dashed rgba(255, 232, 180, 0.45); color: var(--text-muted); transition: all 0.25s ease;
  }
  .plan-card.signed {
    border-color: rgba(246, 213, 145, 0.88);
    background: rgba(246, 213, 145, 0.16);
    box-shadow: 0 0 22px rgba(246, 213, 145, 0.24);
  }
  .plan-card.signed .plan-stamp {
    border-style: solid; border-color: #4ade80; background: rgba(74, 222, 128, 0.22); color: #dcfce7;
  }

  /* ================= PREDICTION 2027 SCREEN ================= */
  .prediction-screen { padding: 60px 20px max(22px, env(safe-area-inset-bottom)); justify-content: space-between; align-items: center; text-align: center; }
  .pred-header { text-align: center; }
  .pred-header h2 { font-size: 33px; line-height: 1.06; margin-top: 8px; color: #fff; text-shadow: 0 4px 18px rgba(0, 0, 0, 0.65); }
  .pred-stage {
    position: relative; flex: 1; width: 100%; display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 16px; margin: 10px 0;
  }
  .magic-bauble-btn {
    position: relative; width: 178px; height: 178px; border-radius: 50%; border: 2px solid rgba(255, 232, 175, 0.72);
    background: radial-gradient(circle at 32% 28%, #fff6d6 0%, #f3c46b 38%, #a6621c 78%, #472108 100%);
    box-shadow: 0 18px 50px rgba(0, 0, 0, 0.55), 0 0 48px rgba(255, 212, 120, 0.52), inset -12px -16px 26px rgba(45, 16, 4, 0.45);
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px;
    cursor: pointer; color: #2b1205; font-family: inherit;
    animation: baubleFloat 3.4s ease-in-out infinite;
    transition: transform 0.35s ease, opacity 0.4s ease;
  }
  .magic-bauble-btn::before {
    content: ''; position: absolute; top: -16px; width: 32px; height: 18px; border-radius: 6px 6px 2px 2px;
    background: linear-gradient(90deg, #b87c24, #fff0be 50%, #b87c24); border: 1px solid rgba(255, 245, 210, 0.7);
  }
  @keyframes baubleFloat { 0%, 100% { transform: translateY(0) rotate(-2deg); } 50% { transform: translateY(-9px) rotate(2deg); } }
  .magic-bauble-btn:active { transform: scale(0.94); }
  .magic-bauble-btn.opened { transform: scale(1.25); opacity: 0; pointer-events: none; position: absolute; }
  .pred-reveal-card {
    width: 100%; padding: 26px 22px; border-radius: 26px;
    background: var(--card-bg); border: 1.5px solid var(--card-border);
    backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
    box-shadow: 0 22px 54px rgba(0, 0, 0, 0.52), 0 0 32px var(--glow-b);
    display: none; flex-direction: column; align-items: center; gap: 14px;
    animation: predPopIn 0.55s cubic-bezier(0.22, 1.2, 0.36, 1);
  }
  .pred-reveal-card.show { display: flex; }
  @keyframes predPopIn { from { opacity: 0; transform: scale(0.84) translateY(18px); } to { opacity: 1; transform: scale(1) translateY(0); } }
  .pred-quote { font-size: 25px; line-height: 1.28; color: #fff; text-shadow: 0 2px 16px rgba(0, 0, 0, 0.45); white-space: pre-line; overflow-wrap: anywhere; }

  /* ================= GIFT UNWRAP / CERTIFICATE SCREEN ================= */
  .scratch-screen {
    padding: 58px 20px max(20px, env(safe-area-inset-bottom));
    justify-content: space-between; align-items: center; overflow-y: auto;
  }
  .scratch-header { text-align: center; margin-bottom: 8px; }
  .scratch-header h2 { font-size: 31px; line-height: 1.08; color: #fff; text-shadow: 0 4px 18px rgba(0, 0, 0, 0.65); }
  .scratch-header p { margin-top: 4px; font-size: 13.5px; color: var(--text-muted); }

  .scratch-container {
    position: relative; width: 100%; max-width: 372px; min-height: 365px;
    border-radius: 26px; overflow: hidden;
    box-shadow: 0 24px 55px rgba(0, 0, 0, 0.58), 0 0 36px var(--glow-b);
    border: 1.5px solid var(--card-border);
    background: rgba(16, 10, 14, 0.84); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
  }
  .gift-certificate {
    position: relative; width: 100%; min-height: 365px; padding: 28px 24px;
    display: flex; flex-direction: column; justify-content: space-between; align-items: center;
    text-align: center; gap: 10px;
    background: radial-gradient(circle at 50% 0%, var(--glow-b), transparent 62%);
  }
  .gift-certificate::before {
    content: ''; position: absolute; inset: 10px; border-radius: 18px;
    border: 1px dashed rgba(247, 212, 140, 0.48); pointer-events: none;
  }
  .cert-badge {
    font-size: 10.5px; font-weight: 800; letter-spacing: 0.14em; text-transform: uppercase;
    color: var(--accent-strong); padding: 5px 12px; border-radius: 99px;
    border: 1px solid rgba(247, 212, 140, 0.4); background: rgba(0, 0, 0, 0.34);
  }
  .cert-prize { line-height: 1.18; font-weight: 700; color: #fff; width: 100%; text-shadow: 0 2px 18px rgba(0, 0, 0, 0.5); white-space: pre-line; overflow-wrap: anywhere; }
  .cert-wish { line-height: 1.52; color: var(--text-muted); width: 100%; white-space: pre-line; overflow-wrap: anywhere; }
  .cert-sign { font-size: 22px; font-style: italic; color: var(--accent-strong); width: 100%; margin-bottom: 4px; overflow-wrap: anywhere; }
  .cert-footer { font-size: 10.5px; letter-spacing: 0.06em; text-transform: uppercase; color: rgba(255, 255, 255, 0.62); width: 100%; overflow-wrap: anywhere; }

  /* Interactive canvas overlay (Scratch / Tear / Frost) */
  #unwrapCanvas {
    position: absolute; inset: 0; width: 100%; height: 100%; z-index: 10;
    touch-action: none; cursor: grab; transition: opacity 0.65s ease, transform 0.65s ease;
  }
  #unwrapCanvas:active { cursor: grabbing; }
  #unwrapCanvas.revealed { opacity: 0; pointer-events: none; transform: scale(1.06); }

  /* Special DOM overlays for Ribbon Box, Wax Seals, and Magic Cracker */
  .special-unwrap-layer {
    position: absolute; inset: 0; z-index: 12; display: none;
    align-items: center; justify-content: center; flex-direction: column;
    overflow: hidden;
  }
  .special-unwrap-layer.active { display: flex; }

  /* 1. Ribbon Gift Box */
  .ribbon-lid {
    position: absolute; inset: 0;
    background: linear-gradient(145deg, #8b1228 0%, #5c0a1a 55%, #3d0611 100%);
    background-size: cover; background-position: center;
    display: flex; align-items: center; justify-content: center;
    transition: transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.7s ease;
  }
  .ribbon-lid.has-photo .ribbon-v,
  .ribbon-lid.has-photo .ribbon-h { display: none; }
  .ribbon-lid.fly-off {
    transform: translateY(-115%) rotate(-12deg) scale(1.05);
    opacity: 0;
    pointer-events: none;
  }
  .ribbon-v {
    position: absolute; top: 0; bottom: 0; width: 44px; left: 50%; transform: translateX(-50%);
    background: linear-gradient(90deg, #c99038, #ffe49e 50%, #c99038);
    box-shadow: 0 0 18px rgba(0, 0, 0, 0.45);
    transition: opacity 0.4s ease, transform 0.5s ease;
  }
  .ribbon-h {
    position: absolute; left: 0; right: 0; height: 44px; top: 50%; transform: translateY(-50%);
    background: linear-gradient(180deg, #c99038, #ffe49e 50%, #c99038);
    box-shadow: 0 0 18px rgba(0, 0, 0, 0.45);
    transition: opacity 0.4s ease, transform 0.5s ease;
  }
  .ribbon-lid.untied .ribbon-v,
  .ribbon-lid.untied .ribbon-h { opacity: 0; transform: scale(1.3); }
  .bow-btn {
    position: relative; z-index: 3; border: none; cursor: pointer;
    width: 118px; height: 118px; border-radius: 50%;
    background: radial-gradient(circle, #fff3c7 0%, #e5aa49 60%, #a86f1c 100%);
    box-shadow: 0 12px 35px rgba(0, 0, 0, 0.55), 0 0 30px rgba(255, 224, 140, 0.65);
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    color: #2b1106; font-family: inherit; font-weight: 800; font-size: 13px;
    animation: bowPulse 2s ease-in-out infinite;
    transition: transform 0.35s ease, opacity 0.35s ease;
  }
  .bow-btn span { font-size: 36px; line-height: 1; margin-bottom: 3px; }
  .ribbon-lid.untied .bow-btn { transform: scale(1.5) rotate(25deg); opacity: 0; }
  @keyframes bowPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.07); } }

  /* 2. 3 Royal Wax Seals */
  .seals-cover {
    position: absolute; inset: 0;
    background: linear-gradient(155deg, #2a0c18 0%, #16050c 100%);
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px;
    padding: 20px; text-align: center;
    transition: opacity 0.65s ease, transform 0.65s ease;
  }
  .seals-cover.opened { opacity: 0; transform: scale(1.12); pointer-events: none; }
  .seals-row { display: flex; gap: 16px; }
  .wax-seal-btn {
    width: 74px; height: 74px; border-radius: 50%; border: 2px solid #ffe7a8;
    background: radial-gradient(circle at 35% 35%, #d62839, #7a0f1c);
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.55), inset 0 0 10px rgba(255, 215, 130, 0.35);
    color: #ffe8ad; font-size: 26px; cursor: pointer;
    transition: transform 0.3s ease, opacity 0.3s ease;
  }
  .wax-seal-btn:active { transform: scale(0.9); }
  .wax-seal-btn.broken { transform: scale(1.45) rotate(22deg); opacity: 0; pointer-events: none; }

  /* 3. 5-Tap Magic Cracker */
  .cracker-cover {
    position: absolute; inset: 0;
    background: radial-gradient(circle at 50% 45%, #27154a 0%, #0e081f 100%);
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px;
    padding: 20px; text-align: center; cursor: pointer;
    transition: opacity 0.5s ease, transform 0.5s ease;
  }
  .cracker-cover.popped { opacity: 0; transform: scale(1.25); pointer-events: none; }
  .cracker-orb {
    width: 126px; height: 126px; border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, #fff4cc, #f5b942 55%, #b86614 100%);
    box-shadow: 0 0 42px rgba(255, 206, 100, 0.65);
    display: flex; align-items: center; justify-content: center; font-size: 56px;
    transition: transform 0.14s ease;
  }
  .cracker-dots { display: flex; gap: 8px; }
  .cracker-dot { width: 12px; height: 12px; border-radius: 50%; background: rgba(255, 255, 255, 0.22); transition: all 0.2s ease; }
  .cracker-dot.lit { background: #ffe494; box-shadow: 0 0 12px #ffe494; transform: scale(1.2); }

  .unwrap-hint-bar {
    width: 100%; max-width: 372px; margin-top: 10px;
    padding: 9px 14px; border-radius: 14px;
    background: var(--card-bg); border: 1px solid var(--card-border); backdrop-filter: blur(12px);
    display: flex; justify-content: space-between; align-items: center;
    font-size: 12px; font-weight: 600; color: var(--text-muted);
  }
  .quick-reveal-link {
    background: none; border: none; color: var(--accent-strong); font-family: inherit;
    font-size: 12px; font-weight: 700; text-decoration: underline; cursor: pointer;
  }

  .reveal-actions {
    width: 100%; max-width: 372px; margin-top: 10px; display: none; gap: 10px;
  }
  .reveal-actions.show { display: flex; }
  .reveal-actions .primary-btn { padding: 13px 14px; font-size: 13.5px; flex: 1.4; }
  .reveal-actions .secondary-btn { flex: 1; font-size: 13px; }
</style>
</head>
<body>

<div class="app-shell" id="appShell">
  <div class="scene-bg-layer" id="sceneBgLayer"></div>
  <div class="scene-scrim"></div>

  <div class="garland-bar" aria-hidden="true">
    <svg class="garland-wire" viewBox="0 0 430 20" preserveAspectRatio="none">
      <path d="M0,2 Q54,18 108,4 Q162,18 216,4 Q270,18 324,4 Q378,18 430,2" fill="none" stroke="rgba(255,224,155,0.35)" stroke-width="1.3"/>
    </svg>
    <span class="bulb"></span><span class="bulb"></span><span class="bulb"></span>
    <span class="bulb"></span><span class="bulb"></span><span class="bulb"></span>
    <span class="bulb"></span><span class="bulb"></span><span class="bulb"></span>
    <span class="bulb"></span><span class="bulb"></span>
  </div>

  <canvas id="sceneCanvas"></canvas>
  <canvas id="confettiCanvas"></canvas>

  <!-- Only clean mute button on final site! -->
  <button class="sound-pill" id="soundToggle" title="Звук" aria-label="Переключить звук">🔇</button>

  <!-- SCREEN 1: INTRO -->
  <section class="screen intro-screen active" id="screenIntro">
    <div class="intro-glass-card">
      <div class="pill-badge" id="introBadge"></div>
      <div class="envelope-stage" id="envelopeStage" role="button" tabindex="0" aria-label="Открыть подарок">
        <div class="envelope-halo"></div>
        <svg class="envelope-svg" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="envBody" x1="20" y1="44" x2="160" y2="148" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#fff8ee" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="#f4cf87" stop-opacity="0.10"/>
            </linearGradient>
            <linearGradient id="goldStroke" x1="18" y1="42" x2="162" y2="148" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#ffe7b2"/>
              <stop offset="50%" stop-color="#d89d49"/>
              <stop offset="100%" stop-color="#fff1cc"/>
            </linearGradient>
            <linearGradient id="sealGrad" x1="72" y1="80" x2="108" y2="116" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#ffe5a3"/>
              <stop offset="55%" stop-color="#d6963e"/>
              <stop offset="100%" stop-color="#a86a1f"/>
            </linearGradient>
          </defs>
          <path d="M35 28L38 35L45 38L38 41L35 48L32 41L25 38L32 35L35 28Z" fill="#ffe4a3" opacity="0.95"/>
          <path d="M148 22L150 27L155 29L150 31L148 36L146 31L141 29L146 27L148 22Z" fill="#ffe4a3" opacity="0.8"/>
          <rect x="20" y="48" width="140" height="96" rx="18" fill="url(#envBody)" stroke="url(#goldStroke)" stroke-width="2.4"/>
          <path d="M24 54L90 104L156 54" stroke="url(#goldStroke)" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M26 138L72 98" stroke="url(#goldStroke)" stroke-width="1.4" stroke-opacity="0.55" stroke-linecap="round"/>
          <path d="M154 138L108 98" stroke="url(#goldStroke)" stroke-width="1.4" stroke-opacity="0.55" stroke-linecap="round"/>
          <circle cx="90" cy="99" r="19" fill="url(#sealGrad)" stroke="#fff3d1" stroke-width="1.6"/>
          <path d="M90 89L92.7 95.3L99.5 96L94.3 100.4L95.9 107L90 103.5L84.1 107L85.7 100.4L80.5 96L87.3 95.3L90 89Z" fill="#2c1208" opacity="0.85"/>
        </svg>
      </div>
      <h1 class="intro-title serif" id="introTitle"></h1>
      <p class="intro-subtitle" id="introSubtitle"></p>
      <div class="intro-cta-wrap">
        <button class="primary-btn" id="startBtn" type="button"></button>
        <div class="hint-small">Лучше смотреть со звуком 🎶</div>
      </div>
    </div>
  </section>

  <!-- DYNAMIC MEMORY GRID PAGES CONTAINER -->
  <div id="dynamicPagesMount"></div>

  <!-- WISHES SCREEN -->
  <section class="screen wishes-screen" id="screenWishes">
    <div class="wishes-header">
      <div class="pill-badge" id="wishesBadge"></div>
      <h2 class="serif" id="wishesTitle"></h2>
      <p id="wishesSubtitle"></p>
    </div>
    <div class="wishes-list" id="wishesList"></div>
    <div class="stage-bottom-nav">
      <button class="nav-chip" id="wishesBackBtn" type="button">‹ Назад</button>
      <button class="nav-chip accent" id="wishesNextBtn" type="button">Дальше →</button>
    </div>
  </section>

  <!-- PLANS 2027 SCREEN -->
  <section class="screen plans-screen" id="screenPlans">
    <div class="plans-header">
      <div class="pill-badge" id="plansBadge"></div>
      <h2 class="serif" id="plansTitle"></h2>
      <p id="plansSubtitle"></p>
    </div>
    <div class="plans-list" id="plansList"></div>
    <div class="stage-bottom-nav">
      <button class="nav-chip" id="plansBackBtn" type="button">‹ Назад</button>
      <button class="nav-chip accent" id="plansNextBtn" type="button">Утверди планы ✨</button>
    </div>
  </section>

  <!-- PREDICTION 2027 SCREEN -->
  <section class="screen prediction-screen" id="screenPrediction">
    <div class="pred-header">
      <div class="pill-badge" id="predBadge"></div>
      <h2 class="serif" id="predTitle"></h2>
    </div>
    <div class="pred-stage">
      <button class="magic-bauble-btn" id="magicBaubleBtn" type="button">
        <span style="font-size:44px;line-height:1;">🔮</span>
        <span style="font-size:13px;font-weight:800;">Открыть<br>предсказание</span>
      </button>
      <div class="pred-reveal-card" id="predRevealCard">
        <div class="pill-badge">✨ Прогноз на 2027</div>
        <div class="pred-quote serif" id="predQuoteText"></div>
      </div>
    </div>
    <div class="stage-bottom-nav" style="width:100%;">
      <button class="nav-chip" id="predBackBtn" type="button">‹ Назад</button>
      <button class="nav-chip accent" id="predNextBtn" type="button">Открыть главный подарок 🎁</button>
    </div>
  </section>

  <!-- GIFT UNWRAP / CERTIFICATE SCREEN -->
  <section class="screen scratch-screen" id="screenScratch">
    <div class="scratch-header">
      <h2 class="serif" id="scratchHeader"></h2>
      <p id="scratchSubheader"></p>
    </div>

    <div class="scratch-container" id="scratchContainer">
      <div class="gift-certificate" id="giftCertificate">
        <div class="cert-badge" id="certBadge"></div>
        <div class="cert-prize" id="certPrize"></div>
        <div class="cert-wish" id="certWish"></div>
        <div style="width:100%;">
          <div class="cert-sign" id="certSign"></div>
          <div class="cert-footer" id="certFooter"></div>
        </div>
      </div>

      <!-- Canvas for Scratch (gold/silver/platinum), Tear (10 wraps), or Frost -->
      <canvas id="unwrapCanvas"></canvas>

      <!-- Special interactive DOM wrappers -->
      <div class="special-unwrap-layer" id="ribbonLayer">
        <div class="ribbon-lid" id="ribbonLid">
          <div class="ribbon-v"></div>
          <div class="ribbon-h"></div>
          <button class="bow-btn" id="untieBowBtn" type="button"><span>🎀</span>Развязать</button>
        </div>
      </div>

      <div class="special-unwrap-layer" id="sealsLayer">
        <div class="seals-cover" id="sealsCover">
          <div class="pill-badge">Сорви 3 сургучные печати</div>
          <div class="seals-row">
            <button class="wax-seal-btn" type="button">❄️</button>
            <button class="wax-seal-btn" type="button">⭐</button>
            <button class="wax-seal-btn" type="button">🎄</button>
          </div>
          <div style="font-size:12.5px;color:var(--text-muted);">Нажми на каждую печать, чтобы открыть письмо</div>
        </div>
      </div>

      <div class="special-unwrap-layer" id="crackerLayer">
        <div class="cracker-cover" id="crackerCover">
          <div class="cracker-orb" id="crackerOrb">🎁</div>
          <div style="font-size:15px;font-weight:800;color:var(--accent-strong);" id="crackerPrompt">Нажми быстро 5 раз!</div>
          <div class="cracker-dots" id="crackerDots">
            <span class="cracker-dot"></span><span class="cracker-dot"></span><span class="cracker-dot"></span><span class="cracker-dot"></span><span class="cracker-dot"></span>
          </div>
        </div>
      </div>
    </div>

    <div class="unwrap-hint-bar" id="unwrapHintBar">
      <button class="quick-reveal-link" id="scratchBackBtn" type="button" style="text-decoration:none;">‹ Назад</button>
      <span id="unwrapHintText">Проведи пальцем, чтобы открыть</span>
      <button class="quick-reveal-link" id="quickRevealBtn" type="button">Открыть сразу</button>
    </div>

    <div class="reveal-actions" id="revealActions">
      <button class="primary-btn" id="saveCouponBtn" type="button">💾 Сохранить купон</button>
      <button class="secondary-btn" id="replayBtn" type="button">↺ Ещё раз</button>
    </div>
  </section>

  <!-- Lightbox modal for tapping any revealed photo/video to zoom (clean custom player, no native bar!) -->
  <div class="media-lightbox" id="mediaLightbox">
    <div class="lightbox-stage" id="lightboxStage">
      <div class="lightbox-frame" id="lightboxFrame"></div>
      <svg class="circle-ring-svg" id="circleRingSvg" viewBox="0 0 300 300" style="display:none;">
        <circle class="circle-ring-bg" cx="150" cy="150" r="146"></circle>
        <circle class="circle-ring-fg" id="circleRingFg" cx="150" cy="150" r="146" stroke-dasharray="917.35" stroke-dashoffset="917.35"></circle>
      </svg>
    </div>
    <div class="lightbox-vid-bar" id="lightboxVidBar">
      <button class="vid-play-mini" id="vidPlayToggle" type="button">⏸</button>
      <div class="vid-seek-track" id="vidSeekTrack"><div class="vid-seek-fill" id="vidSeekFill"></div></div>
      <span class="vid-time-lbl" id="vidTimeLbl">0:00</span>
    </div>
    <div class="lightbox-text" id="lightboxText"></div>
    <button class="secondary-btn" id="closeLightboxBtn" type="button">Закрыть ✕</button>
  </div>
</div>

<script>
(function() {
  'use strict';

  const CONFIG = ${embeddedConfig};

  // ==================== CORE DOM & STATE ====================
  const root = document.documentElement;
  const appShell = document.getElementById('appShell');
  const sceneBgLayer = document.getElementById('sceneBgLayer');
  const sceneCanvas = document.getElementById('sceneCanvas');
  const sceneCtx = sceneCanvas.getContext('2d');
  const confettiCanvas = document.getElementById('confettiCanvas');
  const confettiCtx = confettiCanvas.getContext('2d');
  const unwrapCanvas = document.getElementById('unwrapCanvas');
  const uCtx = unwrapCanvas.getContext('2d', { willReadFrequently: true });

  const currentTheme = ['romance', 'fireplace', 'rink', 'square'].includes(CONFIG.theme) ? CONFIG.theme : 'romance';
  const currentTrack = CONFIG.musicTrack || 'yolochka';
  const wrapperStyle = CONFIG.wrapperStyle || 'scratch_gold';
  const scratchThreshold = Math.max(35, Math.min(82, Number(CONFIG.scratchThreshold) || 62));

  let unwrapInitialized = false;
  let giftRevealed = false;
  let isDrawing = false;
  let lastPt = null;
  let checkThrottle = 0;

  let viewW = 430, viewH = 820;
  let snowFlakes = [], bokehOrbs = [], fireEmbers = [], iceGlints = [], rockets = [], fwSparks = [];
  let skyFlash = 0, lastRocketTime = 0;
  let confettiPieces = [];
  let paperScraps = []; // flying torn wrapping paper pieces!

  // Convert large base64 data URLs (MP3/MP4 > 2MB) to Blob URLs so Chrome NEVER truncates them!
  function dataUrlToBlobUrl(dataUrl) {
    if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:')) return dataUrl;
    try {
      const comma = dataUrl.indexOf(',');
      if (comma < 0) return dataUrl;
      const mimeMatch = dataUrl.slice(5, comma).match(/^([^;]+)/);
      const mime = mimeMatch ? mimeMatch[1] : 'application/octet-stream';
      const b64 = dataUrl.slice(comma + 1);
      const binStr = atob(b64);
      const len = binStr.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) bytes[i] = binStr.charCodeAt(i);
      return URL.createObjectURL(new Blob([bytes], { type: mime }));
    } catch (e) {
      return dataUrl;
    }
  }

  // ==================== FESTIVE NEW YEAR STUDIO MP3 AUDIO ENGINE ====================
  // Credits: Kevin MacLeod (incompetech.com, CC BY 3.0/4.0) & US Air Force / Army Bands (Public Domain)
  const REAL_TRACK_URLS = {
    sugar_plum:        'https://upload.wikimedia.org/wikipedia/commons/d/d1/Dance_of_the_Sugar_Plum_Fairy_%28ISRC_USUAN1100625%29.mp3',
    jingle_calm:       'https://upload.wikimedia.org/wikipedia/commons/8/8a/Jingle_Bells_%28Calm%29_%28ISRC_USUAN1100188%29.mp3',
    merry_xmas:        'https://upload.wikimedia.org/wikipedia/commons/a/a6/We_Wish_you_a_Merry_Christmas_%28ISRC_USUAN1100369%29.mp3',
    carol_bells:       'https://upload.wikimedia.org/wikipedia/commons/3/32/Carol_of_the_Bells_-_Concert_Band_-_United_States_Air_Force_Band_of_the_Rockies.mp3',
    frost_waltz:       'https://upload.wikimedia.org/wikipedia/commons/6/62/Frost_Waltz_%28ISRC_USUAN1100516%29.mp3',
    deck_halls:        'https://upload.wikimedia.org/wikipedia/commons/6/64/Deck_the_Halls_B_%28ISRC_USUAN1100368%29.mp3',
    tchaikovsky_waltz: 'https://upload.wikimedia.org/wikipedia/commons/e/e4/P.I._Tchaikovsky%27s_Waltz_of_the_Flowers_Performed_by_The_U.S._Army_Band%2C_c._2019.mp3',
    silent_night:      'https://upload.wikimedia.org/wikipedia/commons/0/0f/Silent_Night_%28ISRC_USUAN1100075%29.mp3',
    // Legacy aliases for earlier orders
    jazz_wonderland:   'https://upload.wikimedia.org/wikipedia/commons/d/d1/Dance_of_the_Sugar_Plum_Fairy_%28ISRC_USUAN1100625%29.mp3',
    jazz_xmas_tree:    'https://upload.wikimedia.org/wikipedia/commons/6/62/Frost_Waltz_%28ISRC_USUAN1100516%29.mp3',
    jingle_bells:      'https://upload.wikimedia.org/wikipedia/commons/8/8a/Jingle_Bells_%28Calm%29_%28ISRC_USUAN1100188%29.mp3',
    vivaldi_winter:    'https://upload.wikimedia.org/wikipedia/commons/3/32/Carol_of_the_Bells_-_Concert_Band_-_United_States_Air_Force_Band_of_the_Rockies.mp3',
    yolochka:          'https://upload.wikimedia.org/wikipedia/commons/e/e4/P.I._Tchaikovsky%27s_Waltz_of_the_Flowers_Performed_by_The_U.S._Army_Band%2C_c._2019.mp3',
    soviet_waltz:      'https://upload.wikimedia.org/wikipedia/commons/6/62/Frost_Waltz_%28ISRC_USUAN1100516%29.mp3',
    modern_lofi:       'https://upload.wikimedia.org/wikipedia/commons/8/8a/Jingle_Bells_%28Calm%29_%28ISRC_USUAN1100188%29.mp3',
    modern_pop:        'https://upload.wikimedia.org/wikipedia/commons/6/64/Deck_the_Halls_B_%28ISRC_USUAN1100368%29.mp3'
  };

  const AudioEngine = (function() {
    let ctx = null, master = null;
    let isMuted = true;
    let musicEl = null;

    const musicSrc = (CONFIG.customAudio && CONFIG.customAudio.startsWith('data:audio'))
      ? dataUrlToBlobUrl(CONFIG.customAudio)
      : (REAL_TRACK_URLS[currentTrack] || REAL_TRACK_URLS.sugar_plum);

    musicEl = new Audio();
    musicEl.src = musicSrc;
    musicEl.loop = true;
    musicEl.preload = 'auto';
    musicEl.volume = 0.68;

    function ensureCtx() {
      try {
        if (!ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return null;
          ctx = new AC();
          master = ctx.createGain();
          master.gain.value = 0.55;
          master.connect(ctx.destination);
        }
        if (ctx.state === 'suspended') ctx.resume().catch(() => {});
        return ctx;
      } catch (e) { return null; }
    }

    function softTone(freq, when, dur, vol) {
      const c = ensureCtx(); if (!c) return;
      const o = c.createOscillator(), g = c.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, when);
      g.gain.setValueAtTime(0.0001, when);
      g.gain.linearRampToValueAtTime(vol, when + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
      o.connect(g); g.connect(master);
      o.start(when); o.stop(when + dur + 0.04);
    }

    function playFireworkPop() {
      if (isMuted || currentTheme !== 'square') return;
      const c = ensureCtx(); if (!c) return;
      const len = Math.floor(c.sampleRate * 0.22);
      const buf = c.createBuffer(1, len, c.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.5);
      const src = c.createBufferSource(); src.buffer = buf;
      const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 360;
      const g = c.createGain(); g.gain.value = 0.07;
      src.connect(lp); lp.connect(g); g.connect(master);
      src.start();
    }

    function startMusic() {
      isMuted = false;
      updateBtn();
      ensureCtx();
      if (musicEl) {
        musicEl.play().catch(() => {});
      }
    }

    function stopMusic() {
      isMuted = true;
      updateBtn();
      if (musicEl) musicEl.pause();
    }

    function toggle() { if (isMuted) startMusic(); else stopMusic(); }
    function updateBtn() { const b = document.getElementById('soundToggle'); if (b) b.textContent = isMuted ? '🔇' : '🔊'; }

    function playOpenChime() {
      if (isMuted) return;
      const c = ensureCtx(); if (!c) return;
      const now = c.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => softTone(f, now + i * 0.06, 0.7, 0.07));
    }

    function playPopCard() {
      if (isMuted) return;
      const c = ensureCtx(); if (!c) return;
      softTone(880, c.currentTime, 0.14, 0.045);
    }

    function playCorrect() {
      if (isMuted) return;
      const c = ensureCtx(); if (!c) return;
      const now = c.currentTime;
      [587.33, 783.99, 987.77].forEach((f, i) => softTone(f, now + i * 0.055, 0.55, 0.065));
    }

    function playWrong() {
      if (isMuted) return;
      const c = ensureCtx(); if (!c) return;
      softTone(240, c.currentTime, 0.18, 0.06);
      softTone(200, c.currentTime + 0.08, 0.2, 0.055);
    }

    let lastSfxMs = 0;
    function playUnwrapSfx(mode) {
      if (isMuted) return;
      const nowMs = performance.now();
      if (nowMs - lastSfxMs < 130) return;
      lastSfxMs = nowMs;
      const c = ensureCtx(); if (!c) return;
      const now = c.currentTime;

      if (mode === 'tear') {
        const len = Math.floor(c.sampleRate * 0.07);
        const buf = c.createBuffer(1, len, c.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI) * (i % 7 < 4 ? 1 : 0.4);
        const src = c.createBufferSource(); src.buffer = buf;
        const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1550;
        const g = c.createGain(); g.gain.value = 0.065;
        src.connect(bp); bp.connect(g); g.connect(master);
        src.start(now);
      } else {
        const len = Math.floor(c.sampleRate * 0.045);
        const buf = c.createBuffer(1, len, c.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
        const src = c.createBufferSource(); src.buffer = buf;
        const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 950;
        const g = c.createGain(); g.gain.value = 0.025;
        src.connect(lp); lp.connect(g); g.connect(master);
        src.start(now);
      }
    }

    function playRevealFanfare() {
      if (isMuted) return;
      const c = ensureCtx(); if (!c) return;
      const now = c.currentTime;
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => softTone(f, now + i * 0.06, 1.1, 0.075));
    }

    const BASE_VOL = 0.68;
    let pausedForVideo = false;
    let fadeRaf = null;

    function cancelFade() {
      if (fadeRaf) { cancelAnimationFrame(fadeRaf); fadeRaf = null; }
    }

    function fadeVolume(toVol, durMs, onDone) {
      cancelFade();
      if (!musicEl) { if (onDone) onDone(); return; }
      const fromVol = musicEl.volume;
      const startTs = performance.now();
      function step(now) {
        const p = Math.min(1, (now - startTs) / Math.max(1, durMs));
        const eased = p * (2 - p); // smooth ease-out
        musicEl.volume = Math.max(0, Math.min(1, fromVol + (toVol - fromVol) * eased));
        if (p < 1) {
          fadeRaf = requestAnimationFrame(step);
        } else {
          fadeRaf = null;
          if (onDone) onDone();
        }
      }
      fadeRaf = requestAnimationFrame(step);
    }

    function pauseForVideo() {
      if (!isMuted && musicEl) {
        pausedForVideo = true;
        // Detect iOS where HTMLAudioElement.volume is read-only
        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        if (isIOS) {
          musicEl.pause();
        } else {
          fadeVolume(0, 420, () => {
            if (pausedForVideo && musicEl) musicEl.pause();
          });
        }
      }
    }

    function resumeAfterVideo() {
      if (pausedForVideo && !isMuted && musicEl) {
        pausedForVideo = false;
        cancelFade();
        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
        if (isIOS) {
          musicEl.play().catch(() => {});
        } else {
          if (musicEl.paused) {
            musicEl.volume = 0;
            musicEl.play().catch(() => {});
          }
          fadeVolume(BASE_VOL, 680);
        }
      }
    }

    return {
      startMusic, stopMusic, toggle, pauseForVideo, resumeAfterVideo,
      playOpenChime, playPopCard, playCorrect, playWrong, playUnwrapSfx, playRevealFanfare, playFireworkPop
    };
  })();

  document.getElementById('soundToggle').addEventListener('click', () => AudioEngine.toggle());

  // ==================== LIVING ATMOSPHERE CANVAS ====================
  function initSceneEntities() {
    viewW = appShell.clientWidth || 430;
    viewH = appShell.clientHeight || 820;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    [sceneCanvas, confettiCanvas].forEach(cv => {
      cv.width = viewW * dpr; cv.height = viewH * dpr;
      cv.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
    });
    snowFlakes = Array.from({ length: 78 }, () => ({
      x: Math.random() * viewW, y: Math.random() * viewH,
      r: 1.2 + Math.random() * 3.0, vy: 0.45 + Math.random() * 1.2,
      vx: (Math.random() - 0.5) * 0.65, phase: Math.random() * Math.PI * 2, alpha: 0.34 + Math.random() * 0.6
    }));
    bokehOrbs = Array.from({ length: 16 }, () => ({
      x: Math.random() * viewW, y: Math.random() * viewH,
      r: 10 + Math.random() * 24, vy: -0.15 - Math.random() * 0.3,
      vx: (Math.random() - 0.5) * 0.25, phase: Math.random() * Math.PI * 2, alpha: 0.06 + Math.random() * 0.11
    }));
    fireEmbers = Array.from({ length: 48 }, () => ({
      x: viewW * (0.1 + Math.random() * 0.78), y: viewH * (0.55 + Math.random() * 0.48),
      r: 1.3 + Math.random() * 2.8, vy: -0.55 - Math.random() * 1.35,
      sway: 0.4 + Math.random() * 1.2, phase: Math.random() * Math.PI * 2, life: Math.random()
    }));
    iceGlints = Array.from({ length: 9 }, (_, i) => ({
      t: (i / 9) * Math.PI * 2, speed: (0.006 + Math.random() * 0.005) * (i % 2 === 0 ? 1 : -1), rx: viewW * (0.34 + (i % 3) * 0.08)
    }));
  }

  function spawnFireworkRocket() {
    const colors = [['#ffe082','#ffb300','#fff8e1'],['#ff6b8b','#ffd1dc','#ffe082'],['#64d2ff','#a5f3fc','#ffffff'],['#c084fc','#f472b6','#fde68a'],['#4ade80','#bef264','#ffffff']];
    rockets.push({
      x: viewW * (0.16 + Math.random() * 0.68), y: viewH * 0.66,
      vx: (Math.random() - 0.5) * 1.3, vy: -(6.8 + Math.random() * 2.8),
      targetY: viewH * (0.12 + Math.random() * 0.24),
      palette: colors[Math.floor(Math.random() * colors.length)], trail: []
    });
  }

  function explodeFirework(r) {
    const count = 48 + Math.floor(Math.random() * 22);
    skyFlash = 0.22;
    AudioEngine.playFireworkPop();
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
      const spd = 1.6 + Math.random() * 4.4;
      fwSparks.push({ x: r.x, y: r.y, px: r.x, py: r.y, vx: Math.cos(ang)*spd, vy: Math.sin(ang)*spd, color: r.palette[i % r.palette.length], life: 1, decay: 0.011 + Math.random()*0.012, size: 1.6 + Math.random()*1.8 });
    }
  }

  function launchConfetti(count, originYRatio) {
    const colors = ['#ffe194', '#f47299', '#7dd3fc', '#c084fc', '#4ade80', '#ffffff', '#fbbf24'];
    for (let i = 0; i < count; i++) {
      const angle = (Math.random() * Math.PI) + Math.PI;
      const speed = 4 + Math.random() * 9.5;
      confettiPieces.push({
        x: viewW * (0.2 + Math.random() * 0.6), y: viewH * (originYRatio || 0.55),
        vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 4, vy: Math.sin(angle) * speed - Math.random() * 3,
        size: 5 + Math.random() * 6, color: colors[i % colors.length], rot: Math.random() * Math.PI * 2, vrot: (Math.random() - 0.5) * 0.28, life: 1
      });
    }
  }

  function spawnPaperScraps(pageX, pageY, colorA, colorB) {
    const rect = appShell.getBoundingClientRect();
    const x = pageX - rect.left;
    const y = pageY - rect.top;
    for (let i = 0; i < 4; i++) {
      paperScraps.push({
        x, y,
        vx: (Math.random() - 0.5) * 6,
        vy: -1.5 - Math.random() * 3.5,
        size: 6 + Math.random() * 9,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.35,
        color: i % 2 === 0 ? colorA : colorB,
        life: 1
      });
    }
  }

  function drawSnow(speedMul) {
    for (const f of snowFlakes) {
      f.phase += 0.016; f.x += f.vx + Math.sin(f.phase) * 0.35; f.y += f.vy * speedMul;
      if (f.y > viewH + 14) { f.y = -14; f.x = Math.random() * viewW; }
      if (f.x > viewW + 14) f.x = -14;
      if (f.x < -14) f.x = viewW + 14;
      sceneCtx.fillStyle = 'rgba(255, 255, 255, ' + f.alpha + ')';
      sceneCtx.beginPath(); sceneCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2); sceneCtx.fill();
    }
  }

  function renderFrame(ts) {
    sceneCtx.clearRect(0, 0, viewW, viewH);
    if (currentTheme === 'romance') {
      for (const b of bokehOrbs) {
        b.phase += 0.018; b.y += b.vy; b.x += b.vx + Math.sin(b.phase) * 0.18;
        if (b.y < -30) { b.y = viewH + 30; b.x = Math.random() * viewW; }
        const g = sceneCtx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        g.addColorStop(0, 'rgba(255, 222, 148, ' + (b.alpha * (0.7 + 0.3 * Math.sin(b.phase * 1.5))) + ')');
        g.addColorStop(1, 'rgba(255, 222, 148, 0)');
        sceneCtx.fillStyle = g; sceneCtx.beginPath(); sceneCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2); sceneCtx.fill();
      }
      drawSnow(0.85);
    } else if (currentTheme === 'fireplace') {
      const flicker = 0.24 + 0.09 * Math.sin(ts * 0.009) + 0.06 * Math.sin(ts * 0.023);
      const hearth = sceneCtx.createRadialGradient(viewW * 0.28, viewH * 0.56, 8, viewW * 0.28, viewH * 0.56, viewW * 0.62);
      hearth.addColorStop(0, 'rgba(255, 145, 42, ' + flicker + ')');
      hearth.addColorStop(0.55, 'rgba(255, 185, 78, ' + (flicker * 0.45) + ')');
      hearth.addColorStop(1, 'rgba(255, 120, 20, 0)');
      sceneCtx.fillStyle = hearth; sceneCtx.fillRect(0, 0, viewW, viewH);
      for (const e of fireEmbers) {
        e.phase += 0.04; e.y += e.vy; e.x += Math.sin(e.phase) * e.sway; e.life -= 0.0045;
        if (e.y < viewH * 0.08 || e.life <= 0) { e.x = viewW * (0.12 + Math.random() * 0.72); e.y = viewH * (0.62 + Math.random() * 0.36); e.life = 0.7 + Math.random() * 0.3; }
        const a = Math.max(0, Math.min(1, e.life)) * (0.55 + 0.45 * Math.sin(e.phase * 2.5));
        const g = sceneCtx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 2.8);
        g.addColorStop(0, 'rgba(255, 240, 170, ' + a + ')'); g.addColorStop(0.45, 'rgba(255, 138, 40, ' + (a * 0.8) + ')'); g.addColorStop(1, 'rgba(255, 90, 10, 0)');
        sceneCtx.fillStyle = g; sceneCtx.beginPath(); sceneCtx.arc(e.x, e.y, e.r * 2.8, 0, Math.PI * 2); sceneCtx.fill();
      }
    } else if (currentTheme === 'rink') {
      for (let i = 0; i < 24; i++) {
        const sx = ((i * 67 + Math.sin(ts * 0.0006 + i) * 14) % viewW + viewW) % viewW;
        const sy = viewH * (0.68 + ((i * 23) % 30) / 100);
        const tw = 0.2 + 0.65 * Math.abs(Math.sin(ts * 0.0028 + i * 1.7));
        const sg = sceneCtx.createRadialGradient(sx, sy, 0, sx, sy, 6);
        sg.addColorStop(0, 'rgba(255, 248, 220, ' + tw + ')'); sg.addColorStop(1, 'rgba(180, 225, 255, 0)');
        sceneCtx.fillStyle = sg; sceneCtx.beginPath(); sceneCtx.arc(sx, sy, 6, 0, Math.PI * 2); sceneCtx.fill();
      }
      drawSnow(1.3);
    } else if (currentTheme === 'square') {
      if (skyFlash > 0.005) {
        const fg = sceneCtx.createRadialGradient(viewW * 0.5, viewH * 0.2, 20, viewW * 0.5, viewH * 0.25, viewW * 0.9);
        fg.addColorStop(0, 'rgba(255, 232, 165, ' + skyFlash + ')'); fg.addColorStop(1, 'rgba(255, 232, 165, 0)');
        sceneCtx.fillStyle = fg; sceneCtx.fillRect(0, 0, viewW, viewH * 0.6); skyFlash *= 0.92;
      }
      if (ts - lastRocketTime > 1150) {
        spawnFireworkRocket();
        if (Math.random() < 0.35) setTimeout(spawnFireworkRocket, 240);
        lastRocketTime = ts;
      }
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i]; r.trail.push({ x: r.x, y: r.y }); if (r.trail.length > 9) r.trail.shift();
        r.x += r.vx; r.y += r.vy; r.vy += 0.08;
        for (let j = 0; j < r.trail.length; j++) {
          sceneCtx.fillStyle = 'rgba(255, 230, 150, ' + ((j / r.trail.length) * 0.75) + ')';
          sceneCtx.beginPath(); sceneCtx.arc(r.trail[j].x, r.trail[j].y, 1.8, 0, Math.PI * 2); sceneCtx.fill();
        }
        sceneCtx.fillStyle = '#fff9e6'; sceneCtx.beginPath(); sceneCtx.arc(r.x, r.y, 2.8, 0, Math.PI * 2); sceneCtx.fill();
        if (r.y <= r.targetY || r.vy >= -0.8) { explodeFirework(r); rockets.splice(i, 1); }
      }
      for (let i = fwSparks.length - 1; i >= 0; i--) {
        const sp = fwSparks[i]; sp.px = sp.x; sp.py = sp.y;
        sp.x += sp.vx; sp.y += sp.vy; sp.vx *= 0.965; sp.vy = sp.vy * 0.965 + 0.065; sp.life -= sp.decay;
        if (sp.life <= 0) { fwSparks.splice(i, 1); continue; }
        sceneCtx.save(); sceneCtx.globalAlpha = Math.max(0, sp.life); sceneCtx.strokeStyle = sp.color; sceneCtx.lineWidth = sp.size; sceneCtx.lineCap = 'round';
        sceneCtx.beginPath(); sceneCtx.moveTo(sp.px, sp.py); sceneCtx.lineTo(sp.x, sp.y); sceneCtx.stroke(); sceneCtx.restore();
      }
      drawSnow(0.65);
    }

    confettiCtx.clearRect(0, 0, viewW, viewH);
    for (let i = confettiPieces.length - 1; i >= 0; i--) {
      const p = confettiPieces[i]; p.x += p.vx; p.y += p.vy; p.vy += 0.22; p.vx *= 0.985; p.rot += p.vrot; p.life -= 0.0085;
      if (p.life <= 0 || p.y > viewH + 30) { confettiPieces.splice(i, 1); continue; }
      confettiCtx.save(); confettiCtx.translate(p.x, p.y); confettiCtx.rotate(p.rot);
      confettiCtx.globalAlpha = Math.max(0, Math.min(1, p.life)); confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65); confettiCtx.restore();
    }
    for (let i = paperScraps.length - 1; i >= 0; i--) {
      const s = paperScraps[i]; s.x += s.vx; s.y += s.vy; s.vy += 0.28; s.rot += s.vrot; s.life -= 0.022;
      if (s.life <= 0) { paperScraps.splice(i, 1); continue; }
      confettiCtx.save(); confettiCtx.translate(s.x, s.y); confettiCtx.rotate(s.rot);
      confettiCtx.globalAlpha = Math.max(0, s.life);
      confettiCtx.fillStyle = s.color;
      confettiCtx.beginPath(); confettiCtx.moveTo(-s.size/2, -s.size/3); confettiCtx.lineTo(s.size/2, -s.size/4); confettiCtx.lineTo(s.size/4, s.size/2); confettiCtx.lineTo(-s.size/3, s.size/3); confettiCtx.closePath();
      confettiCtx.fill(); confettiCtx.strokeStyle = '#ffffff'; confettiCtx.lineWidth = 1; confettiCtx.stroke();
      confettiCtx.restore();
    }
    requestAnimationFrame(renderFrame);
  }

  // ==================== BUILD DYNAMIC MEMORY GRID PAGES (1..3) ====================
  function escapeInline(s) { const d = document.createElement('div'); d.textContent = s || ''; return d.innerHTML; }

  const rawPages = Array.isArray(CONFIG.pages) ? CONFIG.pages.slice(0, 3) : [];
  const validPages = rawPages.filter(p => p && ((Array.isArray(p.items) && p.items.length > 0) || p.title || p.text));
  const wishesItems = (CONFIG.wishesEnabled !== false && Array.isArray(CONFIG.wishesItems))
    ? CONFIG.wishesItems.filter(w => w && (w.text || w.icon)) : [];
  const plansItems = (CONFIG.plansEnabled !== false && Array.isArray(CONFIG.plansItems))
    ? CONFIG.plansItems.filter(p => p && (p.text || p.icon)) : [];
  const hasPrediction = CONFIG.predictionEnabled !== false && Boolean((CONFIG.predictionText || '').trim());

  const screenOrder = ['screenIntro'];
  const pageControllers = {};
  const pagesMount = document.getElementById('dynamicPagesMount');

  // Lightbox controls — pauses background music cleanly & renders custom Telegram circle ring (no native bar!)
  const lightboxEl = document.getElementById('mediaLightbox');
  const lightboxFrame = document.getElementById('lightboxFrame');
  const lightboxText = document.getElementById('lightboxText');
  const circleRingSvg = document.getElementById('circleRingSvg');
  const circleRingFg = document.getElementById('circleRingFg');
  const lightboxVidBar = document.getElementById('lightboxVidBar');
  const vidPlayToggle = document.getElementById('vidPlayToggle');
  const vidSeekTrack = document.getElementById('vidSeekTrack');
  const vidSeekFill = document.getElementById('vidSeekFill');
  const vidTimeLbl = document.getElementById('vidTimeLbl');
  const RING_CIRC = 2 * Math.PI * 146;
  let activeLightboxVideo = null;

  function fmtSec(sec) {
    if (!isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return m + ':' + (s < 10 ? '0' + s : s);
  }

  function closeLightbox() {
    if (activeLightboxVideo) {
      try { activeLightboxVideo.pause(); } catch (e) {}
      activeLightboxVideo = null;
    }
    lightboxEl.classList.remove('open');
    lightboxFrame.innerHTML = '';
    circleRingSvg.style.display = 'none';
    lightboxVidBar.classList.remove('show');
    AudioEngine.resumeAfterVideo();
  }

  function openLightbox(src, isVideo, isCircle, caption) {
    lightboxFrame.className = 'lightbox-frame' + (isCircle ? ' is-circle' : '');
    circleRingSvg.style.display = (isVideo && isCircle) ? 'block' : 'none';
    circleRingFg.style.strokeDashoffset = String(RING_CIRC);
    lightboxVidBar.classList.toggle('show', !!isVideo);
    vidSeekFill.style.width = '0%';
    vidTimeLbl.textContent = '0:00';
    vidPlayToggle.textContent = '⏸';
    lightboxText.textContent = caption || '';

    if (isVideo) {
      // Auto-pause background music so ONLY this video/circle's sound plays!
      AudioEngine.pauseForVideo();
      lightboxFrame.innerHTML =
        '<video src="' + src.replace(/"/g, '&quot;') + '" playsinline webkit-playsinline autoplay loop></video>' +
        '<div class="video-pause-badge" id="lbPauseBadge">▶</div>';
      const vid = lightboxFrame.querySelector('video');
      const pBadge = lightboxFrame.querySelector('#lbPauseBadge');
      activeLightboxVideo = vid;

      const togglePlay = () => {
        if (!activeLightboxVideo) return;
        if (activeLightboxVideo.paused) {
          activeLightboxVideo.play().catch(() => {});
          vidPlayToggle.textContent = '⏸';
          if (pBadge) pBadge.classList.remove('visible');
        } else {
          activeLightboxVideo.pause();
          vidPlayToggle.textContent = '▶';
          if (pBadge) pBadge.classList.add('visible');
        }
      };
      lightboxFrame.onclick = togglePlay;
      vidPlayToggle.onclick = togglePlay;

      vid.addEventListener('timeupdate', () => {
        const dur = vid.duration || 0;
        const pct = dur > 0 ? (vid.currentTime / dur) : 0;
        vidSeekFill.style.width = Math.min(100, pct * 100) + '%';
        vidTimeLbl.textContent = fmtSec(vid.currentTime);
        if (isCircle) {
          circleRingFg.style.strokeDashoffset = String(RING_CIRC * (1 - Math.min(1, pct)));
        }
      });

      vidSeekTrack.onclick = (e) => {
        if (!activeLightboxVideo || !activeLightboxVideo.duration) return;
        const rect = vidSeekTrack.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        activeLightboxVideo.currentTime = ratio * activeLightboxVideo.duration;
      };
    } else {
      lightboxFrame.onclick = null;
      lightboxFrame.innerHTML = '<img src="' + src.replace(/"/g, '&quot;') + '" alt="">';
    }
    lightboxEl.classList.add('open');
  }

  document.getElementById('closeLightboxBtn').addEventListener('click', closeLightbox);
  lightboxEl.addEventListener('click', (e) => {
    if (e.target === lightboxEl) closeLightbox();
  });

  validPages.forEach((pg, pIdx) => {
    const screenId = 'screenPage_' + pIdx;
    screenOrder.push(screenId);
    const items = (Array.isArray(pg.items) ? pg.items : []).slice(0, 6);
    const count = Math.max(1, items.length);

    const sec = document.createElement('section');
    sec.className = 'screen page-screen';
    sec.id = screenId;
    sec.innerHTML =
      '<div class="page-head">' +
        '<h2 class="page-title serif">' + escapeInline(pg.title || ('Моменты ' + (pIdx + 1))) + '</h2>' +
        (pg.text ? '<p class="page-desc">' + escapeInline(pg.text) + '</p>' : '') +
      '</div>' +
      '<div class="tap-grid-stage" id="tapStage_' + pIdx + '">' +
        '<div class="tap-empty-prompt" id="tapPrompt_' + pIdx + '">✨ Нажми на экран</div>' +
        '<div class="memory-grid count-' + count + '" id="memGrid_' + pIdx + '"></div>' +
      '</div>' +
      '<div class="stage-bottom-nav">' +
        '<button class="nav-chip" id="pageBackBtn_' + pIdx + '" type="button">‹ Назад</button>' +
        '<button class="nav-chip accent" id="pageActionBtn_' + pIdx + '" type="button">Показать момент ✨</button>' +
      '</div>';
    pagesMount.appendChild(sec);

    const gridEl = sec.querySelector('#memGrid_' + pIdx);
    const stageEl = sec.querySelector('#tapStage_' + pIdx);
    const promptEl = sec.querySelector('#tapPrompt_' + pIdx);
    const backBtn = sec.querySelector('#pageBackBtn_' + pIdx);
    const actionBtn = sec.querySelector('#pageActionBtn_' + pIdx);

    items.forEach((item, idx) => {
      const slot = document.createElement('div');
      slot.className = 'grid-slot';
      const fmt = item.format === 'circle' ? 'circle' : 'square';
      const rawSrc = item.media || item.image || '';
      const isVid = rawSrc.startsWith('data:video') || /\\.(mp4|webm|ogg)(\\?.*)?$/i.test(rawSrc);
      const src = (isVid && rawSrc.startsWith('data:video')) ? dataUrlToBlobUrl(rawSrc) : rawSrc;

      let inner = '';
      if (src) {
        inner = isVid
          ? '<video src="' + src.replace(/"/g, '&quot;') + '" playsinline webkit-playsinline loop muted preload="metadata"></video>'
          : '<img src="' + src.replace(/"/g, '&quot;') + '" alt="">';
      } else {
        inner = '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:40px;">✨</div>';
      }
      slot.innerHTML =
        '<div class="slot-media-box fmt-' + fmt + '">' + inner + '</div>' +
        (item.caption ? '<div class="slot-caption">' + escapeInline(item.caption) + '</div>' : '');

      slot.addEventListener('click', (e) => {
        // If all items are already revealed or user taps a revealed media box, zoom it nicely; otherwise tap reveals next!
        if (revealedCount < items.length) return;
        if (src) {
          e.stopPropagation();
          openLightbox(src, isVid, fmt === 'circle', item.caption || '');
        }
      });
      gridEl.appendChild(slot);
    });

    let revealedCount = 0;

    function syncPageBtn() {
      if (items.length === 0 || revealedCount >= items.length) {
        actionBtn.textContent = 'Дальше →';
      } else {
        // No total count shown on button!
        actionBtn.textContent = 'Показать момент ✨';
      }
    }

    function revealNextItem() {
      if (revealedCount < items.length) {
        promptEl.classList.add('hidden');
        const slots = gridEl.querySelectorAll('.grid-slot');
        const slot = slots[revealedCount];
        if (slot) {
          slot.classList.add('revealed');
          const vid = slot.querySelector('video');
          if (vid) vid.play().catch(() => {});
        }
        revealedCount++;
        AudioEngine.playPopCard();
        syncPageBtn();
      } else {
        AudioEngine.playPopCard();
        goAfter(screenId);
      }
    }

    stageEl.addEventListener('click', () => {
      if (revealedCount < items.length) revealNextItem();
    });
    actionBtn.addEventListener('click', revealNextItem);
    backBtn.addEventListener('click', () => {
      AudioEngine.playPopCard();
      goBefore(screenId);
    });

    pageControllers[screenId] = {
      enter() {
        revealedCount = 0;
        promptEl.classList.toggle('hidden', items.length === 0);
        gridEl.querySelectorAll('.grid-slot').forEach(s => {
          s.style.transition = 'none';
          s.classList.remove('revealed');
          const v = s.querySelector('video');
          if (v) { try { v.pause(); } catch (e) {} }
        });
        void gridEl.offsetWidth;
        gridEl.querySelectorAll('.grid-slot').forEach(s => { s.style.transition = ''; });
        syncPageBtn();
      }
    };
  });

  if (wishesItems.length > 0) screenOrder.push('screenWishes');
  if (plansItems.length > 0) screenOrder.push('screenPlans');
  if (hasPrediction) screenOrder.push('screenPrediction');
  screenOrder.push('screenScratch');

  function pauseAllVideos() {
    document.querySelectorAll('video').forEach(v => { try { v.pause(); } catch (e) {} });
  }

  function showScreen(id) {
    pauseAllVideos();
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(id);
    if (!target) return;
    target.classList.add('active');
    if (pageControllers[id]) pageControllers[id].enter();
    if (id === 'screenPlans') resetPlansState();
    if (id === 'screenPrediction') resetPredictionState();
    if (id === 'screenScratch') {
      setTimeout(() => { if (!unwrapInitialized) initUnwrapStage(); }, 60);
    }
  }

  function goAfter(currentId) {
    const idx = screenOrder.indexOf(currentId);
    if (idx >= 0 && idx + 1 < screenOrder.length) showScreen(screenOrder[idx + 1]);
  }
  function goBefore(currentId) {
    const idx = screenOrder.indexOf(currentId);
    if (idx > 0) showScreen(screenOrder[idx - 1]);
  }

  // ==================== INTRO ====================
  document.getElementById('introBadge').textContent = CONFIG.badgeText || '✨ Новогодний подарок · 2027';
  document.getElementById('introTitle').textContent = CONFIG.recipientName || 'Для тебя';
  document.getElementById('introSubtitle').textContent = CONFIG.introSubtitle || '';
  document.getElementById('startBtn').textContent = CONFIG.openButtonText || 'Открыть подарок ✨';

  function startExperience() {
    AudioEngine.startMusic();
    AudioEngine.playOpenChime();
    launchConfetti(38, 0.52);
    goAfter('screenIntro');
  }
  document.getElementById('startBtn').addEventListener('click', startExperience);
  document.getElementById('envelopeStage').addEventListener('click', startExperience);

  // ==================== WISHES ====================
  document.getElementById('wishesBadge').textContent = CONFIG.wishesBadge || '✨ Главное на 2027 год';
  document.getElementById('wishesTitle').textContent = CONFIG.wishesTitle || 'Почему ты — человек года';
  document.getElementById('wishesSubtitle').textContent = CONFIG.wishesSubtitle || '';
  document.getElementById('wishesList').innerHTML = wishesItems.map(w =>
    '<div class="wish-card"><div class="wish-icon">' + escapeInline(w.icon || '✨') + '</div><div class="wish-body">' + escapeInline(w.text || '') + '</div></div>'
  ).join('');
  document.getElementById('wishesNextBtn').textContent = plansItems.length > 0
    ? 'К планам на 2027 🎯'
    : (hasPrediction ? 'Узнать предсказание 🔮' : 'К главному подарку 🎁');
  document.getElementById('wishesNextBtn').addEventListener('click', () => { AudioEngine.playPopCard(); goAfter('screenWishes'); });
  document.getElementById('wishesBackBtn').addEventListener('click', () => { AudioEngine.playPopCard(); goBefore('screenWishes'); });

  // ==================== INTERACTIVE PLANS 2027 ====================
  document.getElementById('plansBadge').textContent = CONFIG.plansBadge || '🎯 Контракт на 2027 год';
  document.getElementById('plansTitle').textContent = CONFIG.plansTitle || 'Наши планы на 2027';
  document.getElementById('plansSubtitle').textContent = CONFIG.plansSubtitle || 'Отметь планы, которые тебе по душе ✨';
  const plansListEl = document.getElementById('plansList');
  const plansNextBtn = document.getElementById('plansNextBtn');
  let signedPlansCount = 0;

  function renderPlansList() {
    plansListEl.innerHTML = '';
    signedPlansCount = 0;
    plansItems.forEach((pl) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'plan-card';
      btn.innerHTML =
        '<div class="plan-card-left">' +
          '<div class="plan-emoji">' + escapeInline(pl.icon || '🎯') + '</div>' +
          '<div class="plan-text">' + escapeInline(pl.text || '') + '</div>' +
        '</div>' +
        '<div class="plan-stamp">Выбрать</div>';
      btn.addEventListener('click', () => {
        const willSign = !btn.classList.contains('signed');
        btn.classList.toggle('signed', willSign);
        btn.querySelector('.plan-stamp').textContent = willSign ? '✓ Договорились' : 'Выбрать';
        signedPlansCount += willSign ? 1 : -1;
        if (willSign) {
          AudioEngine.playCorrect();
          launchConfetti(signedPlansCount >= plansItems.length ? 55 : 18, 0.5);
        } else {
          AudioEngine.playPopCard();
        }
        syncPlansNextBtn();
      });
      plansListEl.appendChild(btn);
    });
    syncPlansNextBtn();
  }

  function syncPlansNextBtn() {
    const destLabel = hasPrediction ? 'К предсказанию 🔮' : 'К главному подарку 🎁';
    if (signedPlansCount >= plansItems.length && plansItems.length > 0) {
      plansNextBtn.textContent = 'Все утверждены! ' + destLabel;
    } else if (signedPlansCount > 0) {
      plansNextBtn.textContent = 'Договорились (' + signedPlansCount + ') · ' + destLabel;
    } else {
      plansNextBtn.textContent = destLabel;
    }
  }

  function resetPlansState() {
    renderPlansList();
  }

  plansNextBtn.addEventListener('click', () => {
    AudioEngine.playPopCard();
    goAfter('screenPlans');
  });
  document.getElementById('plansBackBtn').addEventListener('click', () => { AudioEngine.playPopCard(); goBefore('screenPlans'); });

  // ==================== MAGIC PREDICTION 2027 ====================
  document.getElementById('predBadge').textContent = CONFIG.predictionBadge || '🔮 Новогоднее предсказание';
  document.getElementById('predTitle').textContent = CONFIG.predictionTitle || 'Твоё предсказание на 2027';
  document.getElementById('predQuoteText').textContent = CONFIG.predictionText || '';
  const magicBaubleBtn = document.getElementById('magicBaubleBtn');
  const predRevealCard = document.getElementById('predRevealCard');
  const predNextBtn = document.getElementById('predNextBtn');
  let predOpened = false;

  function resetPredictionState() {
    predOpened = false;
    magicBaubleBtn.classList.remove('opened');
    predRevealCard.classList.remove('show');
    predNextBtn.textContent = 'Открыть предсказание 🔮';
  }

  function openPrediction() {
    if (predOpened) return;
    predOpened = true;
    magicBaubleBtn.classList.add('opened');
    predRevealCard.classList.add('show');
    predNextBtn.textContent = 'Открыть главный подарок 🎁';
    AudioEngine.playRevealFanfare();
    launchConfetti(65, 0.48);
  }

  magicBaubleBtn.addEventListener('click', openPrediction);
  predNextBtn.addEventListener('click', () => {
    if (!predOpened) openPrediction();
    else { AudioEngine.playPopCard(); goAfter('screenPrediction'); }
  });
  document.getElementById('predBackBtn').addEventListener('click', () => { AudioEngine.playPopCard(); goBefore('screenPrediction'); });
  document.getElementById('scratchBackBtn').addEventListener('click', () => {
    AudioEngine.playPopCard();
    goBefore('screenScratch');
  });

  // ==================== 16 GIFT WRAPPERS & 4 UNWRAPPING MECHANICS ====================
  const certStyle = Object.assign({
    fontFamily: 'Cormorant Garamond', titleSize: 27, wishSize: 14, textAlign: 'center', verticalAlign: 'space-between'
  }, CONFIG.certStyle || {});

  const fontStackMap = {
    'Cormorant Garamond': '"Cormorant Garamond", Georgia, serif',
    'Playfair Display': '"Playfair Display", Georgia, serif',
    'Caveat': '"Caveat", cursive',
    'Marck Script': '"Marck Script", cursive',
    'Manrope': '"Manrope", sans-serif'
  };
  const chosenFont = fontStackMap[certStyle.fontFamily] || fontStackMap['Cormorant Garamond'];
  const certEl = document.getElementById('giftCertificate');
  const certPrizeEl = document.getElementById('certPrize');
  const certWishEl = document.getElementById('certWish');
  const certSignEl = document.getElementById('certSign');

  certEl.style.textAlign = certStyle.textAlign || 'center';
  certEl.style.alignItems = ({ left: 'flex-start', center: 'center', right: 'flex-end' })[certStyle.textAlign] || 'center';
  certEl.style.justifyContent = certStyle.verticalAlign || 'space-between';
  const isItalicCapable = certStyle.fontFamily === 'Cormorant Garamond' || certStyle.fontFamily === 'Playfair Display';
  certPrizeEl.style.fontFamily = chosenFont;
  certPrizeEl.style.fontWeight = certStyle.fontFamily === 'Marck Script' ? '400' : '700';
  certPrizeEl.style.fontSize = (Number(certStyle.titleSize) || 27) + 'px';
  certWishEl.style.fontFamily = chosenFont;
  certWishEl.style.fontWeight = '400';
  certWishEl.style.fontSize = (Number(certStyle.wishSize) || 14) + 'px';
  certSignEl.style.fontFamily = chosenFont;
  certSignEl.style.fontStyle = isItalicCapable ? 'italic' : 'normal';

  document.getElementById('scratchHeader').textContent = CONFIG.scratchHeader || 'А теперь — главный подарок 🎁';
  document.getElementById('scratchSubheader').textContent = CONFIG.scratchSubheader || 'Раскрой свой подарок';
  document.getElementById('certBadge').textContent = CONFIG.prizeBadge || 'ПЕРСОНАЛЬНЫЙ СЕРТИФИКАТ';
  certPrizeEl.textContent = CONFIG.prizeTitle || '';
  certWishEl.textContent = CONFIG.finalWish || '';
  certSignEl.textContent = CONFIG.senderSign || '';
  document.getElementById('certFooter').textContent = CONFIG.couponFooter || '';

  // Wrapper palette & pattern registry
  const WRAP_DEFS = {
    // 3 Metallic Scratch Foils
    scratch_gold:     { kind: 'scratch', c1: '#fae4aa', c2: '#cb9441', c3: '#ffefc4', c4: '#9e6b22', textCol: 'rgba(35,16,6,0.78)', title: '✨ Сотри золото ✨', sub: 'Проведи пальцем по билету' },
    scratch_silver:   { kind: 'scratch', c1: '#f1f5f9', c2: '#94a3b8', c3: '#ffffff', c4: '#64748b', textCol: 'rgba(15,23,42,0.78)', title: '✨ Сотри серебро ✨', sub: 'Проведи пальцем по билету' },
    scratch_platinum: { kind: 'scratch', c1: '#eef6ff', c2: '#a8c2dc', c3: '#ffffff', c4: '#6c85a3', textCol: 'rgba(15,28,48,0.8)',  title: '💎 Сотри платину 💎', sub: 'Проведи пальцем по билету' },
    // 10 Tearing Gift Wraps
    wrap_red_gold:      { kind: 'tear', bg: '#9e1b28', fg: '#f6d58e', pattern: 'snowflakes', scrapA: '#9e1b28', scrapB: '#f6d58e' },
    wrap_emerald_tartan:{ kind: 'tear', bg: '#0f4c3a', fg: '#d92638', pattern: 'tartan',     scrapA: '#0f4c3a', scrapB: '#f4cf87' },
    wrap_craft_pines:   { kind: 'tear', bg: '#a47e56', fg: '#1e4620', pattern: 'pines',      scrapA: '#a47e56', scrapB: '#c82333' },
    wrap_midnight_stars:{ kind: 'tear', bg: '#101d3b', fg: '#ffe08a', pattern: 'stars',      scrapA: '#101d3b', scrapB: '#ffe08a' },
    wrap_candy_cane:    { kind: 'tear', bg: '#fff5f5', fg: '#c81d25', pattern: 'stripes',    scrapA: '#c81d25', scrapB: '#ffffff' },
    wrap_velvet_burgundy:{kind: 'tear', bg: '#590d22', fg: '#f2cc8f', pattern: 'diamonds',   scrapA: '#590d22', scrapB: '#f2cc8f' },
    wrap_frost_blue:    { kind: 'tear', bg: '#1e4e79', fg: '#d8f3ff', pattern: 'snowflakes', scrapA: '#1e4e79', scrapB: '#d8f3ff' },
    wrap_gingerbread:   { kind: 'tear', bg: '#7f4f24', fg: '#ffedd8', pattern: 'dots_stars', scrapA: '#7f4f24', scrapB: '#ffedd8' },
    wrap_champagne_dots:{ kind: 'tear', bg: '#f2e2c4', fg: '#c58c2a', pattern: 'polka',      scrapA: '#f2e2c4', scrapB: '#c58c2a' },
    wrap_holly_berries: { kind: 'tear', bg: '#f4f7f5', fg: '#1b5e20', pattern: 'holly',      scrapA: '#1b5e20', scrapB: '#d32f2f' },
    // Bonus Frost Melt
    unwrap_frost:       { kind: 'frost', c1: '#d8f0ff', c2: '#9ecae8', c3: '#ffffff', c4: '#7ab0d8', textCol: 'rgba(12,35,64,0.82)', title: '❄️ Отогрей лёд ❄️', sub: 'Растопи узор пальцем' },
    // Special DOM interactive wrappers
    unwrap_ribbon_box:  { kind: 'ribbon' },
    unwrap_wax_seal:    { kind: 'seals' },
    unwrap_snowglobe:   { kind: 'cracker' }
  };

  const activeWrap = WRAP_DEFS[wrapperStyle] || WRAP_DEFS.scratch_gold;
  let loadedWrapImg = null;
  if (CONFIG.wrapperImage) {
    loadedWrapImg = new Image();
    loadedWrapImg.onload = () => {
      if (unwrapInitialized && !giftRevealed && activeWrap.kind !== 'ribbon' && activeWrap.kind !== 'seals' && activeWrap.kind !== 'cracker') {
        drawCanvasWrapper();
      }
    };
    loadedWrapImg.src = CONFIG.wrapperImage;
  }

  function drawCoverImage(c, img, w, h) {
    const ir = img.width / img.height;
    const cr = w / h;
    let sx = 0, sy = 0, sw = img.width, sh = img.height;
    if (ir > cr) { sw = img.height * cr; sx = (img.width - sw) / 2; }
    else { sh = img.width / cr; sy = (img.height - sh) / 2; }
    c.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
  }

  function drawRoundedRectPath(c, x, y, w, h, r) {
    c.beginPath();
    if (typeof c.roundRect === 'function') {
      c.roundRect(x, y, w, h, r);
      return;
    }
    const rr = Math.min(r, w / 2, h / 2);
    c.moveTo(x + rr, y);
    c.arcTo(x + w, y, x + w, y + h, rr);
    c.arcTo(x + w, y + h, x, y + h, rr);
    c.arcTo(x, y + h, x, y, rr);
    c.arcTo(x, y, x + w, y, rr);
    c.closePath();
  }

  function drawCanvasWrapper() {
    const container = document.getElementById('scratchContainer');
    const w = container.clientWidth, h = container.clientHeight;
    if (!w || !h) return;
    uCtx.globalCompositeOperation = 'source-over';

    // Prefer photorealistic luxury macro texture when provided!
    if (loadedWrapImg && loadedWrapImg.complete && loadedWrapImg.naturalWidth > 0) {
      drawCoverImage(uCtx, loadedWrapImg, w, h);
      uCtx.save();
      uCtx.strokeStyle = 'rgba(255, 240, 200, 0.52)';
      uCtx.lineWidth = 1.5;
      uCtx.setLineDash([6, 6]);
      uCtx.strokeRect(14, 14, w - 28, h - 28);
      uCtx.setLineDash([]);

      const labelTitle = activeWrap.kind === 'tear'
        ? '🎁 Порви упаковку'
        : (activeWrap.kind === 'frost' ? '❄️ Отогрей лёд' : (activeWrap.title || '✨ Сотри слой ✨'));
      const labelSub = activeWrap.kind === 'tear'
        ? 'Проведи пальцем по бумаге'
        : (activeWrap.kind === 'frost' ? 'Растопи морозный узор пальцем' : 'Проведи пальцем по билету');

      const bw = 236, bh = 74;
      uCtx.fillStyle = 'rgba(14, 9, 16, 0.72)';
      uCtx.strokeStyle = 'rgba(255, 229, 163, 0.85)';
      uCtx.lineWidth = 1.8;
      drawRoundedRectPath(uCtx, (w - bw) / 2, (h - bh) / 2, bw, bh, 18);
      uCtx.fill();
      uCtx.stroke();

      uCtx.fillStyle = '#fff9ee';
      uCtx.font = '700 18px "Manrope", sans-serif';
      uCtx.textAlign = 'center';
      uCtx.textBaseline = 'middle';
      uCtx.fillText(labelTitle, w / 2, h / 2 - 11);
      uCtx.font = '500 12px "Manrope", sans-serif';
      uCtx.fillStyle = '#ffe5a8';
      uCtx.fillText(labelSub, w / 2, h / 2 + 13);
      uCtx.restore();
      return;
    }

    if (activeWrap.kind === 'scratch' || activeWrap.kind === 'frost') {
      const grad = uCtx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, activeWrap.c1);
      grad.addColorStop(0.32, activeWrap.c2);
      grad.addColorStop(0.58, activeWrap.c3);
      grad.addColorStop(1, activeWrap.c4);
      uCtx.fillStyle = grad;
      uCtx.fillRect(0, 0, w, h);

      uCtx.save();
      if (activeWrap.kind === 'frost') {
        // Crystalline ice branches around border
        uCtx.strokeStyle = 'rgba(255,255,255,0.55)';
        uCtx.lineWidth = 1.6;
        for (let i = 0; i < 24; i++) {
          const cx = (i * 59) % w, cy = (i * 83) % h;
          for (let a = 0; a < 6; a++) {
            const ang = (Math.PI / 3) * a;
            uCtx.beginPath(); uCtx.moveTo(cx, cy);
            uCtx.lineTo(cx + Math.cos(ang) * 16, cy + Math.sin(ang) * 16);
            uCtx.stroke();
          }
        }
      } else {
        for (let i = -h; i < w + h; i += 14) {
          uCtx.strokeStyle = 'rgba(255,255,255,0.11)'; uCtx.lineWidth = 3;
          uCtx.beginPath(); uCtx.moveTo(i, 0); uCtx.lineTo(i - h * 0.5, h); uCtx.stroke();
        }
      }
      uCtx.strokeStyle = 'rgba(255,255,255,0.48)'; uCtx.lineWidth = 1.5; uCtx.setLineDash([6, 6]);
      uCtx.strokeRect(14, 14, w - 28, h - 28); uCtx.setLineDash([]);
      uCtx.fillStyle = activeWrap.textCol;
      uCtx.font = '700 22px "Manrope", sans-serif'; uCtx.textAlign = 'center'; uCtx.textBaseline = 'middle';
      uCtx.fillText(activeWrap.title, w / 2, h / 2 - 12);
      uCtx.font = '600 13px "Manrope", sans-serif';
      uCtx.fillText(activeWrap.sub, w / 2, h / 2 + 18);
      uCtx.restore();
    } else if (activeWrap.kind === 'tear') {
      // Draw designer wrapping paper print!
      uCtx.fillStyle = activeWrap.bg;
      uCtx.fillRect(0, 0, w, h);
      uCtx.save();
      const pat = activeWrap.pattern;
      if (pat === 'stripes') {
        uCtx.strokeStyle = activeWrap.fg; uCtx.lineWidth = 18;
        for (let i = -h; i < w + h; i += 44) {
          uCtx.beginPath(); uCtx.moveTo(i, 0); uCtx.lineTo(i + h, h); uCtx.stroke();
        }
      } else if (pat === 'tartan') {
        uCtx.fillStyle = 'rgba(217, 38, 56, 0.35)';
        for (let x = 0; x < w; x += 48) uCtx.fillRect(x, 0, 14, h);
        for (let y = 0; y < h; y += 48) uCtx.fillRect(0, y, w, 14);
        uCtx.strokeStyle = 'rgba(246, 213, 142, 0.55)'; uCtx.lineWidth = 2;
        for (let x = 7; x < w; x += 48) { uCtx.beginPath(); uCtx.moveTo(x, 0); uCtx.lineTo(x, h); uCtx.stroke(); }
        for (let y = 7; y < h; y += 48) { uCtx.beginPath(); uCtx.moveTo(0, y); uCtx.lineTo(w, y); uCtx.stroke(); }
      } else if (pat === 'diamonds') {
        uCtx.strokeStyle = 'rgba(242, 204, 143, 0.35)'; uCtx.lineWidth = 1.5;
        for (let x = -40; x < w + 40; x += 36) {
          for (let y = -40; y < h + 40; y += 36) {
            uCtx.beginPath(); uCtx.moveTo(x, y - 14); uCtx.lineTo(x + 14, y); uCtx.lineTo(x, y + 14); uCtx.lineTo(x - 14, y); uCtx.closePath(); uCtx.stroke();
          }
        }
      } else if (pat === 'polka' || pat === 'dots_stars') {
        uCtx.fillStyle = activeWrap.fg;
        for (let y = 18; y < h; y += 36) {
          for (let x = (y % 72 === 18 ? 18 : 36); x < w; x += 36) {
            uCtx.beginPath(); uCtx.arc(x, y, pat === 'polka' ? 6.5 : 4, 0, Math.PI * 2); uCtx.fill();
          }
        }
      } else if (pat === 'pines' || pat === 'holly') {
        for (let y = 26; y < h; y += 52) {
          for (let x = (y % 104 === 26 ? 26 : 52); x < w; x += 56) {
            uCtx.fillStyle = activeWrap.fg;
            uCtx.beginPath(); uCtx.moveTo(x, y - 14); uCtx.lineTo(x + 11, y + 8); uCtx.lineTo(x - 11, y + 8); uCtx.closePath(); uCtx.fill();
            if (pat === 'holly') {
              uCtx.fillStyle = '#d32f2f';
              uCtx.beginPath(); uCtx.arc(x - 3, y + 4, 3, 0, Math.PI * 2); uCtx.arc(x + 3, y + 4, 3, 0, Math.PI * 2); uCtx.fill();
            }
          }
        }
      } else {
        // snowflakes or stars
        uCtx.strokeStyle = activeWrap.fg; uCtx.fillStyle = activeWrap.fg; uCtx.lineWidth = 1.6;
        for (let y = 26; y < h; y += 52) {
          for (let x = (y % 104 === 26 ? 26 : 52); x < w; x += 52) {
            for (let a = 0; a < 6; a++) {
              const ang = (Math.PI / 3) * a;
              uCtx.beginPath(); uCtx.moveTo(x, y); uCtx.lineTo(x + Math.cos(ang) * 10, y + Math.sin(ang) * 10); uCtx.stroke();
            }
          }
        }
      }
      // Subtle center gift tag label (no % text!)
      uCtx.fillStyle = 'rgba(20, 12, 16, 0.72)';
      uCtx.strokeStyle = '#ffe5a3'; uCtx.lineWidth = 2;
      const bw = 226, bh = 74;
      drawRoundedRectPath(uCtx, (w - bw)/2, (h - bh)/2, bw, bh, 18); uCtx.fill(); uCtx.stroke();
      uCtx.fillStyle = '#fff8ec';
      uCtx.font = '700 18px "Manrope", sans-serif'; uCtx.textAlign = 'center'; uCtx.textBaseline = 'middle';
      uCtx.fillText('🎁 Порви упаковку', w / 2, h / 2 - 10);
      uCtx.font = '500 12px "Manrope", sans-serif'; uCtx.fillStyle = '#ffe4a8';
      uCtx.fillText('Проведи пальцем по бумаге', w / 2, h / 2 + 14);
      uCtx.restore();
    }
  }

  function initUnwrapStage() {
    unwrapInitialized = true;
    giftRevealed = false;
    document.getElementById('revealActions').classList.remove('show');
    document.getElementById('unwrapHintBar').style.display = 'flex';
    document.getElementById('ribbonLayer').classList.remove('active');
    document.getElementById('sealsLayer').classList.remove('active');
    document.getElementById('crackerLayer').classList.remove('active');
    unwrapCanvas.style.display = 'none';
    unwrapCanvas.classList.remove('revealed');

    const hintText = document.getElementById('unwrapHintText');

    if (activeWrap.kind === 'ribbon') {
      document.getElementById('ribbonLayer').classList.add('active');
      const lid = document.getElementById('ribbonLid');
      lid.classList.remove('untied', 'fly-off');
      if (CONFIG.wrapperImage) {
        lid.style.backgroundImage = 'url("' + CONFIG.wrapperImage + '")';
        lid.classList.add('has-photo');
      }
      hintText.textContent = 'Нажми на бантик, чтобы развязать ленту 🎀';
    } else if (activeWrap.kind === 'seals') {
      document.getElementById('sealsLayer').classList.add('active');
      const cov = document.getElementById('sealsCover');
      cov.classList.remove('opened');
      cov.querySelectorAll('.wax-seal-btn').forEach(b => b.classList.remove('broken'));
      hintText.textContent = 'Сорви все 3 печати на письме 🕯️';
    } else if (activeWrap.kind === 'cracker') {
      document.getElementById('crackerLayer').classList.add('active');
      const cov = document.getElementById('crackerCover');
      cov.classList.remove('popped');
      crackerTaps = 0;
      document.querySelectorAll('#crackerDots .cracker-dot').forEach(d => d.classList.remove('lit'));
      document.getElementById('crackerPrompt').textContent = 'Нажми быстро 5 раз!';
      hintText.textContent = 'Заряди подарок 5 быстрыми нажатиями ✨';
    } else {
      const container = document.getElementById('scratchContainer');
      unwrapCanvas.style.display = 'block';
      unwrapCanvas.width = container.clientWidth || 350;
      unwrapCanvas.height = container.clientHeight || 365;
      drawCanvasWrapper();
      hintText.textContent = activeWrap.kind === 'tear'
        ? 'Рви обёртку пальцем или мышкой 🎁'
        : (activeWrap.kind === 'frost' ? 'Отогрей морозный узор пальцем ❄️' : 'Стирай слой пальцем или мышкой ✨');
    }
  }

  // Ribbon Box interaction
  document.getElementById('untieBowBtn').addEventListener('click', () => {
    if (giftRevealed) return;
    const lid = document.getElementById('ribbonLid');
    AudioEngine.playUnwrapSfx('tear');
    lid.classList.add('untied');
    setTimeout(() => {
      lid.classList.add('fly-off');
      revealGift();
    }, 340);
  });

  // 3 Wax Seals interaction
  document.querySelectorAll('#sealsCover .wax-seal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (giftRevealed || btn.classList.contains('broken')) return;
      btn.classList.add('broken');
      AudioEngine.playCorrect();
      launchConfetti(18, 0.5);
      const remaining = document.querySelectorAll('#sealsCover .wax-seal-btn:not(.broken)').length;
      if (remaining === 0) {
        setTimeout(() => {
          document.getElementById('sealsCover').classList.add('opened');
          revealGift();
        }, 280);
      }
    });
  });

  // 5-Tap Magic Cracker interaction
  let crackerTaps = 0;
  document.getElementById('crackerCover').addEventListener('click', () => {
    if (giftRevealed) return;
    crackerTaps++;
    const orb = document.getElementById('crackerOrb');
    orb.style.transform = 'scale(' + (1 + crackerTaps * 0.08) + ') rotate(' + (crackerTaps % 2 === 0 ? 8 : -8) + 'deg)';
    setTimeout(() => { orb.style.transform = 'scale(1)'; }, 120);
    const dots = document.querySelectorAll('#crackerDots .cracker-dot');
    if (dots[crackerTaps - 1]) dots[crackerTaps - 1].classList.add('lit');
    AudioEngine.playPopCard();
    launchConfetti(12, 0.5);
    const left = Math.max(0, 5 - crackerTaps);
    document.getElementById('crackerPrompt').textContent = left > 0 ? ('Ещё ' + left + '!') : 'Бум! 🎉';
    if (crackerTaps >= 5) {
      document.getElementById('crackerCover').classList.add('popped');
      revealGift();
    }
  });

  // Canvas Scratch / Tear / Frost pointer handlers
  function getCanvasPos(e) {
    const rect = unwrapCanvas.getBoundingClientRect();
    const cx = e.touches ? e.touches[0].clientX : e.clientX;
    const cy = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (cx - rect.left) * (unwrapCanvas.width / rect.width),
      y: (cy - rect.top) * (unwrapCanvas.height / rect.height),
      pageX: cx, pageY: cy
    };
  }

  function applyCanvasErase(pt) {
    if (activeWrap.kind === 'tear') {
      // Jagged torn paper rip + white paper fiber border + flying paper scraps!
      uCtx.save();
      uCtx.globalCompositeOperation = 'source-atop';
      uCtx.fillStyle = 'rgba(255, 255, 255, 0.92)';
      drawJaggedPolygon(uCtx, pt.x, pt.y, 29);
      uCtx.fill();

      uCtx.globalCompositeOperation = 'destination-out';
      drawJaggedPolygon(uCtx, pt.x, pt.y, 24);
      uCtx.fill();
      uCtx.restore();

      if (Math.random() < 0.45) spawnPaperScraps(pt.pageX, pt.pageY, activeWrap.scrapA, activeWrap.scrapB);
      AudioEngine.playUnwrapSfx('tear');
    } else {
      // Smooth metallic scratch or frost melt
      uCtx.globalCompositeOperation = 'destination-out';
      uCtx.lineCap = 'round'; uCtx.lineJoin = 'round';
      uCtx.lineWidth = activeWrap.kind === 'frost' ? 42 : 34;
      if (lastPt) {
        uCtx.beginPath(); uCtx.moveTo(lastPt.x, lastPt.y); uCtx.lineTo(pt.x, pt.y); uCtx.stroke();
      } else {
        uCtx.beginPath(); uCtx.arc(pt.x, pt.y, 18, 0, Math.PI * 2); uCtx.fill();
      }
      AudioEngine.playUnwrapSfx('scratch');
    }
    lastPt = pt;
    checkThrottle++;
    if (checkThrottle % 5 === 0) checkCanvasCleared();
  }

  function drawJaggedPolygon(c, cx, cy, r) {
    const spikes = 11;
    c.beginPath();
    for (let i = 0; i < spikes; i++) {
      const ang = (Math.PI * 2 * i) / spikes;
      const rad = r * (0.72 + Math.random() * 0.48);
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
  }

  function checkCanvasCleared() {
    if (giftRevealed) return;
    const pixels = uCtx.getImageData(0, 0, unwrapCanvas.width, unwrapCanvas.height).data;
    let cleared = 0, total = 0;
    for (let i = 3; i < pixels.length; i += 64) {
      total++;
      if (pixels[i] < 128) cleared++;
    }
    const pct = Math.round((cleared / Math.max(1, total)) * 100);
    if (pct >= scratchThreshold) revealGift();
  }

  function revealGift() {
    if (giftRevealed) return;
    giftRevealed = true;
    unwrapCanvas.classList.add('revealed');
    document.getElementById('ribbonLayer').classList.remove('active');
    document.getElementById('sealsLayer').classList.remove('active');
    document.getElementById('crackerLayer').classList.remove('active');
    document.getElementById('unwrapHintBar').style.display = 'none';
    document.getElementById('revealActions').classList.add('show');
    AudioEngine.playRevealFanfare();
    launchConfetti(95, 0.45);
    setTimeout(() => launchConfetti(65, 0.35), 420);
  }

  unwrapCanvas.addEventListener('pointerdown', (e) => {
    if (giftRevealed) return; e.preventDefault(); isDrawing = true; lastPt = null; applyCanvasErase(getCanvasPos(e));
  });
  window.addEventListener('pointermove', (e) => {
    if (!isDrawing || giftRevealed) return; applyCanvasErase(getCanvasPos(e));
  });
  window.addEventListener('pointerup', () => {
    if (isDrawing) { isDrawing = false; lastPt = null; checkCanvasCleared(); }
  });
  unwrapCanvas.addEventListener('touchstart', (e) => {
    if (giftRevealed) return; e.preventDefault(); isDrawing = true; lastPt = null; applyCanvasErase(getCanvasPos(e));
  }, { passive: false });
  unwrapCanvas.addEventListener('touchmove', (e) => {
    if (!isDrawing || giftRevealed) return; e.preventDefault(); applyCanvasErase(getCanvasPos(e));
  }, { passive: false });
  unwrapCanvas.addEventListener('touchend', () => {
    if (isDrawing) { isDrawing = false; lastPt = null; checkCanvasCleared(); }
  });

  document.getElementById('quickRevealBtn').addEventListener('click', revealGift);
  document.getElementById('replayBtn').addEventListener('click', () => {
    AudioEngine.playPopCard();
    unwrapInitialized = false;
    giftRevealed = false;
    document.getElementById('revealActions').classList.remove('show');
    showScreen('screenIntro');
  });

  // Save PNG coupon with custom typography (respects newlines, chosen font, alignment & long words)
  document.getElementById('saveCouponBtn').addEventListener('click', async () => {
    try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) {}
    const cv = document.createElement('canvas');
    cv.width = 1080; cv.height = 1350;
    const c = cv.getContext('2d');
    const palettes = {
      romance:   ['#1a0710', '#380f22', '#f6d591', '#ffe7b0'],
      fireplace: ['#1b0c05', '#3e1a08', '#ffd485', '#ffe9b8'],
      rink:      ['#061324', '#102e4f', '#f8dd96', '#ffefc2'],
      square:    ['#080d22', '#172452', '#ffe08a', '#fff0be']
    };
    const pal = palettes[currentTheme] || palettes.romance;
    const bg = c.createLinearGradient(0, 0, 1080, 1350);
    bg.addColorStop(0, pal[0]); bg.addColorStop(0.55, pal[1]); bg.addColorStop(1, pal[0]);
    c.fillStyle = bg; c.fillRect(0, 0, 1080, 1350);
    c.strokeStyle = pal[2]; c.lineWidth = 4; c.strokeRect(56, 56, 968, 1238);
    c.setLineDash([12, 12]); c.lineWidth = 2; c.strokeRect(82, 82, 916, 1186); c.setLineDash([]);

    function wrapText(text, x, y, maxW, lineH) {
      const paragraphs = String(text || '').split(/\\r?\\n/);
      let cy = y;
      for (let p = 0; p < paragraphs.length; p++) {
        const words = paragraphs[p].trim().split(/\\s+/).filter(Boolean);
        if (!words.length) { cy += Math.round(lineH * 0.6); continue; }
        let line = '';
        for (let i = 0; i < words.length; i++) {
          const test = line ? line + ' ' + words[i] : words[i];
          if (c.measureText(test).width > maxW && line) {
            c.fillText(line, x, cy, maxW);
            line = words[i];
            cy += lineH;
          } else {
            line = test;
          }
        }
        if (line) { c.fillText(line, x, cy, maxW); cy += lineH; }
      }
      return cy;
    }

    const align = certStyle.textAlign || 'center';
    const anchorX = align === 'left' ? 140 : (align === 'right' ? 940 : 540);
    c.textAlign = align;
    const sTitle = Math.round((Number(certStyle.titleSize) || 27) * 2.35);
    const sWish = Math.round((Number(certStyle.wishSize) || 14) * 2.35);
    const titleW = certStyle.fontFamily === 'Marck Script' ? '400' : '700';
    const signStyle = isItalicCapable ? 'italic 600' : '400';

    c.fillStyle = pal[2]; c.font = '700 28px "Manrope", sans-serif';
    c.fillText((CONFIG.prizeBadge || 'ПЕРСОНАЛЬНЫЙ СЕРТИФИКАТ').toUpperCase(), anchorX, 190, 820);
    c.fillStyle = '#ffffff'; c.font = titleW + ' 54px ' + chosenFont;
    c.fillText(CONFIG.recipientName || '', anchorX, 290, 820);
    c.fillStyle = pal[3]; c.font = titleW + ' ' + sTitle + 'px ' + chosenFont;
    const ny = wrapText(CONFIG.prizeTitle || '', anchorX, 440, 800, Math.round(sTitle * 1.18));
    c.fillStyle = 'rgba(255,255,255,0.88)'; c.font = '400 ' + sWish + 'px ' + chosenFont;
    wrapText(CONFIG.finalWish || '', anchorX, Math.max(ny + 55, 700), 800, Math.round(sWish * 1.48));
    c.fillStyle = pal[3]; c.font = signStyle + ' 52px ' + chosenFont;
    c.fillText(CONFIG.senderSign || '', anchorX, 1100, 820);
    c.fillStyle = 'rgba(255,255,255,0.65)'; c.font = '600 24px "Manrope", sans-serif';
    c.fillText((CONFIG.couponFooter || '').toUpperCase(), anchorX, 1190, 820);

    const a = document.createElement('a'); a.download = 'new-year-gift-2027.png'; a.href = cv.toDataURL('image/png'); a.click();
  });

  // ==================== BOOTSTRAP ====================
  root.setAttribute('data-theme', currentTheme);
  const imgs = CONFIG.sceneImages || {};
  if (imgs[currentTheme]) {
    sceneBgLayer.style.backgroundImage = 'url("' + imgs[currentTheme] + '")';
  }
  initSceneEntities();
  if (currentTheme === 'square') { spawnFireworkRocket(); lastRocketTime = performance.now() - 400; }
  window.addEventListener('resize', () => {
    initSceneEntities();
    if (document.getElementById('screenScratch').classList.contains('active') && !giftRevealed && activeWrap.kind !== 'ribbon' && activeWrap.kind !== 'seals' && activeWrap.kind !== 'cracker') {
      initUnwrapStage();
    }
  });
  requestAnimationFrame(renderFrame);
})();
</script>
</body>
</html>`;
  }

  global.NYGiftEngine = {
    generateGiftHtml: generateGiftHtml
  };
})(typeof window !== 'undefined' ? window : globalThis);
