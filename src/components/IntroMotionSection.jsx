import AssistSection from './AssistSection';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
const portraitStyles = "@import url('https://fonts.googleapis.com/css2?family=Anton&display=swap');\n\n.portrait-home a{color:inherit;text-decoration:none}.portrait-home a:focus-visible,.portrait-home button:focus-visible{outline:2px solid #fff9e4;outline-offset:5px}\n.portrait-home{font-family:Arial,sans-serif;color:#fff9e4;min-height:100svh;display:flex;flex-direction:column;background:#241733}\n.portrait-header{flex-shrink:0;height:56px;display:flex;align-items:center;justify-content:space-between;padding:0 2.85vw;position:relative;z-index:5;font-size:.86rem}\n.portrait-nav{display:flex;gap:clamp(14px,2.6vw,42px);align-items:center}.portrait-nav a{opacity:.83}.portrait-nav a:hover,.portrait-nav a:focus-visible{opacity:1}.portrait-nav .portrait-active{opacity:1;text-decoration:underline;text-underline-offset:4px}\n.portrait-contact{display:flex;align-items:center;gap:.8rem}.portrait-contact span{display:grid;place-items:center;border:1px solid #ffffff35;border-radius:50%;width:30px;height:30px}\n.portrait-hero{position:relative;isolation:isolate;flex:1;min-height:calc(100svh - 56px);overflow:hidden;container-type:size;background:#4f375e}\n.portrait-media{position:absolute;inset:0;height:100%;width:100%;object-fit:cover;object-position:50% 27%;display:block;user-select:none;pointer-events:none}\n#portrait-home-wind{visibility:hidden}#portrait-home-wind.ready{visibility:visible}\n/* Optical focus: one live portrait, blurred only outside the moving selection. */\n.portrait-focus-blur{position:absolute;inset:0;z-index:1;pointer-events:none;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);\n --l:calc(var(--frame-x,50%) - var(--frame-w,30%)/2);--r:calc(var(--frame-x,50%) + var(--frame-w,30%)/2);--t:calc(var(--frame-y,42%) - var(--frame-h,54%)/2);--b:calc(var(--frame-y,42%) + var(--frame-h,54%)/2);\n clip-path:polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,var(--l) var(--t),var(--l) var(--b),var(--r) var(--b),var(--r) var(--t),var(--l) var(--t),0 0)}\n@media(pointer:coarse),(prefers-reduced-motion:reduce){.portrait-focus-blur{display:none}}\n\n.portrait-display-name{position:absolute;inset:0;margin:0;pointer-events:none;color:#fffbe5;z-index:2;font-family:Anton,Impact,'Arial Narrow',sans-serif;font-weight:400;font-size:min(13.6vw,22vh);letter-spacing:-.025em;line-height:1.02;text-transform:uppercase}\n.portrait-display-name span{position:absolute;white-space:nowrap;display:block;left:2.85%;top:6.5%}\n.portrait-display-name .portrait-last{left:auto;top:auto;right:2.85%;bottom:5.7%}\n.portrait-focus{position:absolute;z-index:3;width:var(--frame-w,30%);height:var(--frame-h,54%);left:var(--frame-x,50%);top:var(--frame-y,42%);transform:translate(-50%,-50%);border:1px solid rgba(255,249,228,.87);pointer-events:none}\n.portrait-focus i{position:absolute;width:8px;height:8px;background:#fffbe5}.portrait-focus i:nth-child(1){top:-4px;left:-4px}.portrait-focus i:nth-child(2){top:-4px;right:-4px}.portrait-focus i:nth-child(3){bottom:-4px;left:-4px}.portrait-focus i:nth-child(4){bottom:-4px;right:-4px}\n/* Editor-style cursor, aligned to the real pointer hotspot. */\n.portrait-pointer{display:none;position:absolute;z-index:6;left:var(--pointer-x,50%);top:var(--pointer-y,42%);width:34px;height:36px;pointer-events:none;transform:translate(-3px,-3px);filter:drop-shadow(0 2px 3px #160c244d)}\n@media(pointer:fine) and (prefers-reduced-motion:no-preference){.portrait-hero.cursor-ready{cursor:none}.portrait-hero.cursor-ready:not(.pointer-away) .portrait-pointer{display:block}.portrait-hero.cursor-ready:has(.portrait-motion:hover) .portrait-pointer{display:none}}\n.portrait-motion{position:absolute;z-index:4;bottom:2.5%;left:2.85%;color:#fffbe5;border:1px solid #fff9e44a;border-radius:30px;background:#271a344f;font:inherit;font-size:.75rem;cursor:pointer;padding:.65rem .9rem;transition:background .2s}.portrait-motion:hover{background:#271a34b3}\n@media(max-width:640px){.portrait-header{height:58px;padding:0 5vw;font-size:.78rem}.portrait-nav{gap:18px}.portrait-nav .portrait-about{display:none}.portrait-hero{min-height:calc(100svh - 58px)}.portrait-display-name{font-size:23vw;letter-spacing:-.028em}.portrait-display-name span{left:4%;top:5%}.portrait-display-name .portrait-last{right:4%;bottom:7%}.portrait-media{object-position:49% 40%}.portrait-motion{left:4%;bottom:2%;font-size:.68rem}.portrait-contact{gap:.4rem}}\n@media(pointer:coarse),(prefers-reduced-motion:reduce){.portrait-focus{display:none}}\n@media(prefers-reduced-motion:reduce){#portrait-home-wind{display:none}.portrait-motion{display:none}}\n";

