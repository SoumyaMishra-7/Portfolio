import { useLayoutEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import './CardSwap.css';

gsap.registerPlugin(ScrollTrigger);
const SERVICES = [
  {
    title: 'Full-Stack Development',
    line: 'I build complete, production-minded applications — connecting responsive interfaces to reliable backend services, structured data and maintainable business logic.',
    skills: ['React & TypeScript', 'FastAPI', 'Node.js & Express', 'PostgreSQL'],
    side: 'right', position: 72, range: [0.09, 0.235],
  },
  {
    title: 'API Integration & Data Flow',
    line: 'I connect systems through validated APIs and predictable data flows. I work with real-time updates, external integrations, retries and resilient communication between services.',
    skills: ['REST APIs', 'WebSockets', 'Validation', 'Retries & idempotency'],
    side: 'left', position: 28, range: [0.265, 0.410],
  },
  {
    title: 'Debugging & Optimization',
    line: 'I investigate bottlenecks, backend failures and inconsistent application behaviour, then improve reliability using systematic debugging, targeted optimization and regression testing.',
    skills: ['Performance analysis', 'Logs & tracing', 'API testing', 'Async processing'],
    side: 'right', position: 76, range: [0.44, 0.585],
  },
  {
    title: 'Clean UI & User Experience',
    line: 'I translate complex functionality into interfaces that feel intuitive, responsive and intentional. I care about hierarchy, interaction design and smooth, purposeful motion.',
    skills: ['Responsive interfaces', 'React components', 'Accessible interactions', 'Motion design'],
    side: 'left', position: 32, range: [0.615, 0.760],
  },
  {
    title: 'Project Architecture',
    line: 'I structure applications around maintainable boundaries, scalable data workflows and dependable deployment practices — from asynchronous jobs to service integrations.',
    skills: ['Modular services', 'Celery & Redis', 'Docker', 'CI/CD'],
    side: 'right', position: 88, range: [0.79, 0.935],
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

const clamp = gsap.utils.clamp(0,1);
const mix = (a,b,t) => a+(b-a)*t;
const ease = gsap.parseEase('power2.inOut');

export default function AssistSection() {
  const sectionRef = useRef(null), stageRef = useRef(null), orbRef = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const section=sectionRef.current, stage=stageRef.current, orb=orbRef.current;
    if(reduced || !section || !stage || !orb) return;
    const chapters=Array.from(orb.querySelectorAll('.assist-orb-chapter'));
    const groups=chapters.map(c=>Array.from(c.querySelectorAll('[data-orb-reveal]')));
    let width=0,height=0,panelW=0,panelH=0,panelLeftRight=0,panelLeftLeft=0,panelTop=0,small=14;
    let active=-1,lastP=0,raw=0;
    const playhead={value:0};

    const measure=()=>{
      width=stage.clientWidth;height=stage.clientHeight;
      const mobile=width<=760;
      small=mobile?12:14;
      panelW=width*(mobile?.89:.54);
      panelLeftRight=width*(mobile?.055:.40);
      panelLeftLeft=width*(mobile?.055:.06);
      panelTop=height*(mobile?.34:.33);
      panelH=height-panelTop-height*.065;
      orb.style.setProperty('--orb-panel-w',panelW+'px');
      orb.style.setProperty('--orb-panel-h',panelH+'px');
    };

    // One persistent element morphs from a small sphere into each chapter's paper surface.
    // No path is drawn; the small orb is the only visual indicator.
    function paint(value) {
      const p=raw>=.985?1:raw<=0?0:clamp(value);
      lastP=p;
      let x=.07,y=.52,morph=0,idx=-1,op=0;
      let priorTime=0,priorX=.07;
      for(let i=0;i<SERVICES.length;i++){
        const item=SERVICES[i], [start,end]=item.range, point=item.position/100;
        if(p<start){
          const travel=clamp((p-priorTime)/(start-priorTime));
          x=mix(priorX,point,ease(travel));
          y-=Math.sin(Math.PI*travel)*.045;
          break;
        }
        if(p<=end){
          x=point;idx=i;
          const open=clamp((p-start)/.043),close=clamp((end-p)/.040);
          morph=ease(Math.min(open,close));
          op=Math.min(clamp((open-.49)/.51),clamp((close-.50)/.50));
          break;
        }
        priorTime=end;priorX=point;x=point;
        if(i===SERVICES.length-1)x=mix(point,.93,ease(clamp((p-end)/(1-end))));
      }
      if(idx!==active){
        if(active>=0){gsap.set(chapters[active],{autoAlpha:0});gsap.set(groups[active],{opacity:0,y:14});}
        if(idx>=0)gsap.set(chapters[idx],{autoAlpha:1});
        active=idx;
      }
      if(idx>=0){
        groups[idx].forEach((el,i)=>{
          const a=clamp((op-i*.105)/(1-i*.105));
          gsap.set(el,{opacity:a,y:(1-ease(a))*17});
        });
      }
      const w=mix(small,panelW,morph),h=mix(small,panelH,morph);
      const panelLeft=idx>=0&&SERVICES[idx].side==='left'?panelLeftLeft:panelLeftRight;
      const cx=mix(x*width,panelLeft+panelW/2,morph);
      const cy=mix(y*height,panelTop+panelH/2,morph);
      gsap.set(orb,{x:cx-w/2,y:cy-h/2,width:w,height:h,borderRadius:(50*(1-morph))+'%'});
    }

    measure();paint(0);
    const scene=gsap.timeline({paused:true});
    scene.to(playhead,{value:1,duration:1,ease:'none',onUpdate:()=>paint(playhead.value)});
    const trigger=ScrollTrigger.create({
      trigger:section,start:'top top',end:'bottom bottom',animation:scene,scrub:.32,
      onUpdate:self=>{raw=self.progress;if(raw<=0||raw>=.985)paint(raw);},
      onRefresh:self=>{raw=self.progress;measure();paint(self.progress);}
    });
    const words=section.querySelectorAll('.assist-title-line > span');
    const titleTween=gsap.fromTo(words,{yPercent:105},{yPercent:0,stagger:.12,ease:'power2.out',
      scrollTrigger:{trigger:section,start:'top 90%',end:'top 28%',scrub:.35}});
    const observer=new ResizeObserver(()=>{measure();paint(lastP);});
    observer.observe(stage);

    // Smooth native wheel motion only within this scroll scene, preserving the rest
    // of the site's navigation and existing scroll-linked sections.
    const lenis=new Lenis({
      autoRaf:false,smoothWheel:true,syncTouch:false,
      virtualScroll:()=>{const r=section.getBoundingClientRect();return r.top<=1&&r.bottom>=window.innerHeight-1;}
    });
    const sync=()=>ScrollTrigger.update();
    const tick=time=>lenis.raf(time*1000);
    lenis.on('scroll',sync);
    gsap.ticker.add(tick);
    trigger.refresh();
    return ()=>{
      gsap.ticker.remove(tick);lenis.off('scroll',sync);lenis.destroy();
      observer.disconnect();titleTween.scrollTrigger?.kill();titleTween.kill();trigger.kill();scene.kill();
      gsap.set(words,{clearProps:'transform'});gsap.set(orb,{clearProps:'transform,width,height,borderRadius'});
    };
  },[reduced]);

  return <section ref={sectionRef} className={`assist-page assist-page--orb ${reduced?'assist-page--reduced':''}`} aria-labelledby="assist-heading">
    <div className="assist-stage" ref={stageRef}>
      <header className="assist-copy">
        <p className="assist-kicker">What I Do</p>
        <h2 id="assist-heading"><span className="assist-title-line"><span>What can I</span></span><span className="assist-title-line"><span>help you with?</span></span></h2>
      </header>
      {reduced
        ? <div className="assist-orb-static">{SERVICES.map((service,index)=><Chapter key={service.title} service={service} index={index}/>)}</div>
        : <div className="assist-ball" ref={orbRef}>{SERVICES.map((service,index)=><Chapter key={service.title} service={service} index={index}/>)}</div>}
    </div>
  </section>;
}
