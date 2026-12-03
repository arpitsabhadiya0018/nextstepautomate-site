(()=>{
'use strict';
const $=id=>document.getElementById(id);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const nodeIconBase = new URL('node-icons/', document.currentScript.src);
const ICONS = {
  "ChatGPT": "openai-96e911.svg",
  "Google Sheets": "googlesheets-292b17.svg",
  "Gmail": "gmail-08c365.svg",
  "Slack": "slack-ab55ca.svg",
  "Airtable": "airtable-7eb7cb.svg",
  "HubSpot": "hubspot-bdb4a8.svg",
  "Notion": "notion-026cad.svg",
  "Telegram": "telegram-20080e.svg",
  "WhatsApp": "whatsapp-c0ae11.svg",
  "Google Drive": "googledrive-f12f3a.svg",
  "Claude": "anthropic-d1c7c3.svg",
  "Gemini": "google-a15256.svg",
  "LinkedIn": "linkedin-f91d8e.svg",
  "Meta": "data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjMDg2NkZGIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NDAgNTEyIj48IS0tISBGb250IEF3ZXNvbWUgRnJlZSA2LjcuMiBieSBAZm9udGF3ZXNvbWUgLSBodHRwczovL2ZvbnRhd2Vzb21lLmNvbSBMaWNlbnNlIC0gaHR0cHM6Ly9mb250YXdlc29tZS5jb20vbGljZW5zZS9mcmVlIChJY29uczogQ0MgQlkgNC4wLCBGb250czogU0lMIE9GTCAxLjEsIENvZGU6IE1JVCBMaWNlbnNlKSBDb3B5cmlnaHQgMjAyNCBGb250aWNvbnMsIEluYy4gLS0+PHBhdGggZD0iTTY0MCAzMTcuOUM2NDAgNDA5LjIgNjAwLjYgNDY2LjQgNTI5LjcgNDY2LjRDNDY3LjEgNDY2LjQgNDMzLjkgNDMxLjggMzcyLjggMzI5LjhMMzQxLjQgMjc3LjJDMzMzLjEgMjY0LjcgMzI2LjkgMjUzIDMyMC4yIDI0Mi4yQzMwMC4xIDI3NiAyNzMuMSAzMjUuMiAyNzMuMSAzMjUuMkMyMDYuMSA0NDEuOCAxNjguNSA0NjYuNCAxMTYuMiA0NjYuNEM0My40MiA0NjYuNCAwIDQwOS4xIDAgMzIwLjVDMCAxNzcuNSA3OS43OCA0Mi40IDE4My45IDQyLjRDMjM0LjEgNDIuNCAyNzcuNyA2Ny4wOCAzMjguNyAxMzEuOUMzNjUuOCA4MS44IDQwNi44IDQyLjQgNDU5LjMgNDIuNEM1NTguNCA0Mi40IDY0MCAxNjguMSA2NDAgMzE3LjlINjQwek0yODcuNCAxOTIuMkMyNDQuNSAxMzAuMSAyMTYuNSAxMTEuNyAxODMgMTExLjdDMTIxLjEgMTExLjcgNjkuMjIgMjE3LjggNjkuMjIgMzIxLjdDNjkuMjIgMzcwLjIgODcuNyAzOTcuNCAxMTguOCAzOTcuNEMxNDkgMzk3LjQgMTY3LjggMzc4LjQgMjIyIDI5My42QzIyMiAyOTMuNiAyNDYuNyAyNTQuNSAyODcuNCAxOTIuMlYxOTIuMnpNNTMxLjIgMzk3LjRDNTYzLjQgMzk3LjQgNTc4LjEgMzY5LjkgNTc4LjEgMzIyLjVDNTc4LjEgMTk4LjMgNTIzLjggOTcuMDggNDU0LjkgOTcuMDhDNDIxLjcgOTcuMDggMzkzLjggMTIzIDM2MCAxNzUuMUMzNjkuNCAxODguOSAzNzkuMSAyMDQuMSAzODkuMyAyMjAuNUw0MjYuOCAyODIuOUM0ODUuNSAzNzcgNTAwLjMgMzk3LjQgNTMxLjIgMzk3LjRMNTMxLjIgMzk3LjR6Ii8+PC9zdmc+"
};
const icon = name => ICONS[name] ? new URL(ICONS[name], nodeIconBase).href : '';

/* ---------- Nova instances ---------- */
let novaCount=0;
function makeNova(target){
  const tpl=$('novaTpl');
  if(!target||!tpl)return null;
  const id='n'+(novaCount++);
  const html=tpl.innerHTML.replace(/__ID__/g,id);
  target.insertAdjacentHTML('beforeend',html);
  return target.querySelector('.nova:last-child');
}
makeNova($('svcHeroNova'));
/* ---------- Integrations marquee ---------- */
const marqueeEl=$('marquee');
if(marqueeEl){
  const names=Object.keys(ICONS);
  const tiles=names.map(n=>`<div class="logo-tile" title="${n}"><img src="${icon(n)}" alt="${n}" width="32" height="32"></div>`).join('');
  marqueeEl.innerHTML=tiles+tiles.replace(/alt="[^"]*"/g,'alt="" aria-hidden="true"');
}

/* ---------- Workflow demo ---------- */
const NSA_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="7" width="16" height="12" rx="5"/><path d="M12 7V4"/><circle cx="12" cy="3" r="1"/><circle cx="9" cy="13" r="1.2" fill="currentColor"/><circle cx="15" cy="13" r="1.2" fill="currentColor"/></svg>';
const T_ICONS={
  agent:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="7" width="16" height="12" rx="5"/><path d="M12 7V4"/><circle cx="12" cy="3" r="1"/><circle cx="9" cy="13" r="1.2" fill="currentColor"/><circle cx="15" cy="13" r="1.2" fill="currentColor"/></svg>',
  sync:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="6" r="2.2"/><circle cx="19" cy="6" r="2.2"/><circle cx="12" cy="18" r="2.2"/><path d="M7.2 6h9.6M6.2 8l4.6 8M17.8 8l-4.6 8"/></svg>',
  lead:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17l5-5 4 4 8-8"/><path d="M14 8h6v6"/></svg>',
  cv:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  inv:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>',
  prop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
  sup:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/></svg>',
  rep:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 16v-4M12 16V8M16 16v-6"/></svg>'
};
const FLOWS=[
  {k:'lead',name:'Lead capture & follow-up',tag:'Sales teams, agencies, trades',sub:'A new website enquiry is qualified, added to the CRM and answered within a minute.',
   steps:[['Gmail','New enquiry','Website form or email arrives'],['NSA','Nova qualifies','Reads the request, scores the lead'],['HubSpot','CRM updated','Contact & deal created'],['Gmail','Instant reply','Personalised response sent'],['Slack','Team alerted','Hot leads flagged to sales']],
   log:['New enquiry received from website form','Nova extracted name, company, budget and need','Lead scored: HIGH (budget & timeline match)','Contact + deal created in HubSpot','Personalised reply sent with booking link','#sales notified in Slack'],
   res:[['< 1 min','response time'],['0','manual data entry'],['100%','enquiries followed up']]},
  {k:'cv',name:'Recruitment intake',tag:'Recruitment agencies, HR',sub:'CVs are parsed, matched to open roles and logged – recruiters only review the shortlist.',
   steps:[['Gmail','CV received','Application lands in inbox'],['NSA','Nova parses CV','Skills, experience & location'],['Airtable','Candidate logged','Record added to database'],['NSA','Role matching','Scored against open roles'],['Slack','Shortlist sent','Recruiter reviews top matches']],
   log:['Application received: Senior Accountant (Leeds)','CV parsed – 8 yrs experience, ACCA, Leeds-based','Candidate record created in Airtable','Matched to 2 open roles (scores 91%, 78%)','Shortlist posted to recruiter in Slack','Human review step: awaiting recruiter approval'],
   res:[['~2 min','per CV processed'],['Zero','copy & paste'],['Human','final decision']]},
  {k:'inv',name:'Invoice chasing',tag:'Finance, accountants, SMEs',sub:'Overdue invoices are found and polite reminders drafted – you approve anything unusual.',
   steps:[['Google Sheets','Invoices checked','Daily scan of the ledger'],['NSA','Overdue found','Due dates & amounts checked'],['NSA','Reminder drafted','Tone set by days overdue'],['Gmail','Reminder sent','Or queued for approval'],['Google Sheets','Ledger updated','Status & chase date logged']],
   log:['Daily check started: 46 open invoices','3 invoices overdue (7, 14 and 31 days)','Friendly reminders drafted for 7 & 14 days','31-day invoice flagged for your approval','2 reminders sent from accounts@ mailbox','Ledger updated with chase status'],
   res:[['Daily','automatic checks'],['Faster','cash collection'],['You','approve exceptions']]},
  {k:'prop',name:'Property enquiries',tag:'Estate & letting agents',sub:'Viewing requests are answered out of hours and booked straight into the diary.',
   steps:[['WhatsApp','Viewing request','Message from portal or WhatsApp'],['NSA','Nova responds','Answers questions instantly'],['Google Drive','Details shared','Brochure & floorplan sent'],['Gmail','Viewing booked','Calendar invite confirmed'],['HubSpot','CRM updated','Applicant logged & tagged']],
   log:['WhatsApp: "Is the 2-bed on Elm Road still available?"','Nova confirmed availability and key details','Brochure and floorplan shared from Google Drive','Viewing booked for Saturday 10:30 – invite sent','Applicant added to CRM with requirements','Negotiator notified of new booking'],
   res:[['24/7','instant replies'],['More','viewings booked'],['Less','phone tag']]},
  {k:'sup',name:'Customer support agent',tag:'E-commerce, services, SaaS',sub:'An AI agent answers common questions using your knowledge base and hands off tricky ones.',
   steps:[['Gmail','Ticket arrives','Email or chat message'],['NSA','Nova understands','Intent & urgency detected'],['Notion','Knowledge check','Answer from your docs'],['Gmail','Reply sent','Accurate, on-brand answer'],['Slack','Escalation','Complex cases to a human']],
   log:['New message: "Where is my order #10482?"','Intent: order status · urgency: normal','Order status retrieved – dispatched yesterday','Reply sent with tracking link','Refund request detected in second ticket → escalated','Support lead notified in Slack'],
   res:[['Seconds','first response'],['24/7','coverage'],['Smart','human hand-off']]},
  {k:'rep',name:'Weekly reporting',tag:'Owners, ops & management',sub:'Numbers from every system are pulled together and summarised in plain English.',
   steps:[['HubSpot','Sales data','Pipeline & won deals'],['Google Sheets','Finance data','Revenue & costs'],['NSA','Nova analyses','Trends & highlights'],['Google Sheets','Report built','Dashboard refreshed'],['Gmail','Delivered','Monday 8am in your inbox']],
   log:['Scheduled run: Monday 07:55','Pulled 312 CRM records and 4 finance tabs','Nova summarised: revenue +12% vs last week','Dashboard refreshed with latest figures','Summary emailed to directors','Next run scheduled for next Monday'],
   res:[['Hours','saved weekly'],['One','source of truth'],['Auto','delivered']]},
  {k:'agent',name:'Inbox triage & research agent',tag:'Directors, client services',sub:'An AI agent reads incoming threads, checks internal SOPs in Notion and drafts a ready-to-send reply.',
   steps:[['Gmail','Thread arrives','Client email hits shared inbox'],['NSA','Nova reads context','Extracts intent & account history'],['Notion','SOP & pricing check','Pulls approved company terms'],['Gmail','Draft created','Personalised reply queued in Drafts'],['Slack','Owner pinged','One-click approval sent to Slack']],
   log:['Inbound email from Acme Ltd requesting Q3 scope change','Agent matched account notes & pricing rules in Notion','Draft reply prepared in client tone (420 chars)','Approval card posted to #client-ops in Slack','Director clicked Approve – reply sent from Gmail','Activity logged against account record'],
   res:[['~30 sec','draft ready'],['100%','on-brand tone'],['Human','final sign-off']]},
  {k:'sync',name:'Order-to-delivery sync',tag:'Operations, B2B teams',sub:'New deals trigger project folders, onboarding tasks and team notifications without touching a spreadsheet.',
   steps:[['HubSpot','Deal won','Stage moves to Closed Won'],['Google Drive','Folder created','Client workspace & templates cloned'],['Airtable','Tasks assigned','Onboarding checklist generated'],['Gmail','Welcome sent','Client receives kickoff form'],['Slack','Team notified','Project channel updated']],
   log:['HubSpot webhook: Deal "Northgate Logistics" won','Client folder + NDA template created in Google Drive','14 onboarding tasks created in Airtable','Welcome email & kickoff link sent via Gmail','Summary posted to #delivery-team in Slack','Zero manual copy-paste required'],
   res:[['Instant','project kickoff'],['Zero','missed steps'],['Full','audit trail']]}
];

const tabsEl=$('demoTabs'),flowEl=$('flow'),con=$('console'),resEl=$('demoResult'),runBtn=$('runBtn');
if(flowEl&&con&&resEl&&runBtn){
  const filterAttr=(tabsEl&&tabsEl.dataset.flows)||flowEl.dataset.flow||'';
  const activeFlows=filterAttr?filterAttr.split(',').map(k=>FLOWS.find(f=>f.k===k.trim())).filter(Boolean):FLOWS.slice(0,6);
  let cur=0,timers=[];
  if(tabsEl){
    tabsEl.innerHTML=activeFlows.map((f,i)=>`<button class="demo-tab${i?'':' active'}" role="tab" aria-selected="${!i}" data-i="${i}"><span class="t-ico">${T_ICONS[f.k]}</span><span><b>${f.name}</b><small>${f.tag}</small></span></button>`).join('');
    tabsEl.addEventListener('click',e=>{const b=e.target.closest('.demo-tab');if(b)select(+b.dataset.i)});
  }
  const check='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
  const chip=n=>n==='NSA'?`<div class="chip nsa">${NSA_ICON}<span class="check">${check}</span></div>`:`<div class="chip"><img src="${icon(n)}" alt="${n}"><span class="check">${check}</span></div>`;
  const stamp=i=>new Date(2026,0,1,9,14,5+i*3).toTimeString().slice(0,8);
  function select(i){
    timers.forEach(clearTimeout);timers=[];cur=i;const f=activeFlows[i];if(!f)return;
    if(tabsEl)tabsEl.querySelectorAll('.demo-tab').forEach((b,j)=>{b.classList.toggle('active',j===i);b.setAttribute('aria-selected',j===i)});
    $('demoTitle').textContent=f.name;$('demoSub').textContent=f.sub;
    flowEl.innerHTML=f.steps.map((s,j)=>(j?'<div class="flow-link"></div>':'')+`<div class="flow-step">${chip(s[0])}<div><div class="label">${s[1]}</div><div class="desc">${s[2]}</div></div></div>`).join('');
    con.innerHTML='<div class="row show idle">› Press “Run workflow” to watch Nova process this example.</div>';
    resEl.innerHTML=f.res.map(r=>`<div><b>${r[0]}</b><span>${r[1]}</span></div>`).join('');
    runBtn.disabled=false;
  }
  runBtn.addEventListener('click',()=>{
    const f=activeFlows[cur];select(cur);con.innerHTML='';runBtn.disabled=true;
    const steps=[...flowEl.querySelectorAll('.flow-step')],links=[...flowEl.querySelectorAll('.flow-link')];
    const gap=reduced?60:850;
    steps.forEach((s,j)=>{
      timers.push(setTimeout(()=>{
        if(j>0){steps[j-1].classList.remove('active');steps[j-1].classList.add('done');links[j-1].classList.add('lit')}
        s.classList.add('active');
      },j*gap));
    });
    timers.push(setTimeout(()=>{steps.at(-1).classList.remove('active');steps.at(-1).classList.add('done')},steps.length*gap));
    const lg=(steps.length*gap)/f.log.length;
    f.log.forEach((l,j)=>{
      const row=document.createElement('div');row.className='row';row.innerHTML=`<span class="ts">${stamp(j)}</span><span>${j===f.log.length-1?'<span class="ok">✓</span> ':'→ '}${l}</span>`;con.appendChild(row);
      timers.push(setTimeout(()=>row.classList.add('show'),j*lg+120));
    });
    timers.push(setTimeout(()=>{const r=document.createElement('div');r.className='row show';r.innerHTML='<span class="ts">done</span><span class="ok">Workflow completed successfully – no manual steps required.</span>';con.appendChild(r);runBtn.disabled=false},steps.length*gap+250));
  });
  select(0);
}

/* ---------- Savings calculator ---------- */
if($('rHours')){
  const fmt = n => n.toLocaleString('en-GB');
  const ukZone = /^(Europe\/(London|Belfast)|GB(?:-Eire)?)$/;
  let currency = ukZone.test(Intl.DateTimeFormat().resolvedOptions().timeZone) ? 'GBP' : 'USD';
  const money = n => new Intl.NumberFormat(currency === 'GBP' ? 'en-GB' : 'en-US', {
    style: 'currency', currency, maximumFractionDigits: 0, minimumFractionDigits: 0
  }).format(n);
  const calc=()=>{
    $('rateCurrency').textContent = currency;
    const h=+$('rHours').value,t=+$('rTeam').value,c=+$('rCover').value,r=+$('rRate').value;
    ['rHours','rTeam','rCover','rRate'].forEach(id=>{const el=$(id);el.style.setProperty('--p',((el.value-el.min)/(el.max-el.min)*100)+'%')});
    $('oHours').textContent=h;$('oTeam').textContent=t;$('oCover').textContent=c+'%';$('oRate').textContent=money(r);
    const wk=h*t*c/100,yr=wk*52;
    $('cWeek').textContent=fmt(Math.round(wk))+' hrs';$('cMonth').textContent=fmt(Math.round(yr/12))+' hrs';
    $('cYearHrs').textContent=fmt(Math.round(yr))+' hrs';$('cFte').textContent=(wk/37.5).toFixed(1)+' FTE';
    $('cYear').textContent=money(Math.round(yr*r/10)*10);
  };
  ['rHours','rTeam','rCover','rRate'].forEach(id=>$(id).addEventListener('input',calc));
  calc();
  async function locateEstimator() {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    try {
      const response = await fetch('https://api.country.is/', {
        credentials: 'omit', referrerPolicy: 'no-referrer', signal: controller.signal
      });
      if (!response.ok) return;
      const {country} = await response.json();
      if (!/^[A-Z]{2}$/.test(country)) return;
      currency = country === 'GB' ? 'GBP' : 'USD';
      calc();
    } catch { /* The local time-zone estimate remains available offline. */ }
    finally { clearTimeout(timer); }
  }
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        locateEstimator();
      }
    }, {rootMargin: '250px'});
    observer.observe($('savings'));
  } else locateEstimator();
}

