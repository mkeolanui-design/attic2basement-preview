{
/* scroll reveal */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rv = document.querySelectorAll('.band h2, .card, .steps li, .lot, .find, .salecard, .ys-phone, .cq');
if (!reduce && 'IntersectionObserver' in window) {
  rv.forEach(el => el.classList.add('rv'));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  rv.forEach(el => io.observe(el));
}

/* count-up stats */
document.querySelectorAll('[data-count]').forEach(el => {
  const end = +el.dataset.count, suf = el.dataset.suf || '';
  if (reduce) { el.textContent = end + suf; return; }
  let t0 = null;
  const step = t => { t0 ??= t; const p = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(end * (1 - (1 - p) ** 3)) + suf; if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
});

/* hero video loop on the logo section */
const hv = document.getElementById('heroVid');
if (hv) {
  if (reduce) hv.remove();
  else {
    hv.addEventListener('loadedmetadata', () => { try { hv.currentTime = 9.5; } catch (e) {} });
    hv.addEventListener('timeupdate', () => { if (hv.currentTime > 14.6) hv.currentTime = 9.5; });
    hv.play().catch(() => {});
  }
}

/* live sales board */
const board = document.getElementById('saleBoard');
if (board) {
  const sales = JSON.parse(document.getElementById('saleData').textContent);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  board.innerHTML = sales.map((s, i) => `<article class="salecard">
    <div class="sc-top"><span class="sc-city">${esc(s.city)}</span></div>
    <h3>${esc(s.title)}</h3>
    <ul class="sc-days">${s.days.map(d => `<li><b>${esc(d.label)}</b><span>${esc(d.hours)}</span></li>`).join('')}</ul>
    <p class="sc-status" id="st${i}"></p>
    <div class="clock" id="ck${i}" aria-live="off"></div>
    <p class="sc-note">${esc(s.note)}</p>
    <a class="btn ghost" href="${esc(s.url)}" rel="noopener">See photos</a>
  </article>`).join('');
  const pad = n => String(n).padStart(2, '0');
  const tick = () => {
    const now = Date.now();
    sales.forEach((s, i) => {
      const a = Date.parse(s.start), b = Date.parse(s.end), ck = document.getElementById('ck' + i), st = document.getElementById('st' + i);
      if (now < a) {
        let d = Math.floor((a - now) / 1000);
        const D = Math.floor(d / 86400); d %= 86400; const H = Math.floor(d / 3600); d %= 3600; const M = Math.floor(d / 60), S = d % 60;
        ck.innerHTML = `<span><b>${D}</b>days</span><span><b>${pad(H)}</b>hrs</span><span><b>${pad(M)}</b>min</span><span><b>${pad(S)}</b>sec</span>`;
        st.textContent = 'Doors open in'; st.className = 'sc-status soon';
      } else if (now < b) { ck.innerHTML = '<span class="live">Happening now</span>'; st.textContent = 'Doors are open'; st.className = 'sc-status open'; }
      else { ck.innerHTML = '<span class="done">Sale ended</span>'; st.textContent = 'This sale has ended'; st.className = 'sc-status'; }
    });
  };
  tick(); setInterval(tick, 1000);
}

/* seller planner */
const pl = document.getElementById('planner');
if (pl) {
  const out = document.getElementById('planOut');
  pl.addEventListener('change', () => {
    const f = new FormData(pl), g = k => f.get(k);
    if (!g('size') || !g('full') || !g('when')) { out.hidden = true; return; }
    const big = g('size') === 'large' || g('full') === 'packed';
    const light = g('full') === 'light';
    const rush = g('when') === 'asap';
    let rec, why, prep;
    if (light && g('size') === 'small') { rec = 'Clean-out with a sale of the best pieces'; why = 'With a lighter load, we can pull out and sell what has value, then clear the rest quickly.'; prep = '1–2 days'; }
    else if (big) { rec = 'Full-service estate sale, 3 days'; why = 'A full home needs room to shine. Three sale days, with the final day at 50% off most items, moves the most inventory.'; prep = '4–6 days of setup'; }
    else { rec = 'Full-service estate sale, 2–3 days'; why = 'You have enough for a strong sale. We sort, price, stage and advertise it, then clear what is left.'; prep = '3–4 days of setup'; }
    const extra = [];
    if (f.getAll('has').length) extra.push('Your ' + f.getAll('has').join(', ').toLowerCase() + ' go to the specialist on our team who knows them best.');
    if (g('away') === 'yes') extra.push('No need to fly in. We can handle it with a video walkthrough and a key handoff.');
    if (rush) extra.push('Tight timeline? Call now and we will look for the soonest open weekend.');
    out.innerHTML = `<p class="evkind">Our suggestion</p><h3>${rec}</h3><p>${why}</p><p><b>Typical prep:</b> ${prep}</p>${extra.map(x => `<p>${x}</p>`).join('')}<a class="btn go" href="#contact">Book my free walkthrough</a>`;
    out.hidden = false;
  });
}

/* checklist progress */
const cl = document.getElementById('checklist');
if (cl) {
  const bar = document.getElementById('clBar'), lab = document.getElementById('clLab');
  const upd = () => { const b = cl.querySelectorAll('input'), n = [...b].filter(x => x.checked).length; bar.style.width = (n / b.length * 100) + '%'; lab.textContent = `${n} of ${b.length} done`; };
  cl.addEventListener('change', upd); upd();
}

/* waitlist + all forms (test mode) */
for (const f of document.querySelectorAll('form:not(#planner)')) {
  f.addEventListener('submit', e => { e.preventDefault(); const o = f.querySelector('.ok'); if (o) o.classList.add('on'); });
}
}
{
/* generic countdowns */
const pad=n=>String(n).padStart(2,'0');
const cds=[...document.querySelectorAll('[data-countdown]')];
if(cds.length){const tick=()=>{const now=Date.now();cds.forEach(el=>{const a=Date.parse(el.dataset.countdown);let d=Math.floor((a-now)/1000);
if(d<=0){el.innerHTML='<span class="live">Bidding open</span>';return}
const D=Math.floor(d/86400);d%=86400;const H=Math.floor(d/3600);d%=3600;const M=Math.floor(d/60),S=d%60;
el.innerHTML=`<span><b>${D}</b>days</span><span><b>${pad(H)}</b>hrs</span><span><b>${pad(M)}</b>min</span><span><b>${pad(S)}</b>sec</span>`})};tick();setInterval(tick,1000)}

/* quiet sale-day weather (Open-Meteo, no key) */
const wx=document.getElementById('wx');
if(wx){
 const word=c=>c===0?'Clear':c<=3?'Partly cloudy':c<=48?'Foggy':c<=57?'Drizzle':c<=67?'Rain':c<=77?'Snow':c<=82?'Showers':'Storms';
 const ico=c=>{const sun='<circle cx="12" cy="12" r="5" fill="#ffd35c"/>',cloud='<path d="M7 18h10a4 4 0 0 0 0-8 5.5 5.5 0 0 0-10.6 1.5A3.3 3.3 0 0 0 7 18z" fill="#cfe0d4"/>',drops='<path d="M9 20l-1 2M13 20l-1 2M17 20l-1 2" stroke="#7fc8ff" stroke-width="2" stroke-linecap="round"/>';
  const g=c===0?sun:c<=3?'<g transform="translate(-3 -3)">'+sun+'</g>'+cloud:c<=48?cloud:cloud+(c>=51?drops:'');return `<svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">${g}</svg>`};
 fetch('https://api.open-meteo.com/v1/forecast?latitude=38.58&longitude=-121.49&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&temperature_unit=fahrenheit&timezone=America%2FLos_Angeles&forecast_days=7')
 .then(r=>r.json()).then(d=>{const D=d.daily;let idx=D.time.map((t,i)=>i).filter(i=>[5,6,0].includes(new Date(D.time[i]+'T12:00').getDay())).slice(0,3);if(idx.length<3)idx=[0,1,2];
  document.getElementById('wxDays').innerHTML=idx.map(i=>{const dt=new Date(D.time[i]+'T12:00');return `<div class="wxd"><span class="wxn">${dt.toLocaleDateString('en-US',{weekday:'short'})}</span>${ico(D.weather_code[i])}<b>${Math.round(D.temperature_2m_max[i])}°</b><small>${Math.round(D.temperature_2m_min[i])}° · ${word(D.weather_code[i])}</small></div>`}).join('');
  const wet=idx.some(i=>D.precipitation_probability_max[i]>=40),cold=idx.some(i=>D.temperature_2m_min[i]<42);
  document.getElementById('wxTip').textContent=wet?'Rain possible. Bring an umbrella for the line.':cold?'Chilly mornings. Dress warm for the 7 AM line.':'Great weather for treasure hunting.';
  wx.hidden=false}).catch(()=>{});
}
}
