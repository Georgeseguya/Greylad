'use strict';
(() => {
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const validUrl = value => {
    try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) ? url.href : null; }
    catch { return null; }
  };

  // Navigation
  const menu = $('#menu-toggle');
  const nav = $('#nav');
  const setMenuOpen = open => {
    nav.classList.toggle('is-open',open);
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open?'Close menu':'Open menu');
  };
  menu.addEventListener('click', () => setMenuOpen(!nav.classList.contains('is-open')));
  nav.addEventListener('click', event => { if (event.target.closest('a')) setMenuOpen(false); });
  window.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) { setMenuOpen(false); menu.focus(); }
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 980) setMenuOpen(false); });

  // Disciplines: clickable, keyboard accessible tabs with matching illustration and destinations.
  const disciplines = {
    pharm: {label:'Pharmaceutics',title:'From formulation to manufacture.',description:'Dosage-form development, manufacturing processes, technology transfer and the science of product quality.',note:'Formulation · Manufacturing',link:'#projects',linkLabel:'View related work'},
    tech: {label:'Technology',title:'Software built for actual use.',description:'Web applications, product design, databases and data tools. Current work includes personal finance software and health information systems.',note:'Web applications · Data tools',link:'#projects',linkLabel:'Explore software projects'},
    health: {label:'Health',title:'Better information for healthcare.',description:'Healthcare services, medicine-use data, digital records and information systems that support planning and decisions.',note:'Healthcare · Information systems',link:'#projects',linkLabel:'Explore health projects'},
    research: {label:'Research',title:'Questions worth investigating.',description:'Scientific studies, literature reviews, technical analysis and applied research across pharmaceutical and health sciences.',note:'Scientific studies · Analysis',link:'#research',linkLabel:'Browse research'},
    writing: {label:'Writing',title:'Books and published work.',description:'Nonfiction, technical communication and creative writing, including a published football guide and a fantasy manuscript.',note:'Books · Manuscripts',link:'#writing',linkLabel:'Go to writing'}
  };
  const discTabs = $$('[data-discipline]');
  function selectDiscipline(key, focus = false) {
    const item = disciplines[key]; if (!item) return;
    for (const button of discTabs) {
      const active = button.dataset.discipline === key;
      button.classList.toggle('is-active',active);
      button.setAttribute('aria-selected',String(active));
      button.tabIndex = active ? 0 : -1;
      if (active && focus) button.focus();
    }
    $('#discipline-panel').setAttribute('aria-labelledby','disc-tab-'+key);
    $('#discipline-eyebrow').textContent=item.label;
    $('#discipline-title').textContent=item.title;
    $('#discipline-description').textContent=item.description;
    $('#discipline-art-caption').textContent=item.note;
    const link = $('#discipline-link'); link.href=item.link;
    link.replaceChildren(document.createTextNode(item.linkLabel+' '));
    const mark=document.createElement('span');mark.textContent='↗';mark.setAttribute('aria-hidden','true');link.append(mark);
    for (const graphic of $$('[data-art]')) graphic.hidden = graphic.dataset.art !== key;
  }
  for (const button of discTabs) {
    button.addEventListener('click', () => selectDiscipline(button.dataset.discipline));
    button.addEventListener('keydown', event => {
      if (!['ArrowDown','ArrowUp','ArrowRight','ArrowLeft','Home','End'].includes(event.key)) return;
      event.preventDefault();
      const index = discTabs.indexOf(button);
      const next = event.key==='Home'?0:event.key==='End'?discTabs.length-1:
        (index + (['ArrowRight','ArrowDown'].includes(event.key)?1:-1)+discTabs.length)%discTabs.length;
      selectDiscipline(discTabs[next].dataset.discipline,true);
    });
  }
  for (const link of $$('[data-select-discipline]')) {
    link.addEventListener('click',() => selectDiscipline(link.dataset.selectDiscipline));
  }

  // Team roster and profile tabs.
  const memberViews = {
    overview: {
      lead:'Pharmaceutical scientist working across product development, manufacturing transfer and digital products.',
      detail:'Greylad connects practical pharmaceutical work with software for pharmacy operations, personal finance and health information. The focus is on understanding how work is done, then making a process or tool clearer and more useful.',
      tags:['Pharmaceutical science','Technology transfer','Digital products']
    },
    technology: {
      lead:'Builds web applications and workflow tools around practical user needs.',
      detail:'Current development includes VybaCash, Greylad Pharmacy, Greylad Orders and experimental healthcare data tools. The stack includes JavaScript, HTML, CSS, GitHub, Vercel, Supabase and PostgreSQL.',
      tags:['JavaScript','Web applications','Supabase & PostgreSQL','Product design']
    },
    pharma: {
      lead:'Formulation development and manufacturing technology transfer for generic medicines.',
      detail:'Work covers QbD-informed CQA, CMA and CPP assessments, excipient compatibility, process risk reviews, product-site transfer, GMP documentation, validation and quality investigations.',
      tags:['Formulation development','QbD','Technology transfer','GMP']
    },
    work: {
      lead:'A portfolio of practical products, technical work and independent research.',
      detail:'Current builds include the Greylad Pharmacy operations system, VybaCash, FD/TT Workspace, a health-data prototype and Greylad Orders. Pharmaceutical research and writing sit alongside the software work.',
      tags:['Greylad Pharmacy','VybaCash','FD/TT Workspace','Research & writing']
    }
  };
  const memberTabs=$$('[data-member-view]');
  function selectMemberView(key,focus=false){
    const item=memberViews[key];if(!item)return;
    for(const button of memberTabs){const active=button.dataset.memberView===key;button.classList.toggle('is-active',active);button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;if(active&&focus)button.focus();}
    $('#member-panel').setAttribute('aria-labelledby','member-tab-'+key);
    $('#member-lead').textContent=item.lead;
    $('#member-detail').textContent=item.detail;
    $('#member-tags').replaceChildren(...item.tags.map(label=>{const tag=document.createElement('span');tag.textContent=label;return tag;}));
  }
  for(const button of memberTabs){
    button.addEventListener('click',()=>selectMemberView(button.dataset.memberView));
    button.addEventListener('keydown',event=>{
      if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
      event.preventDefault();const i=memberTabs.indexOf(button);
      const next=event.key==='Home'?0:event.key==='End'?memberTabs.length-1:(i+(event.key==='ArrowRight'?1:-1)+memberTabs.length)%memberTabs.length;
      selectMemberView(memberTabs[next].dataset.memberView,true);
    });
  }
  for(const person of $$('[data-team-member]'))person.addEventListener('click',()=>selectMemberView('overview'));

  // Shared accessible detail dialog for cards and archive entries.
  const dialog=$('#detail');
  let returnFocus=null;
  const closeDialog=()=>{if(dialog.open)dialog.close();};
  function showDetail(data){
    if(!data)return;
    returnFocus=document.activeElement;
    $('#detail-category').textContent=data.category || '';
    $('#detail-title').textContent=data.title || '';
    $('#detail-body').textContent=data.body || data.summary || '';
    const link=$('#detail-link');const url=validUrl(data.resource_url || '');
    link.hidden=!url;if(url)link.href=url;else link.removeAttribute('href');
    if(typeof dialog.showModal==='function') dialog.showModal(); else dialog.setAttribute('open','');
  }
  $('.dialog-close').addEventListener('click',closeDialog);
  dialog.addEventListener('close',()=>{if(returnFocus?.focus)returnFocus.focus();});
  dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeDialog();});
  const projectDetails = {
    pharma:{category:'Pharmaceutics · Research',title:'Formulation and technology transfer',body:'Pharmaceutical work covers formulation and process development, QbD-informed assessments, excipient compatibility, product-site transfer, validation and manufacturing-quality investigations. The research archive includes immediate-release oral dosage-form development and manufacturing process choices.'},
    fdtt:{category:'Pharmaceutics · Technology',title:'FD/TT Workspace',body:'FD/TT Workspace is an internal development project intended to organise formulation-development and technology-transfer work, including technical assessments, risk reviews, transfer actions and related documentation. It is not being presented as a public service.'},
    pharmacy:{category:'Pharmacy · Technology',title:'Greylad Pharmacy OS',body:'Greylad Pharmacy has a deployed build for controlled testing. The application is being refined around pharmacy operations, branch-level workflows and role-based access. Open public registration is not part of the current release.'},
    health:{category:'Health · Research',title:'Uganda Health Data Platform',body:'An independent exploratory prototype for healthcare activity, medicine-use information, suspected adverse-event review and stock reporting. The current demonstration uses fictional records. It is not an official government system or a secure clinical datastore.'},
    orders:{category:'Business · Technology',title:'Greylad Orders',body:'Greylad Orders has a preview build covering customer and order records, payment confirmation, numbered receipts and invoices, with print and sharing flows. It remains a preview build rather than a general public release.'}
  };
  for(const button of $$('[data-project]'))button.addEventListener('click',()=>showDetail(projectDetails[button.dataset.project]));

  // Public archive: all controls manipulate real results, never decorative filters.
  const bundled=Array.isArray(window.GREYLAD_CONTENT)?window.GREYLAD_CONTENT:[];
  let entries=[...bundled];let activeFilter='all';
  const readable=e=>[e.title,e.summary,e.body].filter(Boolean).join(' ').toLocaleLowerCase();
  const shouldDisplay=e=>{
    const s=readable(e);return e.published!==false&&!/oxy\s*gonum|whispers.{0,45}mystic/i.test(s);
  };
  function renderArchive(){
    const q=$('#search').value.trim().toLocaleLowerCase();
    const current=entries.filter(e=>shouldDisplay(e)&&(activeFilter==='all'||e.category===activeFilter)&&(!q||readable(e).includes(q)));
    const host=$('#entries');host.replaceChildren();
    if(!current.length){const empty=document.createElement('p');empty.className='archive-empty';empty.textContent='No results for that search.';host.append(empty);}
    for(const entry of current){
      const card=document.createElement('article');card.className='archive-entry';
      const meta=document.createElement('p');meta.className='archive-entry-meta';meta.textContent=`${entry.category||'Work'} · ${entry.status||'Notes'}`;
      const title=document.createElement('h3');title.textContent=entry.title||'Untitled';
      const summary=document.createElement('p');summary.textContent=entry.summary||'';
      const action=document.createElement('button');action.type='button';action.textContent='View details ↗';action.addEventListener('click',()=>showDetail(entry));
      card.append(meta,title,summary,action);host.append(card);
    }
    $('#archive-status').textContent=`${current.length} ${current.length===1?'entry':'entries'}`;
  }
  const filters=$$('[data-filter]');
  for(const button of filters)button.addEventListener('click',()=>{
    activeFilter=button.dataset.filter;
    for(const other of filters){const chosen=other===button;other.classList.toggle('is-active',chosen);other.setAttribute('aria-pressed',String(chosen));}
    renderArchive();
  });
  $('#search').addEventListener('input',renderArchive);
  renderArchive();

  // Optional remote entries; the local archive works without a backend.
  const config=window.GREYLAD_CONFIG||{};
  if(config.supabaseUrl&&config.supabasePublishableKey){
    (async()=>{try{
      const url=config.supabaseUrl.replace(/\/$/,'')+'/rest/v1/greylad_entries?select=*&published=eq.true&order=created_at.desc';
      const res=await fetch(url,{headers:{apikey:config.supabasePublishableKey}});
      if(!res.ok)throw Error('Unable to load entries');
      const remote=await res.json();if(!Array.isArray(remote))throw Error('Unexpected entries');
      const merged=new Map(bundled.map(e=>[String(e.id),e]));
      for(const entry of remote)if(entry&&typeof entry==='object'&&entry.published)merged.set(String(entry.id),entry);
      entries=[...merged.values()];renderArchive();
    }catch{ /* Bundled content remains available. */ }})();
  }

  // Copy address works in secure contexts; mailto is always available.
  $('#copy-email').addEventListener('click',async()=>{
    const button=$('#copy-email');const value=button.dataset.email;let copied=false;
    try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(value);copied=true;}}
    catch{}
    if(!copied){
      try{const input=document.createElement('textarea');input.value=value;input.style.position='fixed';input.style.left='-9999px';document.body.append(input);input.select();copied=document.execCommand('copy');input.remove();}
      catch{}
    }
    $('#copy-status').textContent=copied?'Email address copied.':'Use the email link above to compose a message.';
    button.firstChild.textContent=copied?'Copied ':'Copy email ';
    window.setTimeout(()=>{button.firstChild.textContent='Copy email ';},1800);
  });

  const progress=$('#scroll-progress');
  function updateProgress(){const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?Math.min(100,window.scrollY/max*100):0)+'%';}
  window.addEventListener('scroll',updateProgress,{passive:true});window.addEventListener('resize',updateProgress);updateProgress();
  $('#year').textContent=new Date().getFullYear();
  const heroArt=$('#hero-art');
  if(window.matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
    heroArt.addEventListener('pointermove',event=>{const r=heroArt.getBoundingClientRect();heroArt.style.setProperty('--px',((event.clientX-r.left)/r.width-.5)*18+'px');heroArt.style.setProperty('--py',((event.clientY-r.top)/r.height-.5)*18+'px');},{passive:true});
    heroArt.addEventListener('pointerleave',()=>{heroArt.style.setProperty('--px','0px');heroArt.style.setProperty('--py','0px');});
  }
})();