/* ---------- Contact form ---------- */
const form=$('contactForm');
if(form){

  const params = new URLSearchParams(location.search);
  const interest = $('fType');
  const message = $('fMsg');
  const workflow = params.get('workflow') || '';
  const title = (params.get('title') || '').slice(0, 220);
  if (/^NSA-\d{3,}$/.test(workflow) && title) {
    interest.value = 'Workflow automation';
    if (!message.value) message.value = 'I would like you to implement ' + workflow + ' — ' + title + '.';
  } else if ([...interest.options].some(option => option.value === params.get('interest'))) {
    interest.value = params.get('interest');
  }
  const submit = $('sendBtn');
  const error = document.createElement('p');
  error.className = 'form-err-msg';
  error.setAttribute('role', 'alert');
  form.querySelector('.form-foot').after(error);
  for (const field of form.querySelectorAll('[required]')) {
    const hint = field.closest('.field')?.querySelector('.err');
    if (hint) {
      hint.id = field.id + '-error';
      field.setAttribute('aria-describedby', hint.id);
    }
    field.addEventListener('input', () => {
      field.setCustomValidity('');
      field.removeAttribute('aria-invalid');
      field.closest('.field')?.classList.remove('invalid');
    });
  }
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    error.textContent = '';
    for (const field of form.querySelectorAll('[required]')) {
      field.setCustomValidity(field.type !== 'checkbox' && !field.value.trim() ? 'Please fill in this field.' : '');
      const invalid = !field.validity.valid;
      field.closest('.field')?.classList.toggle('invalid', invalid);
      field.setAttribute('aria-invalid', String(invalid));
    }
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form));
    data.page = location.href;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25000);
    submit.disabled = true;
    form.setAttribute('aria-busy','true');
    try {
      const response = await fetch(form.dataset.endpoint, {
        method: 'POST',
        headers: {'Content-Type': 'text/plain;charset=utf-8'},
        body: JSON.stringify(data),
        signal: controller.signal
      });
      if (!response.ok || (await response.json()).result !== 'success') throw new Error('Unconfirmed submission');
      form.classList.add('sent');
      form.reset();
      const heading = form.querySelector('.form-success h3');
      heading.tabIndex = -1;
      heading.focus();
    } catch {
      error.textContent = 'We could not confirm delivery. Your details are still here. Please try again or email hello@nextstepautomate.com.';
    } finally {
      clearTimeout(timer);
      submit.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });
}