function PortraitHero() {
 const heroRef=useRef(null),photoRef=useRef(null),canvasRef=useRef(null),buttonRef=useRef(null);
 useEffect(()=>{
 const hero=heroRef.current, photo=photoRef.current, canvas=canvasRef.current, btn=buttonRef.current, reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const controller=new AbortController(), signal=controller.signal;
 if(!hero||!photo||!canvas||!btn)return;
 let x=0,y=0,tx=0,ty=0,w=0,h=0,fw=0,fh=0,cursorRAF=0;
 const clamp=(v,a,b)=>Math.min(Math.max(v,a),b);
 function renderFrame(){hero.style.setProperty('--frame-x',x+'px');hero.style.setProperty('--frame-y',y+'px')}
 function sizeFrame(){const r=hero.getBoundingClientRect();w=r.width;h=r.height;fw=Math.min(w*.31,h*.62);fh=Math.min(h*.55,fw*1.13);hero.style.setProperty('--frame-w',fw+'px');hero.style.setProperty('--frame-h',fh+'px');x=tx=w*.5;y=ty=h*.337;renderFrame()}
 function advance(){x+=(tx-x)*.14;y+=(ty-y)*.14;renderFrame();if(Math.abs(tx-x)+Math.abs(ty-y)>.16)cursorRAF=requestAnimationFrame(advance);else{cursorRAF=0;x=tx;y=ty;renderFrame()}}
 function move(e){if(e.pointerType==='touch'||reduce.matches)return;const b=hero.getBoundingClientRect();hero.classList.remove('pointer-away');const px=e.clientX-b.left,py=e.clientY-b.top;hero.style.setProperty('--pointer-x',px+'px');hero.style.setProperty('--pointer-y',py+'px');tx=clamp(px,fw/2,w-fw/2);ty=clamp(py,fh/2,h-fh/2);if(!cursorRAF)cursorRAF=requestAnimationFrame(advance)}
 hero.addEventListener('pointermove',move,{passive:true,signal});hero.addEventListener('pointerleave',()=>{hero.classList.add('pointer-away');tx=w*.5;ty=h*.337;if(!cursorRAF)cursorRAF=requestAnimationFrame(advance)},{signal});window.addEventListener('resize',sizeFrame,{passive:true,signal});sizeFrame();hero.classList.add('cursor-ready');
 // A single high-resolution image is sampled in a stationary coordinate system.
 // Only the feathered right-hand free-hair region is displaced. There are no AI video frames to morph or flicker.
 const stopWind=fallback2D();
 function fallback2D(){
   const ctx=canvas.getContext('2d',{alpha:false});
   if(!ctx)return;
   let running=!reduce.matches, visible=true, raf=0, t=0, last=0, drawn=0, loaded=false;
   const smooth=(a,b,v)=>{let x=Math.max(0,Math.min(1,(v-a)/(b-a)));return x*x*(3-2*x)};
   // A feathered, continuous inverse warp samples the same source pixels at every frame.
   // It affects only the loose hair to the right of the face; no generated frames, cuts or whole-body movement.
   let patch, source, cols, rows, left, top, pw, ph;
   function initialize(){
     const W=canvas.width,H=canvas.height;
     const wide=W/H>1.3; left=Math.floor(W*(wide?.55:.62)); top=Math.floor(H*.39);
     pw=Math.ceil(W*(wide?.215:.34)); ph=Math.ceil(H*.45);
     source=ctx.getImageData(left,top,pw,ph);
     patch=ctx.createImageData(pw,ph);
     cols=Array.from({length:pw},(_,j)=>{const x=wide?((left+j)/W-.56)*1.42+.635:(left+j)/W;return [smooth(.654,.710,x)*(1-smooth(.79,.855,x)),smooth(.697,.742,x)*(1-smooth(.82,.865,x))]});
     rows=Array.from({length:ph},(_,j)=>{const y=(top+j)/H;return [y,smooth(.415,.53,y)*(1-smooth(.695,.805,y)),smooth(.455,.49,y)*(1-smooth(.665,.74,y))]});
   }
   function draw(t){
     const input=source.data,out=patch.data,W=canvas.width;
     for(let y=0;y<ph;y++){
       const [v,weight,wisp]=rows[y];
       const sway=W*weight*(.0016*Math.sin(t*.78-v*8)+.00055*Math.sin(t*1.25+v*11));
       const fly=W*wisp*.001*Math.sin(t*.84-v*9);
       for(let x=0;x<pw;x++){
         const [a,b]=cols[x],u=Math.max(0,Math.min(pw-1,x-sway*a-fly*b)),i=Math.floor(u),f=u-i;
         const j=(y*pw+i)*4,k=(y*pw+x)*4,j2=(y*pw+Math.min(pw-1,i+1))*4;
         out[k]=input[j]+(input[j2]-input[j])*f;
         out[k+1]=input[j+1]+(input[j2+1]-input[j+1])*f;
         out[k+2]=input[j+2]+(input[j2+2]-input[j+2])*f;
         out[k+3]=255;
       }
     }
     ctx.putImageData(patch,left,top);
   }
   function frame(now){if(!running||!visible||document.hidden||!loaded){raf=0;last=0;return}if(last)t+=(now-last)/1000;last=now;if(now-drawn>24){draw(t);drawn=now}raf=requestAnimationFrame(frame)}
   function sync2(){if(running&&visible&&!document.hidden&&loaded){if(!raf){last=0;raf=requestAnimationFrame(frame)}}else if(raf){cancelAnimationFrame(raf);raf=0;last=0}btn.setAttribute('aria-pressed',String(!running));btn.textContent=running?'Pause motion  Ⅱ':'Play motion  ▶'}
   function ready2(){if(!photo.naturalWidth)return;canvas.width=photo.naturalWidth;canvas.height=photo.naturalHeight;ctx.drawImage(photo,0,0);initialize();loaded=true;draw(0);canvas.classList.add('ready');btn.hidden=false;sync2()}
   btn.addEventListener('click',()=>{running=!running;sync2()},{signal});document.addEventListener('visibilitychange',sync2,{signal});reduce.addEventListener('change',()=>{running=!reduce.matches;sync2()},{signal});
   const observer=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??false;sync2()});observer.observe(hero);
   photo.addEventListener('load',ready2,{signal});if(photo.complete)ready2();
   return ()=>{observer.disconnect();if(raf)cancelAnimationFrame(raf);canvas.classList.remove('ready')};
 }

 return ()=>{controller.abort();if(cursorRAF)cancelAnimationFrame(cursorRAF);stopWind?.();hero.classList.remove('cursor-ready')};
 },[]);
 return <section className="portrait-home" id="home" aria-labelledby="portrait-home-title">
  <style>{portraitStyles}</style>
  <header className="portrait-header"><nav className="portrait-nav" aria-label="Portfolio navigation"><a className="portrait-active" href="#home" aria-current="page">Home</a><a href="#selected-work">Work</a><a className="portrait-about" href="#creative-world-heading">About</a><a href="#projects">Archive</a></nav><a className="portrait-contact" href="#get-in-touch-title">Contact me <span aria-hidden="true">↗</span></a></header>
  <div className="portrait-hero" ref={heroRef} aria-label="Portrait of Soumya Mishra">
   <picture><source media="(max-aspect-ratio: 1/1)" srcSet="/portrait/soumya-avatar.webp"/><img className="portrait-media" ref={photoRef} src="/portrait/soumya-desk.webp" alt="Anime portrait of Soumya Mishra wearing glasses and headphones at her coding desk" fetchPriority="high" draggable={false}/></picture>
   <canvas className="portrait-media" id="portrait-home-wind" ref={canvasRef} aria-hidden="true"/>
   <div className="portrait-focus-blur" aria-hidden="true"/>
   <h1 className="portrait-display-name" id="portrait-home-title"><span>Soumya</span><span className="portrait-last">Mishra</span></h1>
   <div className="portrait-focus" aria-hidden="true"><i/><i/><i/><i/></div>
   <svg className="portrait-pointer" viewBox="0 0 34 36" aria-hidden="true" focusable="false"><path d="M3 3 L8.5 32 L15.4 22.1 L30.2 17.5 Z" fill="#121016" stroke="#fff9e4" strokeWidth="1.65" strokeLinejoin="round"/></svg>
   <button className="portrait-motion" ref={buttonRef} type="button" aria-pressed="false" hidden>Pause motion &nbsp;Ⅱ</button>
  </div>
 </section>;
}


