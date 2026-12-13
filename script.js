{
const EMAIL='djspare01@gmail.com';
const page=document.body.dataset.page||'home';
const SOCIALS=[
 ['Instagram','https://www.instagram.com/djspare01'],
 ['TikTok','https://www.tiktok.com/@djspare01'],
 ['YouTube','https://www.youtube.com/@djspare416'],
 ['Spotify','https://open.spotify.com/artist/2Pr8lBPforDfEUSQFMMPYg'],
 ['SoundCloud','https://soundcloud.com/user-871210296'],
 ['Linktree','https://linktr.ee/djspare01']
];

// nav
const nav=document.getElementById('nav');
if(nav){
 nav.innerHTML=`<div class="wrap">
  <a class="logo" href="index.html"><img src="logo.jpg" alt="DJ Spare logo">DJ SPARE</a>
  <div class="links" id="links">
   <a href="index.html" class="${page==='home'?'on':''}">Home</a>
   <a href="music.html" class="${page==='music'?'on':''}">Music</a>
   <a href="story.html" class="${page==='story'?'on':''}">Story &amp; Sets</a>
   <a href="index.html#book">Bookings</a>
  </div>
  <a class="btn navbtn" href="index.html#book" style="padding:10px 20px">Book Now</a>
  <button class="menu" id="menu" aria-label="Open menu" aria-expanded="false">☰</button>
 </div>`;
 const m=document.getElementById('menu'),l=document.getElementById('links');
 m.addEventListener('click',()=>{const o=l.classList.toggle('open');m.setAttribute('aria-expanded',o);m.textContent=o?'✕':'☰'});
 l.addEventListener('click',e=>{if(e.target.tagName==='A'){l.classList.remove('open');m.textContent='☰'}});
}

// footer
const ft=document.getElementById('footer');
if(ft){
 ft.innerHTML=`<a class="logo" href="index.html"><img src="logo.jpg" alt="DJ Spare logo">DJ SPARE</a>
 <div class="soc">${SOCIALS.map(s=>`<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`).join('')}</div>
 <a class="fmail" href="mailto:${EMAIL}">${EMAIL}</a>
 <small class="mute">© ${new Date().getFullYear()} DJ Spare. All rights reserved.</small>`;
}

// PREVIEW = page shown inside another page (like Claude's preview), where outside players and pictures are blocked
const PREVIEW=(()=>{try{return window.self!==window.top}catch(e){return true}})();
if(PREVIEW)document.body.classList.add('pv');

// if a cover picture fails to load, remove it so the green DJ Spare card shows
document.addEventListener('error',e=>{const t=e.target;if(t.tagName==='IMG'&&t.closest('.thumb'))t.remove()},true);

// video players: always show the cover picture; inside a preview, tapping opens YouTube instead of playing here
window.renderVids=(el,list)=>{
 const bg=id=>`background-image:url(https://i.ytimg.com/vi/${id}/hqdefault.jpg),linear-gradient(150deg,#0f7a3a,#020402)`;
 if(PREVIEW){
  el.innerHTML=list.map(x=>`<a class="yt ${x[2]||''}" href="https://www.youtube.com/watch?v=${x[0]}" target="_blank" rel="noopener" style="${bg(x[0])}"><span></span><b>${x[1]}</b></a>`).join('');
  return;
 }
 el.innerHTML=list.map(x=>`<div class="yt ${x[2]||''}" data-id="${x[0]}" style="${bg(x[0])}" role="button" tabindex="0" aria-label="Play ${x[1]}"><span></span><b>${x[1]}</b></div>`).join('');
 const play=v=>{if(!v.querySelector('iframe'))v.insertAdjacentHTML('beforeend',`<iframe src="https://www.youtube.com/embed/${v.dataset.id}?autoplay=1" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="YouTube video"></iframe>`)};
 el.addEventListener('click',e=>{const v=e.target.closest('.yt');if(v)play(v)});
 el.addEventListener('keydown',e=>{const v=e.target.closest('.yt');if(v&&(e.key==='Enter'||e.key===' ')){e.preventDefault();play(v)}});
};

// release cards: always show the cover picture; if it can't load, the green DJ Spare card shows
window.renderCards=(el,list)=>{
 el.innerHTML=list.map(r=>`<a class="card" href="${r.url}" target="_blank" rel="noopener">
  <div class="thumb">${r.yt?`<img src="https://i.ytimg.com/vi/${r.yt}/hqdefault.jpg" alt="${r.t} cover" loading="lazy">`:''}</div>
  <div class="in"><h3>${r.t}</h3><small>${r.s}</small></div></a>`).join('');
};

// Spotify players: in preview, swap the blocked player for a green "play on Spotify" card
if(PREVIEW){
 document.querySelectorAll('iframe[src*="open.spotify.com"]').forEach(f=>{
  const id=f.src.split('/embed/')[1].split('?')[0];
  const a=document.createElement('a');
  a.className='spcard';a.href='https://open.spotify.com/'+id;a.target='_blank';a.rel='noopener';
  const cov={'track/1rSK5ZYYBano8GsZ3RNy93':'https://i.ytimg.com/vi/AAFHwcHdZh4/hqdefault.jpg','track/0pU7vmr8po1hA0juuvrAM3':'https://i.ytimg.com/vi/d5C8mWCpZ7U/hqdefault.jpg'}[id]||'logo.jpg';
  a.innerHTML=`<i style="background-image:url(${cov})"></i><span></span><b>${(f.title||'DJ Spare on Spotify').replace(' on Spotify','')}</b><small>Play on Spotify</small>`;
  if(f.style.marginTop)a.style.marginTop=f.style.marginTop;
  f.replaceWith(a);
 });
}
}
