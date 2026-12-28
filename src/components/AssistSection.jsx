import { useLayoutEffect, useRef } from 'react';
import './CardSwap.css';

const SERVICES = [
  {
    title: 'Full-Stack Development',
    line: 'I build complete, production-minded applications — connecting responsive interfaces to reliable backend services, structured data and maintainable business logic.',
    skills: ['React & TypeScript', 'FastAPI', 'Node.js & Express', 'PostgreSQL'],
  },
  {
    title: 'API Integration & Data Flow',
    line: 'I connect systems through validated APIs and predictable data flows. I work with real-time updates, external integrations, retries and resilient communication between services.',
    skills: ['REST APIs', 'WebSockets', 'Validation', 'Retries & idempotency'],
  },
  {
    title: 'Debugging & Optimization',
    line: 'I investigate bottlenecks, backend failures and inconsistent application behaviour, then improve reliability using systematic debugging, targeted optimization and regression testing.',
    skills: ['Performance analysis', 'Logs & tracing', 'API testing', 'Async processing'],
  },
  {
    title: 'Clean UI & User Experience',
    line: 'I translate complex functionality into interfaces that feel intuitive, responsive and intentional. I care about hierarchy, interaction design and smooth, purposeful motion.',
    skills: ['Responsive interfaces', 'React components', 'Accessible interactions', 'Motion design'],
  },
  {
    title: 'Project Architecture',
    line: 'I structure applications around maintainable boundaries, scalable data workflows and dependable deployment practices — from asynchronous jobs to service integrations.',
    skills: ['Modular services', 'Celery & Redis', 'Docker', 'CI/CD'],
  },
];

function Chapter({ service, index }) {
  return <article className="assist-orb-chapter">
    <div className="assist-orb-chapter__top" data-orb-reveal>
      <span>{String(index+1).padStart(2,'0')} / {String(SERVICES.length).padStart(2,'0')}</span><span>Expertise</span>
    </div>
    <div className="assist-orb-chapter__body" data-orb-reveal>
      <h3>{service.title}</h3><p>{service.line}</p>
    </div>
    <div className="assist-orb-chapter__skills" data-orb-reveal aria-label="Technologies and capabilities">
      {service.skills.map(skill => <span key={skill}>{skill}</span>)}
    </div>
  </article>;
}


const style = `
.expertise-reel{position:absolute;inset:0 0 0 50%;overflow:hidden;pointer-events:none}
.expertise-window{position:absolute;inset:12% 9% 18%;overflow:hidden}
.expertise-window .assist-orb-chapter{visibility:visible;opacity:1;background:#f4f2ec;width:100%;height:100%;padding:clamp(20px,min(3vw,5vh),64px);gap:1.2vh;will-change:transform;transform:translateY(105%)}
.expertise-window .assist-orb-chapter:nth-child(even){background:#e4d4f0}
.expertise-window h3{font-size:clamp(28px,min(4vw,7vh),82px);max-width:100%}
.expertise-window p{font-size:clamp(15px,min(1.22vw,2.2vh),23px)}
.expertise-pointer{position:absolute;bottom:7%;left:9%;right:9%;display:flex;align-items:center;gap:1.25rem;opacity:0;color:#e4d4f0;font:500 12px/1 Arial,sans-serif;letter-spacing:.14em}
.expertise-pointer svg{width:20px;height:30px;flex-shrink:0}
.expertise-meter{flex:1;height:1px;background:#ffffff36}
.expertise-meter i{display:block;height:100%;background:#e4d4f0;transform-origin:left}
@media(max-width:760px) and (orientation:portrait){
 .expertise-reel{inset:50% 0 0}
 .expertise-window{inset:4% 5.5% 14%}
 .expertise-pointer{left:5.5%;right:5.5%;bottom:3%;font-size:10px}
 .expertise-pointer svg{height:20px}
 .expertise-window .assist-orb-chapter{padding:clamp(12px,2.4svh,26px);gap:5px}
 .expertise-window h3{font-size:min(7.4vw,3.65svh)}
 .expertise-window p{font-size:min(3.7vw,1.8svh);line-height:1.33}
 .expertise-window .assist-orb-chapter__body{gap:1.2svh}
 .expertise-window .assist-orb-chapter__skills{font-size:min(3vw,1.45svh)}
}
@media(orientation:landscape) and (max-height:570px){
 .expertise-window{inset:4% 5% 14%}
 .expertise-window .assist-orb-chapter{padding:3vh;gap:4px}
 .expertise-window h3{font-size:5.7vh}
 .expertise-window p{font-size:3.35vh;line-height:1.25}
 .expertise-window .assist-orb-chapter__skills{font-size:2.7vh}
 .expertise-pointer{bottom:2%;left:5%;right:5%}
}
`;

export default function AssistSection({reduced=false}){
  const reel=useRef(null);
  useLayoutEffect(()=>{
    if(reduced)return;
    const el=reel.current,root=el.closest('.portrait-sequence'),pin=el.closest('.portrait-pin');
    const cards=Array.from(el.querySelectorAll('article'));
    const lines=cards.map(card=>Array.from(card.querySelectorAll('[data-orb-reveal]')));
    const pointer=el.querySelector('.expertise-pointer'),meter=pointer.querySelector('i'),arrow=pointer.querySelector('svg');
    const clamp=t=>Math.max(0,Math.min(1,t));
    const ease=t=>t*t*(3-2*t);
    let frame=0;
    function render(){
      frame=0;
      const scroll=-root.getBoundingClientRect().top/pin.clientHeight;
      const progress=(scroll-1.54)/.73;
      pointer.style.opacity=ease(clamp((scroll-1.22)/.18));
      meter.style.transform='scaleX('+clamp((progress+.05)/4.48)+')';
      arrow.style.transform='translateY('+(5*Math.sin(Math.PI*clamp(progress%1)))+'px)';
      cards.forEach((card,i)=>{
        const enter=ease(clamp((progress-i)/.46));
        const leave=i===cards.length-1?0:ease(clamp((progress-i-1)/.46));
        card.style.opacity=enter===0||leave===1?'0':'1';
        card.style.transform='translate3d(0,'+((1-enter-leave)*104)+'%,0)';
        lines[i].forEach((line,j)=>{
          const t=ease(clamp((progress-i-.11-j*.055)/.30));
          line.style.opacity=t;
          line.style.transform='translateY('+((1-t)*22)+'px)';
        });
      });
    }
    const schedule=()=>{if(!frame)frame=requestAnimationFrame(render)};
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    render();
    return ()=>{window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);cancelAnimationFrame(frame)};
  },[reduced]);
  const chapters=SERVICES.map((service,index)=><Chapter key={service.title} service={service} index={index}/>);
  if(reduced)return <section className="assist-page assist-page--orb assist-page--reduced"><div className="assist-stage"><header className="assist-copy"><h2>What can I help you with?</h2></header><div className="assist-orb-static">{chapters}</div></div></section>;
  return <div ref={reel} className="expertise-reel">
    <style>{style}</style>
    <div className="expertise-window">{chapters}</div>
    <div className="expertise-pointer" aria-hidden="true">
      <svg viewBox="0 0 20 30" stroke="currentColor" strokeWidth="1.5" fill="none"><path d="M10 1V27M2 19L10 27L18 19"/></svg>
      <div className="expertise-meter"><i/></div>
    </div>
  </div>;
}
