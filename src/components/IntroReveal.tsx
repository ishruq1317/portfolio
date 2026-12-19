// Opening sequence: name rises, a light seam draws across the screen, then the screen splits open along it.
// Pure CSS (see globals.css "Intro") so it starts on first paint; the inline script below only skips or ends it.
//
// The script runs while the HTML is parsed, before first paint. States on <html data-intro>:
// skip (already seen this session / reduced motion) → play → open (screen splitting, hero may enter) → done.
// Any click, key, wheel or touch skips straight to done.
const INTRO_SCRIPT = `(function(){var d=document.documentElement;try{if(sessionStorage.getItem('intro-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.dataset.intro='skip';return}sessionStorage.setItem('intro-seen','1')}catch(e){d.dataset.intro='skip';return}
d.dataset.intro='play';
function open(){if(d.dataset.intro==='play'){d.dataset.intro='open';dispatchEvent(new Event('intro:open'))}}
function done(){open();d.dataset.intro='done'}
addEventListener('animationstart',function(e){if(e.animationName==='intro-split-top')open()});
addEventListener('animationend',function(e){if(e.animationName==='intro-split-top')done()});
['pointerdown','keydown','wheel','touchstart'].forEach(function(t){addEventListener(t,done,{once:true,passive:true})});
setTimeout(done,4000)})();`;

export default function IntroReveal() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      <div className="intro" aria-hidden="true">
        <div className="intro-panel intro-panel--top">
          <span className="intro-kicker">Portfolio &middot; 2026</span>
          <span className="intro-name">
            <span className="intro-word"><span>Hasin</span></span>{' '}
            <span className="intro-word"><span className="gradient-text">Ishruq</span></span>
          </span>
        </div>
        <div className="intro-panel intro-panel--bottom">
          <span className="intro-role">Full-Stack Engineering &middot; Medical AI Research</span>
        </div>
        <div className="intro-glow" />
        <div className="intro-seam" />
      </div>
    </>
  );
}
