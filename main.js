/* Ashram Home Healthcare — shared behavior */
(function () {
  const C = window.ASHRAM || {};
  document.documentElement.classList.add('js-ready');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const ic = id => '<svg><use href="icons.svg#' + id + '"/></svg>';
  const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

  /* ---- Contact details from config ---- */
  const tel = p => 'tel:+1' + String(p).replace(/\D/g, '').replace(/^1/, '');
  $$('[data-phone]').forEach(el => { if (C.phone){ el.textContent = C.phone; if (el.tagName === 'A') el.href = tel(C.phone); } });
  $$('a[data-phone-link]').forEach(a => { if (C.phone) a.href = tel(C.phone); });
  $$('[data-fax]').forEach(el => { if (C.fax) el.textContent = C.fax; });
  $$('[data-email]').forEach(el => { el.textContent = C.email; if (el.tagName === 'A') el.href = 'mailto:' + C.email; });
  $$('#yr').forEach(el => el.textContent = new Date().getFullYear());

  /* ---- Header ---- */
  const header = $('#header'), callBar = $('#callBar');
  let lastY = 0;
  function onScroll(){
    const y = scrollY;
    header.classList.toggle('is-solid', y > 30);
    if (y > 420 && y > lastY + 4) header.classList.add('is-hidden');
    else if (y < lastY - 4 || y < 420) header.classList.remove('is-hidden');
    if (callBar) callBar.classList.toggle('show', y > 420);
    lastY = y;
  }
  addEventListener('scroll', onScroll, {passive:true}); onScroll();

  const menu = $('#mobileNav'), menuBtn = $('#menuBtn');
  function setMenu(o){ menu.classList.toggle('open', o); menuBtn.setAttribute('aria-expanded', o); document.body.classList.toggle('locked', o || $('#flow').classList.contains('open')); }
  menuBtn.onclick = () => setMenu(true);
  $('#menuClose').onclick = () => setMenu(false);
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---- Reveal ---- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.12, rootMargin:'0px 0px -30px 0px'});
  $$('.reveal').forEach(el => io.observe(el));

  /* ---- Service circle: chips orbit slowly; pause on hover/focus or off screen ---- */
  const orbit = $('#orbit');
  if (orbit){
    const chips = [...orbit.querySelectorAll('.float-chip')];
    let ang = -90, r = 0, paused = false, visible = true, last = performance.now();
    const place = () => chips.forEach((c, i) => {
      const a = (ang + i * 360 / chips.length) * Math.PI / 180;
      c.style.transform = 'translate(-50%,-50%) translate(' + (r * Math.cos(a)).toFixed(2) + 'px,' + (r * Math.sin(a)).toFixed(2) + 'px)';
    });
    new ResizeObserver(() => { r = orbit.clientWidth * .47; place(); }).observe(orbit);
    new IntersectionObserver(es => { visible = es[es.length - 1].isIntersecting; }).observe(orbit);
    ['mouseenter','focusin'].forEach(e => orbit.addEventListener(e, () => paused = true));
    ['mouseleave','focusout'].forEach(e => orbit.addEventListener(e, () => paused = false));
    if (!reduce) (function tick(t){
      const dt = Math.min(t - last, 100); last = t;
      if (!paused && visible){ ang += dt * 360 / 70000; place(); }
      requestAnimationFrame(tick);
    })(last);
  }

  /* ---- Map ---- */
  const COUNTIES = [
    {k:'escambia', n:'Escambia', d:'M40 60 L170 60 L170 262 L156 298 L120 322 L66 334 L52 300 L64 240 L48 160 Z', lx:108, ly:170},
    {k:'santarosa', n:'Santa Rosa', d:'M170 60 L300 60 L300 330 L246 334 L200 324 L156 298 L170 262 Z', lx:235, ly:170},
    {k:'okaloosa', n:'Okaloosa', d:'M300 60 L440 60 L440 326 L372 336 L300 330 Z', lx:370, ly:220},
    {k:'walton', n:'Walton', d:'M440 60 L590 60 L590 150 L566 158 L566 326 L500 332 L440 326 Z', lx:503, ly:220}
  ];
  const CITIES = [['Pensacola',150,292,1],['Milton',228,236],['Gulf Breeze',196,318,0,'end'],['Navarre',262,322],['Crestview',366,128],['Fort Walton Beach',318,312],['Destin',398,326],['DeFuniak Springs',515,118],['Santa Rosa Beach',508,318]];
  function mapSVG(){
    let s = '<svg viewBox="0 0 800 420" role="img" aria-label="Map of Northwest Florida showing the Ashram office in Pensacola">';
    s += '<rect width="800" height="60" fill="#EDE4D7"/><line x1="0" y1="60" x2="800" y2="60" stroke="#17426E" stroke-opacity=".35" stroke-width="2" stroke-dasharray="6 6"/><text x="400" y="40" text-anchor="middle" font-family="Plus Jakarta Sans,sans-serif" font-size="13" font-weight="700" letter-spacing="3" fill="#17426E" opacity=".5">FLORIDA\u2013ALABAMA STATE LINE</text>';
    s += '<path d="M0 340 C60 336 100 344 160 336 C230 330 300 342 380 340 C460 338 520 334 600 332 C680 330 740 316 800 300 L800 420 L0 420 Z" fill="#CFE6EC"/>';
    s += '<path d="M590 60 L760 60 L760 150 L590 150 Z M566 158 L590 150 L760 150 L800 290 L720 326 L566 326 Z" fill="#BFE3DF" stroke="#fff" stroke-width="3"/>';
    COUNTIES.forEach(c => { s += '<path class="county" data-k="' + c.k + '" d="' + c.d + '"><title>' + c.n + ' County</title></path>'; });
    s += '<ellipse cx="182" cy="314" rx="34" ry="11" fill="#CFE6EC" transform="rotate(-12 182 314)"/><ellipse cx="452" cy="312" rx="66" ry="10" fill="#CFE6EC"/>';
    s += '<path d="M60 352 C200 347 400 350 570 342" fill="none" stroke="#F3E6D2" stroke-width="4" stroke-linecap="round"/>';
    COUNTIES.forEach(c => { s += '<text class="county-label" data-k="' + c.k + '" x="' + c.lx + '" y="' + c.ly + '" text-anchor="middle">' + c.n.toUpperCase() + '</text>'; });
    CITIES.forEach(c => {
      s += '<circle class="city-dot' + (c[3] ? ' hq' : '') + '" cx="' + c[1] + '" cy="' + c[2] + '" r="' + (c[3] ? 7 : 4.5) + '"/>';
      s += c[4] === 'end' ? '<text class="city-label" text-anchor="end" x="' + (c[1] - 8) + '" y="' + (c[2] + 16) + '">' + c[0] + '</text>'
                          : '<text class="city-label" x="' + (c[1] + 9) + '" y="' + (c[2] - 7) + '">' + c[0] + '</text>';
    });
    s += '<text x="40" y="398" font-family="Newsreader,serif" font-style="italic" font-size="20" fill="#17426E" opacity=".5">Gulf of Mexico</text></svg>';
    s += '<div class="map-legend"><span><i style="background:#E8742A"></i>Pensacola office</span></div>';
    return s;
  }
  $$('[data-map]').forEach(el => { el.innerHTML = mapSVG(); });

  /* ---- Form sending ---- */
  async function send(kind, data, file){
    if (!C.formEndpoint) { console.info('[Ashram] formEndpoint not set in config.js. Submission not sent:', kind, data, file ? file.name : ''); return false; }
    try {
      const payload = Object.assign({_form:kind, _page:location.pathname}, data);
      let opts;
      if (file){
        const fd = new FormData();
        Object.keys(payload).forEach(k => fd.append(k, payload[k] == null ? '' : payload[k]));
        fd.append('resume', file, file.name);
        opts = {method:'POST', headers:{'Accept':'application/json'}, body:fd};
      } else {
        opts = {method:'POST', headers:{'Content-Type':'application/json','Accept':'application/json'}, body:JSON.stringify(payload)};
      }
      const res = await fetch(C.formEndpoint, opts);
      return res.ok;
    } catch (e) { return false; }
  }
  const SEND_ERROR = (C.formEndpoint ? 'We couldn’t send that just now. Please try again, or email us at ' : 'Our online form isn’t ready yet, so nothing was sent. Please email us at ') +
    '<a href="mailto:' + C.email + '">' + C.email + '</a>.';
  const validEmail = v => /^\S+@\S+\.\S+$/.test(v);

  const cf = $('#contactForm');
  if (cf) cf.addEventListener('submit', async e => {
    e.preventDefault();
    if (cf.querySelector('.hp input').value) return;
    const n = cf.querySelector('#c-name'), m = cf.querySelector('#c-email');
    let ok = true;
    [n, m].forEach(x => { const bad = !x.value.trim() || (x.type === 'email' && !validEmail(x.value)); x.classList.toggle('bad', bad); if (bad) ok = false; });
    if (!ok) return;
    const data = {}; cf.querySelectorAll('[name]').forEach(f => { if (f.name !== 'website') data[f.name] = f.value; });
    const btn = cf.querySelector('button[type=submit]'); btn.disabled = true;
    const ok2 = await send('contact', data);
    btn.disabled = false;
    if (ok2) cf.classList.add('sent');
    else { const er = cf.querySelector('.form-error'); er.innerHTML = SEND_ERROR; er.classList.add('show'); }
  });

  /* ================= GUIDED FLOW ================= */
  const OPTS = {
    audience:[['updates','Tell me when you open','i-mail','We’ll email you once we’re licensed'],['career','I’m looking for a job','i-briefcase','Nurses, aides, and office roles'],['partner','Business or community inquiry','i-building','Vendors, partners, community groups']],
    jobRole:[['RN','Registered Nurse (RN)','i-steth'],['LPN','Licensed Practical Nurse (LPN)','i-hospital'],['HHA / CNA','Home Health Aide (HHA) or Certified Nursing Assistant (CNA)','i-hand'],['Office','Office or administration','i-briefcase'],['Other','Other role','i-user']],
    topic:[['Business inquiry','Vendor or business inquiry','i-building'],['Community','Community partnership','i-network'],['Other','Something else','i-chat']]
  };
  const PATHS = {
    updates:{label:'Get opening updates', steps:[
      {type:'form', fields:['name','email','phone','source','comments'], q:'Where can we reach you?', sub:'We’ll write to you once we’re licensed and open.', btn:'Send'}],
      done:['We’ll use your details to send you opening news.','We’ll contact you once our state license is approved.']},
    career:{label:'Apply to join our team', steps:[
      {id:'role', type:'single', opts:'jobRole', q:'What role are you interested in?', sub:'We’re building our founding team.'},
      {type:'form', fields:['name','phone','email','note','resume','comments'], q:'How can we reach you?', sub:'A résumé is helpful but optional.', btn:'Apply'}],
      done:['We’ll review your information.','We’ll reach out to set up a conversation.','We’ll keep you posted as we hire.']},
    partner:{label:'Contact us', steps:[
      {id:'topic', type:'single', opts:'topic', q:'What would you like to discuss?', sub:'We’ll route you to the right person.'},
      {type:'form', fields:['name','org','email','message'], q:'Tell us a bit more', sub:'Our Director of Operations will review your message.', btn:'Send'}],
      done:['We’ll review your message.','We’ll respond by email.']}
  };
  const FIELDS = {
    name:{label:'Full name', type:'text', ac:'name', req:true},
    org:{label:'Organization', type:'text', ac:'organization', req:false},
    email:{label:'Email', type:'email', ac:'email', req:false},
    phone:{label:'Phone', type:'tel', ac:'tel', req:false},
    note:{label:'License or certification', type:'text', ac:'off', req:false},
    message:{label:'Message or comments', type:'textarea', req:false},
    comments:{label:'Comments', type:'textarea', req:false},
    source:{label:'How did you hear about us?', type:'select', req:false, opts:['Friend or family','Google search','Social media','Community event','Other']},
    resume:{label:'Résumé', type:'file', req:false}
  };
  const flow = $('#flow'), body = $('#flowBody'), prog = $('#flowProgress'), back = $('#flowBack'), next = $('#flowNext'), foot = $('#flowFoot');
  const fresh = () => ({path:null, i:0, data:{}, direct:false, file:null});
  let st = fresh(), lastFocus = null, sending = false;
  const AUD = {id:'audience', type:'single', opts:'audience', q:'How can we help?', sub:'Choose what fits you best.', stack:true};
  const steps = () => [AUD].concat(st.path ? PATHS[st.path].steps : []).concat(st.path ? [{type:'done'}] : []);
  const valid = s => s.type === 'single' ? !!st.data[s.id] : s.type === 'multi' ? (st.data[s.id] || []).length > 0 : true;

  function render(){
    const all = steps(), s = all[st.i], off = st.direct ? 1 : 0, total = (st.path ? all.length - 1 : 3) - off, pos = st.i - off;
    prog.innerHTML = Array.from({length: total}, (_, j) => '<span class="' + (j <= pos ? 'done' : '') + '"></span>').join('');
    let h = '<div class="fstep">';
    if (s.type !== 'done') h += '<span class="q-label">Step ' + (pos + 1) + ' of ' + total + '</span>';
    if (s.type === 'single' || s.type === 'multi'){
      const sel = st.data[s.id];
      h += '<h2>' + s.q + '</h2><p class="q-sub">' + s.sub + '</p><div class="choices' + (s.stack ? ' stack' : '') + '">';
      OPTS[s.opts].forEach(o => {
        const on = s.type === 'multi' ? (sel || []).includes(o[0]) : sel === o[0];
        h += '<button class="choice" data-v="' + esc(o[0]) + '" aria-pressed="' + on + '"><span class="ci">' + ic(o[2]) + '</span><span>' + o[1] + (o[3] ? '<small>' + o[3] + '</small>' : '') + '</span></button>';
      });
      h += '</div>';
    } else if (s.type === 'form'){
      h += '<h2>' + s.q + '</h2><p class="q-sub">' + s.sub + '</p>';
      s.fields.forEach(k => {
        const f = FIELDS[k], v = st.data['f_' + k] || '';
        h += '<div class="field' + (f.type === 'file' ? ' file-field' : '') + '"><label for="ff-' + k + '">' + f.label + (f.req || k === 'phone' || k === 'email' ? '' : ' <small>(optional)</small>') + '</label>' +
          (f.type === 'textarea' ? '<textarea id="ff-' + k + '" data-f="' + k + '">' + esc(v) + '</textarea>'
          : f.type === 'select' ? '<select id="ff-' + k + '" data-f="' + k + '"><option value="">Choose one</option>' + f.opts.map(o => '<option' + (o === v ? ' selected' : '') + '>' + esc(o) + '</option>').join('') + '</select>'
          : f.type === 'file' ? (C.resumeUploads === false
              ? '<p class="file-hint" style="margin:0">Email your résumé to <a href="mailto:' + C.email + '">' + C.email + '</a>.</p>'
              : '<input id="ff-' + k + '" data-f="' + k + '" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"><span class="file-hint">' + (st.file ? 'Attached: ' + esc(st.file.name) + '. ' : '') + 'PDF or Word, up to 10 MB.</span>')
          : '<input id="ff-' + k + '" data-f="' + k + '" type="' + f.type + '" autocomplete="' + f.ac + '" value="' + esc(v) + '">') + '</div>';
      });
      h += '<div class="hp" aria-hidden="true"><label for="ff-hp">Website</label><input id="ff-hp" tabindex="-1" autocomplete="off"></div>';
      h += '<div class="form-error" id="ffErr" role="alert">' + SEND_ERROR + '</div>';
      h += '<p class="privacy-note" id="ffHint">' + ic('i-info') + '<span>A phone number or email is fine, whichever you prefer.</span></p>';
      h += '<p class="privacy-note">' + ic('i-lock') + '<span>Please don’t include medical details here. We aren’t accepting patients or referrals yet.</span></p>';
    } else {
      const first = (st.data.f_name || '').split(' ')[0];
      const list = arr => '<ol class="next-list">' + arr.map((d, j) => '<li><i>' + (j + 1) + '</i><span>' + d + '</span></li>').join('') + '</ol>';
      h += '<div class="done-wrap"><div class="done-check">' + ic('i-check') + '</div><h2>Thank you' + (first ? ', ' + esc(first) : '') + '</h2>' +
        '<p class="q-sub" style="margin:6px auto 0">Here’s what happens next:</p>' +
        list(PATHS[st.path].done) +
        '<p class="q-sub" style="margin-top:22px;font-size:15px">Questions? Email <a href="mailto:' + C.email + '">' + C.email + '</a>' +
        (C.phone ? ' or call <a href="' + tel(C.phone) + '">' + C.phone + '</a>' : '') + '.</p>' +
        '<button class="btn btn-primary" id="flowDone">Done</button></div>';
    }
    body.innerHTML = h + '</div>';
    body.scrollTop = 0;
    foot.style.display = s.type === 'done' ? 'none' : '';
    back.classList.toggle('hide', st.i === 0);
    next.disabled = !valid(s);
    next.innerHTML = s.type === 'form' ? s.btn + ' ' + ic('i-send') : 'Continue ' + ic('i-arrow-r');
    $('#flowTitleTxt').textContent = st.path ? PATHS[st.path].label : 'Ashram Home Healthcare';

    body.querySelectorAll('.choice').forEach(b => b.onclick = () => {
      const v = b.dataset.v;
      if (s.type === 'multi'){
        const arr = st.data[s.id] = st.data[s.id] || [];
        const at = arr.indexOf(v); at > -1 ? arr.splice(at, 1) : arr.push(v);
        b.setAttribute('aria-pressed', at === -1);
        next.disabled = !valid(s);
      } else {
        body.querySelectorAll('.choice').forEach(x => x.setAttribute('aria-pressed', 'false'));
        b.setAttribute('aria-pressed', 'true');
        if (s.id === 'audience' && st.path !== v){ const k = st.data; st.data = {f_name:k.f_name, f_email:k.f_email, f_phone:k.f_phone}; st.path = v; }
        st.data[s.id] = v;
        next.disabled = false;
        const at = st.i;
        setTimeout(() => { if (st.i === at) go(1); }, reduce ? 0 : 260);
      }
    });
    body.querySelectorAll('[data-f]').forEach(inp => {
      if (inp.type === 'file'){
        inp.onchange = () => {
          const f = inp.files[0], hint = inp.nextElementSibling;
          inp.classList.remove('bad');
          if (f && f.size > 10 * 1024 * 1024){ inp.value = ''; st.file = null; inp.classList.add('bad'); hint.textContent = 'That file is over 10 MB. Please choose a smaller one.'; return; }
          st.file = f || null; hint.textContent = f ? 'Attached: ' + f.name : 'PDF or Word, up to 10 MB.';
        };
      } else {
        inp.oninput = inp.onchange = () => { st.data['f_' + inp.dataset.f] = inp.value; inp.classList.remove('bad'); };
      }
    });
    const d = $('#flowDone'); if (d) d.onclick = close;
  }
  async function go(dir){
    const s = steps()[st.i];
    if (dir > 0 && s.type === 'form'){
      if (sending) return;
      let ok = true, firstBad = null;
      s.fields.forEach(k => {
        const f = FIELDS[k], inp = body.querySelector('[data-f="' + k + '"]');
        if (!inp || f.type === 'file') return;
        const v = inp.value.trim();
        const bad = (f.req && !v) || (f.type === 'email' && v && !validEmail(v));
        inp.classList.toggle('bad', bad); if (bad){ ok = false; firstBad = firstBad || inp; }
      });
      const ph = body.querySelector('[data-f="phone"]'), em = body.querySelector('[data-f="email"]');
      if (ok && ph && em && !ph.value.trim() && !em.value.trim()){ ok = false; ph.classList.add('bad'); em.classList.add('bad'); firstBad = ph; }
      if (!ok){ firstBad.focus(); return; }
      const hp = body.querySelector('#ff-hp');
      if (!(hp && hp.value)) {
        sending = true; next.disabled = true;
        const out = {type:st.path};
        Object.keys(st.data).forEach(k => { out[k.replace(/^f_/, '')] = Array.isArray(st.data[k]) ? st.data[k].join(', ') : st.data[k]; });
        const ok2 = await send('flow-' + st.path, out, st.path === 'career' ? st.file : null);
        sending = false; next.disabled = false;
        if (!ok2){ body.querySelector('#ffErr').classList.add('show'); return; }
      }
    }
    if (dir > 0 && !valid(s)) return;
    st.i = Math.max(0, Math.min(steps().length - 1, st.i + dir));
    render();
  }
  back.onclick = () => { if (st.direct && st.i === 1) st.direct = false; go(-1); };
  next.onclick = () => go(1);
  function open(path){
    lastFocus = document.activeElement;
    const cur = steps()[st.i];
    if (!st.path || (cur && cur.type === 'done') || (path && path !== st.path)) st = fresh();
    if (path){ st.path = path; st.data.audience = path; st.i = Math.max(st.i, 1); st.direct = true; }
    render();
    flow.classList.add('open'); flow.setAttribute('aria-hidden', 'false');
    document.body.classList.add('locked');
    menu.classList.remove('open');
    setTimeout(() => $('#flowClose').focus(), 60);
  }
  function close(){
    flow.classList.remove('open'); flow.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('locked');
    const cur = steps()[st.i];
    if (cur && cur.type === 'done') st = fresh();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$('[data-open]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); open(b.dataset.open); }));
  $('#flowClose').onclick = close;
  flow.addEventListener('click', e => { if (e.target === flow) close(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape'){ if (flow.classList.contains('open')) close(); else setMenu(false); }
    if (e.key === 'Tab' && flow.classList.contains('open')){
      const f = [...flow.querySelectorAll('button, input, textarea, a[href]')].filter(el => el.offsetParent !== null && !el.disabled);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]){ e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]){ e.preventDefault(); f[0].focus(); }
    }
  });
  // Deep link: page.html#start opens the updates form
  if (location.hash === '#start') open('updates');
})();