const transitionStyles = `
.portrait-sequence{height:620svh;margin-bottom:0;position:relative;z-index:4;pointer-events:none}
.portrait-sequence .portrait-pin{position:sticky;top:0;height:100svh;overflow:hidden;isolation:isolate;background:#0a0a0a;pointer-events:auto}
.portrait-pin .portrait-home{height:100%;min-height:0;position:absolute;inset:0;background:#241733}
.portrait-pin .portrait-hero{min-height:0}
.portrait-pin .portrait-header{height:var(--nav-height,56px);overflow:hidden}
.portrait-pin .portrait-hero.reading{cursor:auto;pointer-events:none}
.portrait-pin .portrait-home.reading .portrait-header{visibility:hidden}
.portrait-pin .split-sheet{position:absolute;inset:0;z-index:8;min-height:0;height:100%;pointer-events:none;background:#0a0a0a;color:#f4f2ec;font-family:"Helvetica Neue","Avenir Next",Avenir,Arial,sans-serif;clip-path:inset(0 0 0 100%)}
.split-sheet .assist-copy{transform-origin:top left}
.split-sheet .assist-title-line{white-space:nowrap}
.split-sheet .assist-title-line>span{width:max-content}\n.split-sheet .ink-word{display:inline-block;will-change:transform,opacity}
@media(max-width:640px){.portrait-pin .portrait-header{height:var(--nav-height,58px)}}
`;