/* ---------- Nav, dropdown, reveal, misc ---------- */
const burger=$('burger'),menu=$('mobileMenu'),navDd=$('navServices'),mobDd=$('mobServices');
const navDdBtn=navDd&&navDd.querySelector('.nav-dd-btn'),mobDdBtn=mobDd&&mobDd.querySelector('.mob-dd-btn');
function setNavDd(open){if(!navDd||!navDdBtn)return;navDd.classList.toggle('open',open);navDdBtn.setAttribute('aria-expanded',String(open))}
if(navDd&&navDdBtn){
  navDdBtn.addEventListener('click',e=>{e.stopPropagation();setNavDd(!navDd.classList.contains('open'))});
  navDd.querySelectorAll('.nav-dd-menu a').forEach(a=>a.addEventListener('click',()=>setNavDd(false)));
  document.addEventListener('click',e=>{if(!navDd.contains(e.target))setNavDd(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&navDd.classList.contains('open')){setNavDd(false);navDdBtn.focus()}});
}
if(mobDd&&mobDdBtn){
  mobDdBtn.addEventListener('click',()=>{const o=mobDd.classList.toggle('open');mobDdBtn.setAttribute('aria-expanded',String(o))});
}
if(burger&&menu){
  burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu');if(!o&&mobDd&&mobDdBtn){mobDd.classList.remove('open');mobDdBtn.setAttribute('aria-expanded','false')}});
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Open menu');if(mobDd&&mobDdBtn){mobDd.classList.remove('open');mobDdBtn.setAttribute('aria-expanded','false')}}));
}
if('IntersectionObserver' in window&&!reduced){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{threshold:.1,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
  if(document.body.dataset.page==='home'){
    const links=[...document.querySelectorAll('.nav-links > a, .nav-dd-btn')];
    const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',(a.dataset.section||(a.getAttribute('href')||'').slice(1))===e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
    ['services','demo','process','faq','contact'].map(id=>$(id)).filter(Boolean).forEach(el=>so.observe(el));
  }
}else document.querySelectorAll('.reveal').forEach(el=>el.classList.add('show'));

if (burger && menu) {
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      menu.classList.remove('open');
      burger.setAttribute('aria-expanded','false');
      burger.setAttribute('aria-label','Open menu');
      burger.focus();
    }
  });
}
if($('yr'))$('yr').textContent=new Date().getFullYear();
})();
