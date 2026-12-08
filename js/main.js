{
const skills=['Java','JSP and Servlet','MySQL','Firebase','Firestore rules','JavaScript','HTML and CSS','Python','Git and GitHub','NetBeans','Arduino','Raspberry Pi','Kali Linux','LaTeX','CompTIA Data+'];
const sheet=document.getElementById('sheet');
sheet.innerHTML=skills.map(s=>'<span class="stk">'+s+'</span>').join('');

const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(window.gsap && !reduce){
  gsap.registerPlugin(ScrollTrigger,SplitText,Draggable);

  if(window.Lenis){
    const lenis=new Lenis({lerp:.1});
    lenis.on('scroll',ScrollTrigger.update);
    gsap.ticker.add(t=>lenis.raf(t*1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length>1&&document.querySelector(id)){e.preventDefault();lenis.scrollTo(id,{offset:-70})}}));
  }

  document.fonts.ready.then(()=>{
    const split=SplitText.create('#hi',{type:'chars'});
    gsap.from(split.chars,{y:60,rotate:()=>gsap.utils.random(-25,25),opacity:0,duration:.8,ease:'back.out(2)',stagger:.04});
  });
  gsap.from('.fade',{y:24,opacity:0,duration:.7,delay:.6,stagger:.15});
  gsap.from('.deco',{scale:0,duration:.6,delay:.4,ease:'back.out(3)',stagger:.08});
  gsap.to('.star',{scale:.75,repeat:-1,yoyo:true,duration:1.3,ease:'sine.inOut',stagger:.4});
  gsap.from('#pola',{y:-80,rotate:-20,opacity:0,duration:1,delay:.3,ease:'bounce.out'});
  gsap.to('#badge',{rotate:360,repeat:-1,duration:18,ease:'none',transformOrigin:'50% 50%'});
  gsap.to('#mascot',{y:-10,rotate:-4,repeat:-1,yoyo:true,duration:2,ease:'sine.inOut'});
  gsap.to('#pola',{y:-40,scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});

  const mq=document.getElementById('mq');
  gsap.to(mq,{xPercent:-50,repeat:-1,duration:30,ease:'none'});

  gsap.utils.toArray('.rv').forEach(el=>gsap.from(el,{y:40,opacity:0,duration:.8,scrollTrigger:{trigger:el,start:'top 85%'}}));
  gsap.from('#cards .card',{y:80,rotate:i=>[-6,4,-3][i%3],opacity:0,duration:.8,ease:'back.out(1.4)',stagger:.15,scrollTrigger:{trigger:'#cards',start:'top 80%'}});
  gsap.from('.stk',{scale:0,opacity:0,duration:.5,ease:'back.out(3)',stagger:.05,scrollTrigger:{trigger:'#sheet',start:'top 80%'}});

  Draggable.create('.stk',{bounds:'#sheet',inertia:false,onPress(){gsap.to(this.target,{scale:1.1,duration:.15});this.target.style.zIndex=10},onRelease(){gsap.to(this.target,{scale:1,duration:.3,ease:'back.out(3)'})}});
}
}