export default function IntroMotionSection() {
  const ref=useRef(null);
  const reduced=useReducedMotion();
  useLayoutEffect(()=>{
    if(reduced || !ref.current) return;
    const root=ref.current;
    const get=selector=>root.querySelector(selector);
    const pin=get('.portrait-pin'),hero=get('.portrait-hero'),nav=get('.portrait-header');
    const sheet=get('.split-sheet'),copy=get('.assist-copy'),kicker=get('.assist-kicker');
    const words=[...root.querySelectorAll('.ink-word')];
    const extras=[...root.querySelectorAll('.portrait-display-name,.portrait-focus,.portrait-pointer,.portrait-focus-blur,.portrait-motion')];
    const step=(x,a,b)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
    let frame=0,previous=-1;
    function draw(){
      frame=0;
      const h=pin.clientHeight,w=pin.clientWidth;
      const p=Math.max(0,Math.min(1,-root.getBoundingClientRect().top/Math.max(1,1.8*h)));
      if(previous===p)return;
      previous=p;
      const stacked=w<=760 && h>w;
      const fade=step(p,0,.115),split=step(p,.105,.365),exit=0;
      const coverage=(split+exit)/2;
      const reading=p>.113;
      hero.classList.toggle('reading',reading);hero.parentElement.classList.toggle('reading',reading);
      nav.inert=reading;
      get('.portrait-motion').inert=reading;
      nav.style.opacity=1-fade;
      nav.style.setProperty('--nav-height',((w<=640?58:56)*(1-fade))+'px');
      extras.forEach(el=>el.style.opacity=1-fade);
      hero.style.flex=stacked&&split>0?'0 0 '+(100-50*split)+'%':'';
      hero.style.transform=stacked?'none':'translateX('+(-25*split-12*exit)+'%)';
      sheet.style.clipPath=stacked?'inset('+100*(1-coverage)+'% 0 0)':'inset(0 0 0 '+100*(1-coverage)+'%)';
      const scale=Math.min(1,w*(stacked?.88:.416)/Math.max(1,get('.assist-title-line:last-child > span').scrollWidth));
      const dx=stacked?0:w*.486;
      const dy=(stacked?h*.75:h*.5)-copy.offsetTop-copy.offsetHeight*scale/2;
      copy.style.transform='translate3d('+dx*(1-exit)+'px,'+dy*(1-exit)+'px,0) scale('+(scale+(1-scale)*exit)+')';
      kicker.style.opacity=step(p,.30,.39);
      words.forEach((word,i)=>{
        const t=step(p,.35+i*.047,.447+i*.047);
        word.style.opacity=t;
        word.style.transform='translateY('+((1-t)*108)+'%)';
      });
      copy.style.opacity=1-step(p,.84,1);
      copy.style.translate='0 '+(-step(p,.84,1)*h*.145)+'px';
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
    const resize=()=>{previous=-1;schedule()};
    const observer=new ResizeObserver(resize);
    observer.observe(pin);observer.observe(copy);
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',resize);
    draw();
    return ()=>{observer.disconnect();cancelAnimationFrame(frame);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',resize)};
  },[reduced]);
  if(reduced)return <><PortraitHero/><AssistSection reduced/></>;
  return <div className="portrait-sequence" ref={ref}>
    <style>{transitionStyles}</style>
    <div className="portrait-pin">
      <PortraitHero/>
      <div className="split-sheet assist-page--orb">
        <header className="assist-copy">
          <p className="assist-kicker">What I Do</p>
          <h2>{['What can I','help you with?'].map(line=>
            <span className="assist-title-line" key={line}><span>{line.split(' ').map((word,i)=>
              <span key={word}>{i>0?' ':''}<span className="ink-word">{word}</span></span>
            )}</span></span>
          )}</h2>
        </header>
        <AssistSection/>
      </div>
    </div>
  </div>;
}
