(()=>{
  'use strict';
  if(window.__PINK_PATCH_LOADED__) return;
  window.__PINK_PATCH_LOADED__ = true;
  window.__PINK_PATCH_VER__ = 'p1.0';

  // 1. 判斷是不是從 iPhone 主畫面圖標打開（全屏 PWA 模式）
  const isPWA = window.navigator.standalone === true ||
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  if(isPWA) document.documentElement.classList.add('is-pwa');

  // 2. 全局樣式補丁：解決 iOS 鍵盤關閉後頁面卡在半空（100dvh 僵死）
  const css = `
@media (max-width: 519px) {
  html, body {
    height: 100% !important;
    overflow: hidden !important;
  }
  .stage {
    height: 100% !important;
    min-height: 0 !important;
  }
  html.is-pwa .stage {
    height: 100lvh !important;
  }
  .ph {
    height: 100% !important;
    min-height: 0 !important;
  }
}
`;
  let stEl = document.getElementById('pink-patch-css');
  if(!stEl){
    stEl = document.createElement('style');
    stEl.id = 'pink-patch-css';
    document.head.appendChild(stEl);
  }
  stEl.textContent = css;

  // 3. 全局防偏移補丁：收起鍵盤／選完顏色日期後，自動把畫面歸位到 (0,0)
  const isTyping = () => {
    const ae = document.activeElement;
    if(!ae) return false;
    if(ae.isContentEditable) return true;
    const tag = ae.tagName;
    if(tag === 'TEXTAREA' || tag === 'SELECT') return true;
    if(tag === 'INPUT'){
      const t = (ae.type || 'text').toLowerCase();
      return !['range', 'checkbox', 'radio', 'button', 'submit', 'file'].includes(t);
    }
    return false;
  };

  const snapTop = () => {
    if(isTyping()) return;
    if(window.scrollY !== 0 || window.scrollX !== 0){
      window.scrollTo(0, 0);
    }
    if(document.documentElement.scrollTop !== 0) document.documentElement.scrollTop = 0;
    if(document.body.scrollTop !== 0) document.body.scrollTop = 0;
    ['.stage', '#ph', '#v-home'].forEach(sel => {
      const el = document.querySelector(sel);
      if(el && el.scrollTop !== 0) el.scrollTop = 0;
    });
  };

  const scheduleSnap = () => {
    setTimeout(snapTop, 80);
    setTimeout(snapTop, 260);
    setTimeout(snapTop, 520);
  };

  document.addEventListener('focusout', scheduleSnap, true);
  window.addEventListener('scroll', () => {
    if(!isTyping() && (window.scrollY !== 0 || window.scrollX !== 0)){
      window.scrollTo(0, 0);
    }
  }, { passive: true });
  window.addEventListener('pageshow', scheduleSnap);
  window.addEventListener('orientationchange', scheduleSnap);
  document.addEventListener('visibilitychange', () => {
    if(!document.hidden) scheduleSnap();
  });
  if(window.visualViewport){
    window.visualViewport.addEventListener('resize', () => {
      if(!isTyping()) scheduleSnap();
    });
  }
  document.addEventListener('click', e => {
    if(e.target && e.target.closest && e.target.closest('[data-go="home"]')){
      setTimeout(snapTop, 60);
    }
  }, true);
})();
