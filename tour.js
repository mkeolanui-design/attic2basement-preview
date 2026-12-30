/* Guided tour for the design preview. She clicks Next at her own pace. The box shrinks when she scrolls to look around.
   To change what it says, edit the STEPS list: [page, what to point at, heading, words]. */
{
const STEPS = [
  ['index.html', '.hero', 'This is your homepage', 'Your logo, your phone number and what you do, all before anyone scrolls. The big words say who you are, and the button books a free walkthrough.'],
  ['index.html', '#services', 'Everything you do', 'Estate sales, pricing, clean-outs, downsizing and out-of-town families. Each one is spelled out so a family knows you handle it.'],
  ['index.html', '#companies', 'From estate sale to sold sign', 'This shows the whole path: sale, clean-out, repairs and staging. You decide which services stay, what they are called and what the package discount is.'],
  ['index.html', '#finds', 'Your best finds', 'Drop in photos of the great stuff that comes through your sales. Shoppers love it, and sellers see you know what things are worth.'],
  ['index.html', '#team', 'Your story, first draft', 'Your photo goes here, next to a first draft of your bio. Change anything that does not sound like you. People hire people.'],
  ['index.html', '#contact', 'How families reach you', 'They fill this out and it comes to you. It is not hooked up yet. We connect it when you say go.'],
  ['sales.html', '#upcoming', 'Your sales page', 'Upcoming sales with the days, the hours and a countdown to doors open. These are samples. Yours would go here every week.'],
  ['sales.html', '#past', 'Keep your past sales', 'Right now old sales disappear. Keep them here with photos. You have run over 300, and every one helps people find you on Google.'],
  ['about.html', '#values', 'What you stand for', 'Six promises your teams live by. Change the words until they sound like you.'],
  ['teams.html', '#team-a', 'Add your team here', 'Every team gets its own section. Put the team leader\'s picture in the big frame, with their name and a little about them.'],
  ['teams.html', '#team-a .members', 'And the whole crew', 'Each person gets a photo, a name and what they do. Teams A through E are all set up and waiting for your people.'],
  ['auctions.html', '#upcoming', 'Your auctions', 'A home for the special pieces, by invitation. The dates and lots here are samples.'],
  ['attic-fanatics.html', '#perks', 'The Attic Fanatics club', 'Your regulars sign up for early access and private sales. You end up with your own list of buyers to text before every sale.'],
  ['shop.html', '#gear', 'Your own swag', 'Shirts, hats and totes. Wear the shirt to a sale and get a discount. Prices and products are just examples.'],
  ['yard-sailor.html', '.ys-hero', 'Yard Sailor', 'Mike\'s app that maps estate and garage sales. You would be the featured estate sale company in it.'],
  ['social.html', '.hero', 'All your social in one place', 'Facebook, Instagram, TikTok and LinkedIn together, so one visit shows people everything you post.'],
  ['index.html', '#areas', 'Built so Google finds you', 'You outwork everybody in Sacramento, but in our September search for "estate sale company Sacramento" you did not show up. The page titles here use the words people actually type.'],
  ['index.html', '#sales', 'What goes on behind the scenes', 'The code tells Google and the AI search tools who you are, where you work and what you do. Each real sale can be marked as an event, with its date and city, so it can show up when people look for sales this weekend.'],
  ['estate-sales-roseville-ca.html', '.hero', 'A page for every city', 'Ten cities have their own page. Before launch, each one needs real sales and real photos from that town, because Google can punish copy-and-paste pages.'],
  ['index.html', '#faq', 'Answer what families ask', 'People search things like "what do I do with my parents\' house" and only find realtors. A few honest articles from you, plus a clean-out page, puts you in front of them first.'],
  ['index.html', '#reviews', 'The part only you can do', 'Nobody can promise number one. The best shot is the Google map: answer every review within two days, and post photos from every sale. That beats any trick.'],
  ['index.html', '.hero', 'That\'s your site, Corts', 'Everything on it can change: words, colors, pictures, all of it. Look around as long as you want, then call Mike and tell him what you think.']
];
const KEY = 'a2bTour', here = location.pathname.split('/').pop() || 'index.html';
const get = () => { try { return JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const put = o => { try { sessionStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} };
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const css = document.createElement('style');
css.textContent = `
.gt{position:fixed;z-index:9000;right:10px;bottom:max(10px,env(safe-area-inset-bottom));width:min(440px,calc(100vw - 20px));background:rgba(18,24,16,.74);-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);color:#fff;text-shadow:0 1px 3px #000c;border:1px solid #7bd36a99;border-radius:16px;box-shadow:0 10px 30px #0004;overflow:hidden;font:17px/1.5 "Source Sans 3",system-ui,sans-serif}
.gt h2,.gtw h2{font:600 24px/1.15 Oswald,sans-serif;margin:0 0 6px;color:inherit}
.gt p{margin:0}.gt .b{padding:16px 18px 14px}
.gt .bar{height:5px;background:#ffffff26}.gt .bar i{display:block;height:100%;width:0;background:#7bd36a}
.gt .r{display:flex;align-items:center;gap:8px;margin-top:14px}.gt .n{margin-right:auto;font-size:14px;color:#fff}
.gt button,.gtw button,.gtp{min-height:44px;padding:8px 15px;border-radius:999px;border:1px solid #ffffffa0;background:none;color:inherit;font:600 16px "Source Sans 3",system-ui,sans-serif;cursor:pointer}
.gt button.g,.gtw button.g{background:#7bd36a;border-color:#7bd36a;color:#0b1d07;text-shadow:none}
.gt button:focus-visible,.gtw button:focus-visible,.gtp:focus-visible{outline:3px solid #ffd35c;outline-offset:2px}
.gt .x{position:absolute;top:10px;right:8px;border:0;min-width:44px;padding:0;font-size:20px;color:#fff}.gt h2{padding-right:44px}
.gtw{position:fixed;inset:0;z-index:9001;display:grid;place-items:center;padding:16px;background:#0008}
.gtw>div{width:min(500px,100%);background:#0c100bd9;border:1px solid #7bd36a99;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);color:#fff;border-radius:18px;padding:28px 26px;text-align:center;font:18px/1.5 "Source Sans 3",system-ui,sans-serif}
.gtw img{width:min(300px,80%);height:auto;margin:0 auto 14px;display:block}.gtw h2{font-size:32px}.gtw p{margin:0 0 18px}
.gtw .r{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}.gtw button{border-color:#ffffffa0}.gtw small:empty{display:none}
.gtp{position:fixed;z-index:8999;right:14px;bottom:max(14px,env(safe-area-inset-bottom));background:#7bd36a;color:#0b1d07;border-color:#7bd36a;box-shadow:0 8px 24px #0005}
.gt.sm .b{padding:8px 10px 8px 16px;display:flex;align-items:center;gap:10px}.gt.sm p,.gt.sm .n,.gt.sm .k,.gt.sm .x{display:none}
.gt.sm h2{font-size:18px;margin:0;padding:0}.gt.sm .t{flex:1;min-width:0}.gt.sm .r{margin:0}
body.gtb{padding-bottom:250px}
.gth{outline:4px solid #7bd36a!important;outline-offset:-4px}
@media(max-width:480px){.gt{font-size:16px}.gt h2{font-size:21px}.gt .b{padding:14px 15px 12px}.gt .n{font-size:13px}.gt button{padding:8px 12px}}`;
document.head.append(css);

let card, lit, look = () => {};
const unlight = () => { if (lit) lit.classList.remove('gth'); lit = null; };
const pill = () => {
  if (document.querySelector('.gtp')) return;
  const p = document.createElement('button'); p.className = 'gtp'; p.type = 'button'; p.textContent = 'Take the tour';
  p.onclick = () => { p.remove(); go(0); }; document.body.append(p);
};
const end = () => { unlight(); document.body.classList.remove('gtb'); removeEventListener('wheel', look); removeEventListener('touchmove', look); put({ done: 1 }); if (card) card.remove(); card = null; pill(); };
const go = i => {
  if (i >= STEPS.length) return end();
  i = Math.max(0, i); put({ on: 1, i });
  if (STEPS[i][0] !== here) { location.href = STEPS[i][0]; return; }
  show(i);
};
const show = i => {
  unlight();
  const [, sel, head, words] = STEPS[i], el = document.querySelector(sel);
  if (el) {
    lit = el; el.classList.add('gth');
    const top = document.querySelector('header.top'), sticky = top && /sticky|fixed/.test(getComputedStyle(top).position);
    const y = el.getBoundingClientRect().top + scrollY - (sticky ? top.offsetHeight : 0);
    scrollTo({ top: sel === '.hero' ? 0 : Math.max(0, y), behavior: calm ? 'auto' : 'smooth' });
  }
  if (!card) {
    document.body.classList.add('gtb'); card = document.createElement('div'); card.className = 'gt'; card.setAttribute('role', 'region'); card.setAttribute('aria-label', 'Guided tour');
    card.innerHTML = '<div class="bar"><i></i></div><button class="x" type="button" aria-label="Close the tour">✕</button><div class="b"><div class="t" aria-live="polite"><h2></h2><p></p></div><div class="r"><span class="n"></span><button class="k" type="button">Back</button><button class="z" type="button"></button><button class="g" type="button"></button></div></div>';
    document.body.append(card);
  }
  const q = s => card.querySelector(s), last = i === STEPS.length - 1;
  q('h2').textContent = head; q('p').textContent = words; q('.n').textContent = (i + 1) + ' of ' + STEPS.length;
  q('.k').hidden = i === 0; q('.g').textContent = last ? 'Look around' : 'Next';
  q('.k').onclick = () => go(i - 1); q('.g').onclick = () => go(i + 1); q('.x').onclick = end;
  const z = q('.z'), size = v => { card.classList.toggle('sm', v); z.textContent = v ? 'Read' : 'Hide'; };
  z.hidden = false; size(false); z.onclick = () => size(!card.classList.contains('sm'));
  q('.bar i').style.width = (i + 1) / STEPS.length * 100 + '%';
  /* once she scrolls to look around, shrink the box to a slim strip */
  removeEventListener('wheel', look); removeEventListener('touchmove', look);
  look = e => { if (!card || card.contains(e.target)) return; size(true); };
  addEventListener('wheel', look, { passive: true }); addEventListener('touchmove', look, { passive: true });
};
const welcome = () => {
  const w = document.createElement('div'); w.className = 'gtw'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-label', 'Welcome');
  w.innerHTML = '<div><img src="emblem.png" alt="Attic to Basement Estate Liquidators"><h2>Hi, Corts!</h2><p>Mike built you a new website. This tour shows you every page and what goes where. Read each box, look around as long as you like, then hit Next.</p><div class="r"><button class="g" type="button">Start the tour</button><button class="o" type="button">I\'ll look around myself</button></div></div>';
  document.body.append(w);
  const start = () => { w.remove(); go(0); };
  w.querySelector('.g').onclick = start;
  w.querySelector('.o').onclick = () => { w.remove(); end(); };
  w.querySelector('.g').focus({ preventScroll: true });
};
/* wait for the intro video to finish, then begin */
const boot = () => {
  if (document.getElementById('splash')) return setTimeout(boot, 300);
  const st = get();
  if (st.on && STEPS[st.i] && STEPS[st.i][0] === here) setTimeout(() => show(st.i), 250);
  else if (st.on || st.done) { put({ done: 1 }); pill(); }
  else if (here === 'index.html') welcome();
  else pill();
};
boot();
}
