const defaults = {
  "year": "2027",
  "from": "Ваши дядя и тётя",
  "heroes": [
    {
      "name": "Мустафа",
      "title": "Капитан открытий",
      "text": "Мустафа, держи волшебный компас! Пусть он ведёт тебя туда, где можно построить крепость, найти клад или придумать новую игру для вас с Гани. А если стрелка закрутится — значит, приключение уже рядом!"
    },
    {
      "name": "Гани",
      "title": "Повелитель смеха",
      "text": "Гани, для тебя мы поймали смешинку! Стоит тебе улыбнуться, как она прыгнет к Мустафе, потом к нам, а потом весь дом будет хохотать. Попробуем? Только чур, мы первые не смеёмся!"
    }
  ],
  "final": [
    "Наши любимые мальчишки, с Новым годом!",
    "Желаем вам целую гору весёлых затей, снежных крепостей до самых облаков и таких секретов, о которых знаете только вы двое.",
    "Растите здоровыми, помогайте друг другу и помните, что у вас всегда есть команда. Это мы! Очень вас любим и крепко обнимаем."
  ],
  "photos": [
    "team.webp",
    "balloons.webp",
    "portrait.webp",
    "boots.webp",
    "smile.webp",
    "snowman.webp",
    "red-coat.webp",
    "nutcracker.jpeg",
    "kiss.jpeg",
    "family.webp"
  ],
  "descriptions": [
    "Братья за столом",
    "Летний день с воздушными шарами",
    "Праздничный портрет",
    "Примерка больших ботинок",
    "Весёлая примерка",
    "В белом костюме с красной бабочкой",
    "В красной куртке у ёлки",
    "Рядом со Щелкунчиком",
    "Поцелуй у нарядной ёлки",
    "Вместе у ёлки"
  ]
};
const $ = q => document.querySelector(q);
const all = q => [...document.querySelectorAll(q)];
const pages = all('main section');
const smallMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const add = (host, tag, text='') => {
  const node = document.createElement(tag);
  node.textContent = text;
  host.append(node);
  return node;
};
function sprinkle(party=false){
  if(smallMotion) return;
  for(let i=0;i<(party?45:52);i++){
    const flake=add(party?document.body:$('.snow'),'i');
    const size=party?9:2+Math.random()*4;
    flake.style.cssText='width:'+size+'px;height:'+size+'px;left:'+Math.random()*99+'%;';
    if(party){
      flake.className='confetti';
      flake.style.background=['#ffd15b','#ff5151','#7de8d8','#fff5dc'][i%4];
      flake.style.animationDelay=Math.random()*.7+'s';
      setTimeout(()=>flake.remove(),2600);
    }else{
      flake.style.opacity=.2+Math.random()*.5;
      flake.style.animationDelay=-Math.random()*18+'s';
      flake.style.animationDuration=8+Math.random()*10+'s';
    }
  }
}
function gift(i){
 const body=i?'#1ec2b8':'#f54342',shade=i?'#088583':'#ad2034';
 return `<svg viewBox="0 0 200 185" aria-hidden="true">
 <ellipse cx="100" cy="166" rx="88" ry="12" fill="#001635" opacity=".55"/>
 <rect x="28" y="74" width="144" height="92" rx="9" fill="${body}"/>
 <path d="M28 80H172V94H28Z" fill="${shade}"/>
 <path d="M87 74H113V166H87Z" fill="#ffd05a"/>
 <path d="M54 104l4 10 10 4-10 4-4 10-4-10-10-4 10-4Zm88 19 4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" fill="#fff6cf"/>
 <g class="lid"><path d="M100 54C10 58 55 -33 100 54C145 -33 190 58 100 54Z" fill="none" stroke="#ffcf4b" stroke-width="14"/>
 <rect x="19" y="51" width="162" height="33" rx="7" fill="${body}"/>
 <rect x="85" y="51" width="30" height="33" fill="#ffe795"/>
 <circle cx="100" cy="47" r="14" fill="#ffb32e"/></g></svg>`;
}
function start(cfg){
 let step=0, picture=0, returnTo=3;
 const heroes=cfg.heroes, photos=cfg.photos;
 const progress=[null,new Set(),new Set(),new Set()];
 const dialog=$('#surprise');
 pages.forEach(()=>add($('#stops'),'i'));
 $('#team img').src=photos[0];
 $('#stars img').src=photos[1];
 cfg.final.forEach(t=>add($('#words'),'p',t));
 $('#signature').textContent=cfg.from;
 function showPic(i){
  picture=(i+photos.length)%photos.length;
  $('#frame').className='photo f'+picture;
  $('#frame img').src=photos[picture];
  $('#frame img').alt=cfg.descriptions?.[picture] || 'Семейный снимок';
  $('#position').textContent='Фото '+(picture+1)+' из '+photos.length;
 }
 $('#prev').onclick=()=>showPic(picture-1);
 $('#next').onclick=()=>showPic(picture+1);

 const frame=$('#frame');
 let origin=null;
 frame.ontouchstart=e=>{
  const t=e.touches[0];
  origin=e.touches.length===1?[t.clientX,t.clientY]:null;
 };
 frame.ontouchcancel=()=>origin=null;
 frame.ontouchend=e=>{
  if(!origin)return;
  const t=e.changedTouches[0],dx=t.clientX-origin[0],dy=t.clientY-origin[1];
  origin=null;
  if(Math.abs(dx)>38 && Math.abs(dx)>Math.abs(dy)*1.4)showPic(picture+(dx<0?1:-1));
 };
 document.onkeydown=e=>{
  if(step!==4||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='ArrowLeft')showPic(picture-1);
  if(e.key==='ArrowRight')showPic(picture+1);
 };
 function go(n){
  if(n<0||n>=pages.length)return;
  if(n===4)returnTo=step;
  step=n;
  pages.forEach((p,i)=>p.hidden=i!==n);
  all('#stops i').forEach((v,i)=>v.classList.toggle('on',i<=n));
  $('#count').textContent=(n+1)+' / 5';
  $('#back').hidden=n===0;
  $('#skip').hidden=n===4;
  if(n===4){showPic(0);sprinkle(true)}
  window.scrollTo(0,0);
  $('#page').focus({preventScroll:true});
 }
 function update(n){
  const count=progress[n].size;
  const hints=[[],['Два билета ждут печати','Остался ещё один билет!','Оба на месте! Ту-ту-у!'],['Горит 0 из 2 звёзд','Уже светится одна!','Обе фары горят! Полный вперёд!'],['Для каждого есть сюрприз','А теперь очередь второго брата!','Оба подарка открыты!']];
  pages[n].querySelector('.status').textContent=hints[n][count];
  pages[n].querySelector('[data-next]').disabled=count!==2;
 }
 function mark(n,i,btn){
  const first=!progress[n].has(i);
  progress[n].add(i);
  btn.classList.add('done');
  btn.setAttribute('aria-pressed','true');
  update(n);
  if(first && progress[n].size===2 && n!==3)sprinkle(true);
 }
 heroes.forEach((child,i)=>{
  const ticket=add($('#tickets'),'button',child.name);
  ticket.onclick=()=>mark(1,i,ticket);
  const box=add($('#boxes'),'button');
  box.className='box';
  box.innerHTML=gift(i);
  add(box,'span',child.name);
  box.onclick=()=>{
   mark(3,i,box);
   $('#prize').textContent=i?'😄':'🧭';
   $('#who').textContent=child.name;
   $('#surprise h2').textContent=child.title;
   $('#surprise p').textContent=child.text;
   dialog.showModal();
  };
 });
 all('.hit').forEach((b,i)=>b.onclick=()=>mark(2,i,b));
 all('[data-next]').forEach((b,i)=>b.onclick=()=>{if(step===i&&!b.disabled)go(i+1)});
 $('#back').onclick=()=>go(step===4?returnTo:step-1);
 $('#skip').onclick=()=>go(4);
 function reset(){
  all('.hit,#boxes button,#tickets button').forEach(b=>{
   b.classList.remove('done');b.setAttribute('aria-pressed','false');
  });
  for(let i=1;i<=3;i++){progress[i].clear();update(i)}
  go(0);
 }
 $('#again').onclick=reset;
 sprinkle();reset();
}
async function boot(){
 let cfg=defaults;
 if(location.protocol!=='file:'){
  try{
   const r=await fetch('./config.json',{cache:'no-store'});
   if(r.ok){const data=await r.json();if(data.heroes?.length===2&&Array.isArray(data.photos)&&data.photos.length>=3&&Array.isArray(data.final))cfg=data}
  }catch(e){console.warn(e)}
 }
 start(cfg);
}
boot();
