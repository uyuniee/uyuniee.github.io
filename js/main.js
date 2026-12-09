{
const skills=['Java','JSP and Servlet','MySQL','Firebase','Firestore rules','JavaScript','HTML and CSS','Python','Git and GitHub','NetBeans','Arduino','Raspberry Pi','Kali Linux','LaTeX','CompTIA Data+'];
const sheet=document.getElementById('sheet');
sheet.innerHTML=skills.map(s=>'<span class="stk">'+s+'</span>').join('');

const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const root=document.documentElement,curtain=document.getElementById('curtain');
let lenis=null,introPlay=()=>{};
const unlock=()=>{root.classList.remove('locked');if(lenis)lenis.start()};
if(curtain&&!root.classList.contains('seen')){
  root.classList.add('locked');scrollTo(0,0);
  document.getElementById('start').focus({preventScroll:true});
  document.getElementById('start').addEventListener('click',()=>{
    curtain.classList.add('open');
    try{sessionStorage.setItem('curtain','1')}catch(e){}
    setTimeout(()=>introPlay(),reduce?0:900);
    setTimeout(()=>{curtain.remove();unlock()},reduce?0:1750);
  });
}else if(curtain){curtain.remove()}
if(window.gsap && !reduce){
  gsap.registerPlugin(ScrollTrigger,SplitText,Draggable);

  if(window.Lenis){
    lenis=new Lenis({lerp:.1});
    if(root.classList.contains('locked'))lenis.stop();
    lenis.on('scroll',ScrollTrigger.update);
    gsap.ticker.add(t=>lenis.raf(t*1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(id.length>1&&document.querySelector(id)){e.preventDefault();lenis.scrollTo(id,{offset:-70})}}));
  }

  const heroTl=gsap.timeline({paused:true});
  heroTl.from('.hero .deco',{scale:0,duration:.6,ease:'back.out(3)',stagger:.06},0)
    .from('#me',{yPercent:45,opacity:0,rotate:-10,duration:1.2,ease:'back.out(1.5)'},.2)
    .from('.hero .fade',{y:24,opacity:0,duration:.7,stagger:.12},.4)
    .from('.tour',{scale:0,rotate:-20,duration:.6,ease:'back.out(3)'},1)
    .from('#arw',{strokeDashoffset:200,duration:1},1.2);
  const showTl=gsap.timeline({paused:true});
  showTl.from('.show .sign',{y:-30,opacity:0,duration:.5,ease:'back.out(2)'},0)
    .from('.show .this',{scale:0,rotate:-30,duration:.6,ease:'back.out(2.5)'},.2)
    .from('.show .sub',{y:20,opacity:0,duration:.6},.9)
    .from('.show .sk',{scale:0,rotate:()=>gsap.utils.random(-90,90),duration:.6,ease:'back.out(2.5)',stagger:.05},.5)
    .from('.show .cue',{opacity:0,y:10,duration:.5},1.3);
  document.fonts.ready.then(()=>{
    const s1=SplitText.create('#hi',{type:'chars'});
    heroTl.from(s1.chars,{y:60,rotate:()=>gsap.utils.random(-25,25),opacity:0,duration:.8,ease:'back.out(2)',stagger:.04},0);
    const s2=SplitText.create('#pf',{type:'chars'});
    showTl.from(s2.chars,{y:-120,rotate:()=>gsap.utils.random(-40,40),opacity:0,duration:.9,ease:'bounce.out',stagger:.05},.3);
  });
  introPlay=()=>showTl.play();
  if(!curtain||!document.body.contains(curtain))showTl.play();
  ScrollTrigger.create({trigger:'.hero',start:'top 75%',once:true,onEnter:()=>heroTl.play()});
  gsap.to('.star',{scale:.75,repeat:-1,yoyo:true,duration:1.3,ease:'sine.inOut',stagger:.4});
  gsap.to('#me',{rotate:-2,repeat:-1,yoyo:true,duration:2.8,ease:'sine.inOut',delay:1.7});
  const me=document.getElementById('me');
  me.addEventListener('mouseenter',()=>gsap.fromTo(me,{y:0},{y:-18,duration:.25,yoyo:true,repeat:1,ease:'power2.out'}));
  showTl.eventCallback('onComplete',()=>gsap.to('.show .sk',{y:'+=10',rotate:'+=6',repeat:-1,yoyo:true,duration:2.4,ease:'sine.inOut',stagger:{each:.2,from:'random'}}));
  gsap.to('.show .bill',{yPercent:30,opacity:.2,scrollTrigger:{trigger:'.show',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('#badge',{rotate:360,repeat:-1,duration:18,ease:'none',transformOrigin:'50% 50%'});
  gsap.to('#mascot',{y:-10,rotate:-4,repeat:-1,yoyo:true,duration:2,ease:'sine.inOut'});
  const st={trigger:'.hero',start:'top top',end:'bottom top',scrub:true};
  gsap.to('#me',{y:-60,scrollTrigger:st});
  gsap.to('#l1',{x:-80,scrollTrigger:st});
  gsap.to('#l2',{x:80,scrollTrigger:st});

  const mq=document.getElementById('mq');
  gsap.to(mq,{xPercent:-50,repeat:-1,duration:30,ease:'none'});

  gsap.utils.toArray('.rv').forEach(el=>gsap.from(el,{y:40,opacity:0,duration:.8,scrollTrigger:{trigger:el,start:'top 85%'}}));
  gsap.from('#cards .card',{y:80,rotate:i=>[-6,4,-3][i%3],opacity:0,duration:.8,ease:'back.out(1.4)',stagger:.15,scrollTrigger:{trigger:'#cards',start:'top 80%'}});
  gsap.from('.stk',{scale:0,opacity:0,duration:.5,ease:'back.out(3)',stagger:.05,scrollTrigger:{trigger:'#sheet',start:'top 80%'}});


  const burst=document.getElementById('burst'),panel=document.querySelector('.panel');
  const W='stroke="#FFFBF2" stroke-width="2.5" stroke-linejoin="round"';
  const kit=[
    '<svg width="54" height="54" viewBox="0 0 24 24"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" fill="#E3B23C" '+W+'/></svg>',
    '<svg width="50" height="46" viewBox="0 0 24 22"><path d="M12 21S2 14.5 2 7.8A5 5 0 0 1 12 5a5 5 0 0 1 10 2.8C22 14.5 12 21 12 21z" fill="#E89AAE" '+W+'/></svg>',
    '<svg width="56" height="56" viewBox="0 0 40 40"><g '+W+'><circle cx="20" cy="9" r="7" fill="#F2A7BC"/><circle cx="31" cy="17" r="7" fill="#F2A7BC"/><circle cx="27" cy="30" r="7" fill="#F2A7BC"/><circle cx="13" cy="30" r="7" fill="#F2A7BC"/><circle cx="9" cy="17" r="7" fill="#F2A7BC"/><circle cx="20" cy="20" r="6" fill="#E3B23C"/></g></svg>',
    '<svg width="48" height="48" viewBox="0 0 24 24"><path d="M12 1c1 6 5 10 11 11-6 1-10 5-11 11-1-6-5-10-11-11 6-1 10-5 11-11z" fill="#FFFBF2"/></svg>',
    '<svg width="50" height="56" viewBox="0 0 34 38"><g '+W+'><path d="M3 7v24c0 3.3 6.3 6 14 6s14-2.7 14-6V7" fill="#8FA98B"/><ellipse cx="17" cy="7" rx="14" ry="5.5" fill="#A9C2A4"/></g><circle cx="12" cy="24" r="2" fill="#3B2A22"/><circle cx="22" cy="24" r="2" fill="#3B2A22"/></svg>',
    '<svg width="44" height="52" viewBox="0 0 22 26"><path d="M2 2l18 11-8 1.5 4.5 8.5-3.5 1.8-4.5-8.6L2 22z" fill="#3B2A22" '+W+'/></svg>',
    '<span class="pill" style="background:#E3B23C">&lt;/&gt;</span>',
    '<span class="pill" style="background:#F2A7BC">hire me!</span>',
    '<span class="pill" style="background:#A9C2A4">SELECT *</span>',
    '<span class="pill" style="background:#FFFBF2">{ ui }</span>',
    '<span class="pill" style="background:#E89AAE">hello world</span>'
  ];
  const R=gsap.utils.random;
  const spawn=n=>{
    if(!burst||burst.childElementCount>28)return;
    const me=document.getElementById('me').getBoundingClientRect(),b=burst.getBoundingClientRect();
    const ox=me.left+me.width/2-b.left,oy=me.top+me.height*.35-b.top;
    for(let i=0;i<n;i++){
      const el=document.createElement('div');el.className='bs';
      el.innerHTML=kit[Math.floor(Math.random()*kit.length)];
      burst.appendChild(el);
      const a=R(0,Math.PI*2),d=R(Math.min(170,b.width*.3),Math.min(380,b.width*.45));
      gsap.fromTo(el,{x:ox,y:oy,xPercent:-50,yPercent:-50,scale:0,rotate:0},
        {x:ox+Math.cos(a)*d,y:oy+Math.sin(a)*d*.8,scale:R(.8,1.15),rotate:R(-35,35),duration:R(.7,1.1),ease:'back.out(1.7)'});
      gsap.to(el,{opacity:0,scale:.4,delay:R(1.4,2),duration:.45,ease:'power2.in',onComplete:()=>el.remove()});
    }
  };
  let last=0;
  panel.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')spawn(10)});
  panel.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const t=performance.now();if(t-last>220){last=t;spawn(1)}});
  document.getElementById('me').addEventListener('click',()=>spawn(innerWidth<600?7:12));
  Draggable.create('.stk',{bounds:'#sheet',inertia:false,onPress(){gsap.to(this.target,{scale:1.1,duration:.15});this.target.style.zIndex=10},onRelease(){gsap.to(this.target,{scale:1,duration:.3,ease:'back.out(3)'})}});
}
}
