(() => {
  "use strict";
  const one = q => document.querySelector(q);
  const all = q => [...document.querySelectorAll(q)];
  const menu = one('.menu'), nav = one('#nav');
  function toggleMenu(open) {
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open ? 'Menü schließen':'Menü öffnen');
    nav.classList.toggle('open',open);
  }
  menu.addEventListener('click',()=>toggleMenu(!nav.classList.contains('open')));
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) toggleMenu(false);
  });
  document.addEventListener('keydown', e => {
    if(e.key==='Escape' && nav.classList.contains('open')) {
      toggleMenu(false);
      menu.focus();
    }
  });
  window.matchMedia('(max-width:920px)').addEventListener('change',()=>toggleMenu(false));
  const links = all('#nav a');
  function highlight() {
    const line = one('.top').offsetHeight + 70;
    const active = ['leistungen','preise','referenzen','betrieb','anfrage','kontakt'].filter(id=>document.getElementById(id).getBoundingClientRect().top<=line).pop();
    const id = (innerHeight+scrollY>=document.documentElement.scrollHeight-4) ? 'kontakt' : active;
    for(const link of links) {
      if(link.hash==='#'+id) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll',highlight,{passive:true});
  highlight();

  const photos = [
    {file:'deckenprofile.jpg',caption:'Deckenprofile unter Leitungen und Lüftungsrohr'},
    {file:'unterkonstruktion.jpg',caption:'Abgehängtes Profilraster vor der Beplankung'}
  ];
  let slide = 0;
  all('[data-change]').forEach(button=>button.addEventListener('click',()=>{
    slide = (slide+Number(button.dataset.change)+photos.length)%photos.length;
    one('.cover img').src='bilder/'+photos[slide].file;
    one('.serial b').textContent=String(slide+1).padStart(2,'0');
    one('.serial').classList.toggle('next',!!slide);
    one('.serial').setAttribute('aria-label',photos[slide].caption);
  }));

  // Each rectangle is one photograph on the company's original reference sheets.
  function sheet(file, size, row, captions) {
    const [x,y,step,w,h]=row;
    return captions.map((caption,i)=>({file,caption,rect:[...size,x+i*step,y,w,h]}));
  }
  const groups = [
    photos,
    [
      ...sheet('trockenbau.jpg',[2264,1660],[68,252,432,398,532],[
        'Offene Stelle in der Dachschräge','Eingesetzte Platte an der Wand','Armierung am Plattenstoß',
        'Verspachteln an der Dachschräge','Geschlossene Stelle in der Dachschräge'
      ]),
      ...sheet('trockenbau.jpg',[2264,1660],[68,1036,360,328,439],[
        'Blick in den Dachraum','OSB-Beplankung an der Wand','Metallprofile am Fenster',
        'Anschluss am Dachfenster','Wand im Treppenbereich','Treppenöffnung unter dem Dachfenster'
      ])
    ],
    [
      {file:'wand-spachteln.png',caption:'Spachtelmasse an der Wand auftragen'},
      {file:'tuersturz.png',caption:'Übergang am Türsturz glätten'},
      {file:'wand-fenster.png',caption:'Bearbeitete Wandfläche am Fenster'}
    ]
  ];
  const gallery = one('#gallery');
  let group=0, photo=0, opener=null, startPoint;
  function showPhoto(n) {
    const list=groups[group];
    photo=(n+list.length)%list.length;
    const item=list[photo];
    const rect=item.rect || (item.file.endsWith('.png') ? [398,501,0,0,398,501] : [1152,1536,0,0,1152,1536]);
    const frame=document.createElement('span');
    frame.className='crop';
    ['w','h','x','y','cw','ch'].forEach((key,i)=>frame.style.setProperty('--'+key,rect[i]));
    frame.style.width='min(100%, '+rect[4]+'px, calc(var(--ph) * '+rect[4]+' / '+rect[5]+'))';
    const img=new Image();
    img.alt=item.caption;
    img.src='bilder/'+item.file;
    frame.append(img);
    one('#picture').replaceChildren(frame);
    one('#g-count').textContent='Bild '+(photo+1)+' von '+list.length;
    one('#g-caption').textContent=item.caption;
    one('#sheet').href=img.src;
    one('#sheet').textContent=item.rect ? 'Ganzes Referenzblatt öffnen':'Einzelfoto öffnen';
  }
  all('.project').forEach(button=>button.addEventListener('click',()=>{
    group=Number(button.dataset.group);
    opener=button;
    one('#g-title').textContent=button.nextElementSibling.textContent;
    showPhoto(0);
    gallery.showModal();
  }));
  all('[data-step]').forEach(button=>button.addEventListener('click',()=>showPhoto(photo+Number(button.dataset.step))));
  one('.g-top button').onclick=()=>gallery.close();
  gallery.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight') showPhoto(photo+1);
    if(e.key==='ArrowLeft') showPhoto(photo-1);
  });
  gallery.addEventListener('close',()=>opener?.focus({preventScroll:true}));
  gallery.addEventListener('click',e=>{
    if(e.target!==gallery) return;
    const r=gallery.getBoundingClientRect();
    if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) gallery.close();
  });
  const canvas=one('#picture');
  canvas.addEventListener('touchstart',e=>{startPoint=e.touches.length===1 ? e.touches[0] : null;},{passive:true});
  canvas.addEventListener('touchend',e=>{
    if(!startPoint) return;
    const dx=e.changedTouches[0].clientX-startPoint.clientX;
    const dy=e.changedTouches[0].clientY-startPoint.clientY;
    if(Math.abs(dx)>50 && Math.abs(dx)>1.5*Math.abs(dy)) showPhoto(photo+(dx<0?1:-1));
    startPoint=null;
  },{passive:true});
})();
