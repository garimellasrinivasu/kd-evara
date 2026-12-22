/* Conversa · reusable, browser-only FAQ assistant. No dependencies or AI calls. */
(() => {
  'use strict';
  if (window.SiteChat) return;
  const scriptURL = new URL(document.currentScript.src);
  const stylesheetURL = new URL('chatbot.css', scriptURL);
  stylesheetURL.search = scriptURL.search;
  const icons = {
    spark: '<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z"/>',
    chat: '<path d="M20 11a8 8 0 0 1-8 8H5l-3 2V11a9 9 0 1 1 18 0Z"/><path d="M7 9h8M7 13h5"/>',
    arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
    send: '<path d="m5 12 7-7 7 7M12 5v15"/>',
    close: '<path d="m6 6 12 12M6 18 18 6"/>',
    expand: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
    copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 8V3H3v13h5"/>',
    reset: '<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>'
  };
  const svg = (name, size = 20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.spark}</svg>`;
  const normal = value => String(value).normalize('NFKC').toLowerCase().replace(/[’']/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const phrase = (text, key) => key && (` ${text} `).includes(` ${normal(key)} `);
  const palettes = {plum:'#783c59',ocean:'#275fa3',forest:'#286b58',ink:'#333d58'};
  const defaults = {name:'Website guide',subtitle:'Your website guide',initials:'W',greeting:'Hello! Choose a topic or ask a question about this website.',accent:palettes.plum,position:'right',contactEmail:'',faqs:[],quickTopics:[]};

  function mount(options = {}) {
    const config = {...defaults, ...options};
    const inline = Boolean(options.inline);
    const host = document.createElement('div');
    host.className = 'sitechat-host';
    const target = typeof options.target === 'string' ? document.querySelector(options.target) : options.target;
    (target || document.body).append(host);
    const shadow = host.attachShadow({mode:'open'});
    shadow.innerHTML = `<link rel="stylesheet" href="${stylesheetURL.href}">
      <div class="widget${inline ? ' embedded' : ''}" data-position="${config.position === 'left' ? 'left' : 'right'}">
        <section class="panel" aria-label="Website assistant" hidden>
          <header class="topbar"><div class="brand-avatar" aria-hidden="true"></div><div class="brand-info"><strong></strong><span></span></div><button class="icon-btn expand-btn" type="button" aria-label="Expand chat">${svg('expand',17)}</button><button class="icon-btn close-btn" type="button" aria-label="Minimize chat">${svg('close',18)}</button></header>
          <div class="view chat-view">
            <div class="chat-toolbar"><span><i></i> Website FAQ guide</span><div><button class="icon-btn export-btn" type="button" aria-label="Download conversation">${svg('download',16)}</button><button class="icon-btn reset-btn" type="button" aria-label="Start a new conversation">${svg('reset',16)}</button></div></div>
            <div class="transcript" role="log" aria-label="Chat messages" aria-live="polite" aria-relevant="additions"></div>
            <div class="flow-shortcuts" aria-label="Conversation shortcuts"><button class="menu-btn" type="button">← Main menu</button><button class="sales-btn" type="button">Talk to sales ↗</button></div>
            <form class="composer"><label class="sr-only" for="chat-input">Your message</label><input id="chat-input" type="text" placeholder="Type your question…" maxlength="500" autocomplete="off" required><button class="send-btn" type="submit" aria-label="Send message">${svg('send',20)}</button></form><div class="input-note">A website guide, not a live agent</div>
          </div>
          <div class="toast" role="status" hidden></div>
        </section>
        <button class="launcher" type="button" aria-label="Open website assistant" aria-expanded="false">${svg('chat',22)}<span></span><span class="launcher-spark">✦</span></button>
      </div>`;
    const $ = selector => shadow.querySelector(selector);
    const panel = $('.panel'), launcher = $('.launcher');
    const transcript = $('.transcript'), input = $('.composer input');
    const faqs = Array.isArray(config.faqs) ? config.faqs : [];
    const history = [];
    const timers = new Set();
    let returnFocus, toastTimer, destroyed = false, lastAnswer = null;
    $('.brand-info strong').textContent = config.name;
    $('.brand-info span').textContent = config.subtitle;
    if(config.contactPhone) {
      const phone = document.createElement('a');
      phone.href = `tel:${String(config.contactPhone).replace(/[^+0-9]/g,'')}`;
      phone.className = 'toolbar-phone';
      phone.textContent = `☎ ${config.contactPhone}`;
      $('.chat-toolbar > span').replaceChildren(phone);
    }
    const avatar = $('.brand-avatar');
    const initials = String(config.initials || config.name[0]).slice(0,2);
    avatar.textContent = initials;
    if(config.logo) {
      try {
        const logoURL = new URL(config.logo, document.baseURI);
        if(['http:','https:'].includes(logoURL.protocol)) {
          const image = document.createElement('img');
          image.src = logoURL.href;image.alt = config.name;image.className = 'brand-logo';
          image.addEventListener('error',()=>{avatar.textContent=initials;},{once:true});
          avatar.replaceChildren(image);
        }
      } catch { /* Keep initials when the configured logo URL is invalid. */ }
    }
    $('.launcher > span').textContent = `Ask ${config.name}`;
    panel.setAttribute('aria-label',`${config.name} assistant`);
    function setTheme(theme) {
      const color = palettes[theme] || theme;
      if (/^#[0-9a-f]{6}$/i.test(color)) host.style.setProperty('--sc-accent',color);
    }
    setTheme(config.accent);
    function toast(text) {
      $('.toast').textContent = text; $('.toast').hidden = false;
      clearTimeout(toastTimer); toastTimer = setTimeout(()=>{if(!destroyed) $('.toast').hidden=true;},2200);
    }
    function safeLink(link) {
      if (!link || typeof link.url !== 'string') return null;
      if(link.brochure) {
        try { const pdf=new URL(config.brochureUrl,scriptURL);if(!['http:','https:'].includes(pdf.protocol))return null;if(link.url)pdf.hash=link.url;return pdf.href; } catch{return null;}
      }
      if (link.email) return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(link.url) ? `mailto:${link.url}` : null;
      if(link.url.startsWith('tel:')) return /^tel:\+?[0-9][0-9 ()-]{5,19}$/.test(link.url) ? link.url : null;
      try { const url = new URL(link.url, link.asset ? scriptURL : document.baseURI); return ['http:','https:'].includes(url.protocol) ? url.href : null; } catch {return null;}
    }
    function anchor(link, className='resource') {
      const href = safeLink(link); if (!href) return null;
      const a = document.createElement('a');a.className=className;a.href=href;
      a.textContent=link.label || 'Learn more';
      a.insertAdjacentHTML('beforeend',svg('arrow',15));
      if(link.download) a.download=link.download;
      else if (String(link.url).startsWith('#') && !link.brochure) a.addEventListener('click',()=>{if(innerWidth<=980)close();});
      else if (!link.email && !href.startsWith('tel:')) {a.target='_blank';a.rel='noopener noreferrer';}
      return a;
    }
    function getFAQ(idOrTitle) {return faqs.find(f=>f.id===idOrTitle || normal(f.title)===normal(idOrTitle));}
    function attachChoices(article, choices=[]) {
      if(!choices.length)return;
      const actions=document.createElement('div');actions.className='answer-choices';actions.setAttribute('aria-label','Choose your next step');
      choices.forEach(choice=>{
        const option=typeof choice==='string'?{id:choice}:choice;
        const faq=getFAQ(option.id);if(!faq)return;
        const b=document.createElement('button');b.type='button';b.textContent=option.label || faq.title;b.dataset.choice=faq.id;
        if(faq.id==='site-visit')b.className='visit-choice';
        b.addEventListener('click',()=>ask(b.textContent,faq,false));actions.append(b);
      });
      if(actions.children.length)article.querySelector('.bubble').append(actions);
    }
    function addMessage(text,sender='bot',links=[],choices=[]) {
      const article=document.createElement('article');article.className=`message ${sender}`;
      const body=document.createElement('div');body.className='bubble';
      const p=document.createElement('p');p.textContent=text;body.append(p);
      const goodLinks=links.map(l=>anchor(l)).filter(Boolean);if(goodLinks.length){const list=document.createElement('div');list.className='resources';list.append(...goodLinks);body.append(list);}
      const meta=document.createElement('div');meta.className='message-meta';
      const time=new Date();meta.textContent=`${sender==='bot' ? config.name : 'You'} · ${time.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}`;
      if(sender==='bot') {const copy=document.createElement('button');copy.type='button';copy.className='copy-btn';copy.setAttribute('aria-label','Copy reply');copy.innerHTML=svg('copy',12);copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(text);toast('Reply copied');}catch{toast('Copy unavailable. Select the reply text to copy.');}});meta.append(copy);}
      article.append(body,meta);
      if(sender==='bot')attachChoices(article,choices);
      transcript.append(article);
      history.push({sender,text,links,time:time.toISOString()});
      if(history.length>80) history.shift();while(transcript.children.length>80)transcript.firstElementChild.remove();
      // Keep the beginning of each reply visible, even when it has several actions.
      transcript.scrollTop=sender==='bot'
        ? Math.max(0,article.getBoundingClientRect().top-transcript.getBoundingClientRect().top+transcript.scrollTop-14)
        : transcript.scrollHeight;
    }
    function showChat(focus=false) {
      if(!history.length){lastAnswer=getFAQ('main-menu');addMessage(config.greeting,'bot',[],config.mainChoices || config.quickTopics);}
      if(focus)input.focus({preventScroll:true});
    }
    function matchQuestion(text) {
      const query=normal(text);
      if(['menu','main menu','back','go back','other options','help','start over','restart'].includes(query))return getFAQ('main-menu');
      // Guarded administrative intents first; no fabricated payment or application details.
      const priority=Array.isArray(config.intentPriority) ? config.intentPriority : [];
      const ranked=[...priority.map(id=>faqs.find(f=>f.id===id)).filter(Boolean),...faqs.filter(f=>!priority.includes(f.id))];
      const exact=faqs.find(f=>normal(f.title)===query);
      const found=exact || ranked.find(f=>(f.keywords||[]).some(k=>phrase(query,k)));
      const guarded=['pricing','price-sheet','availability','approvals','contact','site-visit','brochure','specifications'];
      if(found && guarded.includes(found.id))return found;
      for(const choice of lastAnswer?.choices || []) {
        if(typeof choice!=='object')continue;
        if((choice.keywords || []).some(k=>phrase(query,k)))return getFAQ(choice.id);
      }
      if(found)return found;
      if(['hello','hi','hey','good morning'].some(k=>phrase(query,k)))return getFAQ('main-menu');
      if(['thank you','thanks','bye','goodbye'].some(k=>phrase(query,k)))return {text:'You’re welcome. Thanks for visiting! I’m here if you’d like to explore another topic.'};
      if(['help','menu','topics','what can you do'].some(k=>phrase(query,k)))return getFAQ('main-menu');
      return {
        text: config.fallbackText || ('I don’t have information about that question.' + (config.contactEmail
          ? `\n\nFor more information, please contact us at ${config.contactEmail}.`
          : '\n\nFor more information, please use the contact details on this website.')),
        links: Array.isArray(config.fallbackLinks) ? config.fallbackLinks : (config.contactEmail ? [{label:`Email ${config.contactEmail}`,url:config.contactEmail,email:true}] : []),
        choices: ['main-menu','contact']
      };
    }
    function ask(text,faq,focus=true) {
      const clean=String(text).trim().slice(0,500);if(!clean)return;
      showChat();addMessage(clean,'user');
      const answer=faq || matchQuestion(clean);
      lastAnswer=answer;
      addMessage(answer.text,'bot',answer.links || [],answer.choices || answer.topics || ['main-menu','site-visit']);
      if(focus)input.focus({preventScroll:true});
    }
    function open(focus=true) {returnFocus=shadow.activeElement || document.activeElement;panel.hidden=false;launcher.setAttribute('aria-expanded','true');showChat(focus);}
    function close() {if(inline){input.focus({preventScroll:true});return;}panel.hidden=true;launcher.setAttribute('aria-expanded','false');(returnFocus?.isConnected?returnFocus:launcher).focus({preventScroll:true});}
    launcher.addEventListener('click',()=>panel.hidden?open():close());
    $('.close-btn').addEventListener('click',close);
    $('.expand-btn').addEventListener('click',()=>{const expanded=panel.classList.toggle('expanded');$('.expand-btn').setAttribute('aria-label',expanded?'Restore chat size':'Expand chat');});
    $('.composer').addEventListener('submit',event=>{event.preventDefault();ask(input.value);input.value='';});
    $('.reset-btn').addEventListener('click',()=>{history.length=0;transcript.replaceChildren();input.value='';lastAnswer=null;showChat(true);toast('A fresh conversation');});
    $('.export-btn').addEventListener('click',()=>{
      if(!history.length){toast('Start a conversation first');return;}
      const content=history.map(m=>`${m.sender==='bot'?config.name:'You'} · ${m.time}\n${m.text}${m.links.length?'\n'+m.links.map(l=>`${l.label}: ${l.url}`).join('\n'):''}`).join('\n\n');
      const url=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='chat-conversation.txt';shadow.append(a);a.click();a.remove();const timer=setTimeout(()=>{URL.revokeObjectURL(url);timers.delete(timer);},1000);timers.add(timer);
    });
    shadow.addEventListener('keydown',event=>{if(event.key==='Escape'&&!panel.hidden){event.preventDefault();if(!inline)close();}});
    $('.menu-btn').addEventListener('click',()=>ask('Main menu',getFAQ('main-menu'),false));
    $('.sales-btn').addEventListener('click',()=>ask('Talk to sales',getFAQ('contact'),false));
    showChat();
    if(inline){panel.hidden=false;launcher.hidden=true;$('.close-btn').hidden=true;$('.expand-btn').hidden=true;}
    // Show the chat on page load without stealing focus or opening a phone keyboard.
    if(config.autoOpen && !inline)open(false);
    const api={open,close,setTheme,ask:text=>{if(panel.hidden)open();ask(text);},destroy:()=>{destroyed=true;clearTimeout(toastTimer);host.remove();},host};
    return api;
  }
  window.SiteChat={mount,themes:{...palettes},instance:null};
  function autoMount(){if(window.SiteChatConfig?.autoMount!==false)window.SiteChat.instance=mount(window.SiteChatConfig || {});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',autoMount,{once:true});else autoMount();
})();
