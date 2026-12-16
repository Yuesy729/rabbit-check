/* 小兔独立备份 2.4.1 · 仅使用当前酒馆的同源接口；只向独立备份目录写入。 */
(() => {
  'use strict';
  const w=window.parent,d=w.document,key=Symbol.for('rabbit.chat.verify.v1');
  w[key]?.();
  const el=d.createElement('div');
  el.id='rabbit-verify';
  el.style.cssText='all:initial!important;position:fixed!important;right:8px!important;top:max(14vh,env(safe-area-inset-top))!important;z-index:2147483646!important;max-width:calc(100vw - 16px)!important;pointer-events:auto!important';
  const root=el.attachShadow({mode:'open'});
  root.innerHTML=`<style>
    *{box-sizing:border-box}
    section{--ink:#294c42;--edge:#cee3da;--accent:#33745e;--paper:#f8fcf8;--tint:#e7f4ec;color:var(--ink);background:var(--paper);border:1px solid var(--edge);border-radius:21px;box-shadow:0 5px 22px #203f3624,0 1px 4px #203f3610;font:14px/1.55 system-ui,sans-serif;font-variant-numeric:tabular-nums;overflow:auto;max-height:72vh;max-width:100%;width:min(310px,calc(100vw - 16px));color-scheme:light}
    section[data-tone="warn"]{--ink:#71392f;--paper:#fffbf6;--edge:#eed5c8;--accent:#b74b46;--tint:#fbece5}
    button{appearance:none;color:inherit;background:transparent;font:inherit;border:0;cursor:pointer;touch-action:manipulation;border-radius:12px;min-height:40px;padding:6px 10px;-webkit-tap-highlight-color:transparent}
    button:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
    #badge{display:flex;align-items:center;text-align:left;gap:9px;width:100%;padding:6px 6px 6px 14px;font-weight:650}
    #badge:active .avatar{transform:scale(.95)}
    #label{flex:1;min-width:0}
    #label:before{content:'小兔独立备份';display:block;font-size:11px;font-weight:500;letter-spacing:.1em;color:var(--accent);margin-bottom:1px}
    .close{width:16px;height:16px;color:var(--accent)}
    .fold{width:50px;background:none;border:none;overflow:visible;box-shadow:none;max-height:none}
    .fold #badge{padding:0;border-radius:50%}
    .fold main,.fold #label,.fold .close{display:none}
    .avatar{position:relative;width:50px;height:50px;display:block;flex:none;filter:drop-shadow(0 1px 1px #49372d36) drop-shadow(0 2px 4px #425b461c)}
    .face{display:block;width:100%;height:100%;overflow:visible}
    .mark{position:absolute;bottom:0;right:0;width:19px;height:19px}
    .mark>*{display:none}
    [data-state="no"] .cross,[data-state="yes"] .tick,[data-state="checking"] .dots{display:block}
    [data-state="checking"] .mark{top:0;bottom:auto;right:-2px;width:25px;height:21px}
    .dots circle{animation:blink 1.15s ease-in-out infinite}
    .dots circle:nth-child(3){animation-delay:.15s}
    .dots circle:nth-child(4){animation-delay:.3s}
    @keyframes blink{0%,65%,100%{opacity:1}30%{opacity:.26}}
    @media(prefers-reduced-motion:reduce){.dots circle{animation:none}}
    #badge{touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;position:sticky;top:0;background:var(--paper);z-index:1}
    #badge:active{cursor:grabbing}
    .fold #badge{background:transparent}
    section{overscroll-behavior:contain;max-height:min(82vh,var(--available,82vh))}
    main{padding:0 14px 12px}
    .part{border-top:1px solid var(--edge);padding:10px 0}
    .line{display:flex;align-items:center;justify-content:space-between;gap:6px}
    .line strong{font-size:14px}
    small,#where,#receipt,#pageReceipt,#turn{display:block;font-size:12px;line-height:1.55;overflow-wrap:anywhere}
    small,#where{color:var(--ink);opacity:.88}
    #msg{white-space:pre-line;font-size:12px;overflow-wrap:anywhere}
    #again{min-height:34px;font-size:13px;color:var(--accent);background:var(--tint);font-weight:650;padding:5px 10px}
    aside{display:flex;gap:8px;margin:8px 0 5px}
    aside button,#take,#adopt{flex:1;background:white;border:1px solid var(--edge);font-weight:600;font-size:13px;padding:7px 4px}
    #saveNow,#take{background:var(--accent);border-color:transparent;color:white}
    #take,#adopt{width:100%;margin:7px 0 0}
    #adopt{background:var(--tint)}
    #auto{font-size:13px;color:var(--accent);font-weight:650;margin:3px 0}
    #turn:not(:empty),#pageReceipt:not(:empty),#receipt:not(:empty){margin-top:6px;padding:7px 9px;background:var(--tint);border-radius:9px}
    #auto.bad{color:#ad413b}
    #slot{display:block;box-sizing:border-box;width:100%;background:#fff;color:inherit;font:inherit;min-height:40px;border:1px solid var(--edge);border-radius:10px;padding:6px 8px;margin:7px 0 5px}
    #version{font-size:12px;font-weight:650;color:var(--accent);margin-top:4px}
    details{font-size:12px}
    summary{cursor:pointer;color:var(--accent);padding:4px 0}
    #where{user-select:text;margin:4px 0}
    [hidden]{display:none!important}
  </style><section class="fold" data-state="no"><button type="button" id="badge" aria-expanded="false" aria-controls="details">
  <span id="label"></span><svg class="close" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 10 5-5 5 5" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"/></svg>
  <span class="avatar" aria-hidden="true">
    <svg class="face" viewBox="0 0 64 64" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <defs>
        <linearGradient id="fur" x1="0" y1="0" x2=".18" y2="1"><stop stop-color="#fffdfa"/><stop offset=".74" stop-color="#fffaf0"/><stop offset="1" stop-color="#fae6d4"/></linearGradient>
        <path id="bun" d="M19 24C13 15 12 4 17 2.9 22 1.6 26.4 10.3 28.4 20.8Q31 20.4 34 20.8C36.3 9.9 41.9.3 47 3.5 52.8 7 46.7 19 43.4 24 51 27.4 55.6 34.6 55.5 42.2 55.4 53.7 44 58.5 30.4 58.5 17 58.5 5.8 53 6.2 42 6.5 33.8 11.2 27.3 19 24Z"/>
      </defs>
      <use href="#bun" stroke="#fffef8" stroke-width="5.4"/>
      <use href="#bun" fill="url(#fur)" stroke="#765547" stroke-width="2.1"/>
      <path d="M21.1 20.3C18.4 15.7 16.8 8.3 18.5 8S23.6 15 24.4 19.4Q24.5 21.7 21.1 20.3M38 19.8C39.1 14.8 43.2 7.4 45 8.1S44.4 16 41.3 20.7Q39.5 21.5 38 19.8" fill="#f6adac"/>
      <g fill="#f6afa6"><ellipse cx="14.8" cy="44.1" rx="5.2" ry="3.2"/><ellipse cx="46.7" cy="44.1" rx="5.2" ry="3.2"/></g>
      <path d="M13 43.5l-.6 1.1m3.3-1.1-.6 1.1m30-1.1-.6 1.1m3.5-1.1-.6 1.1" stroke="#fff3da" stroke-width="1.1"/>
      <g fill="#50372f"><ellipse cx="20" cy="38.9" rx="2.55" ry="3.35"/><ellipse cx="40.8" cy="38.9" rx="2.55" ry="3.35"/></g>
      <g fill="#fff"><circle cx="19.3" cy="37.8" r=".94"/><circle cx="40.1" cy="37.8" r=".94"/></g>
      <path d="M26.8 43.2q1.3 2.6 3.6-.3 2.3 2.9 3.6.3M30.4 42v1" stroke="#714c42" stroke-width="1.65"/>
      <path d="M28.6 41.3q0-1 1.8-1t1.8 1l-1.8 1.5z" fill="#b96c64"/>
      <path d="M16 55Q27 59 40 56L41 61Q28 64 16 60Z" fill="#97d3b5" stroke="#557e68" stroke-width="1.6"/>
      <path d="M14.1 56.7c-1.3-6.9 9.4-7.8 10.5-1.4s-9.3 7.3-10.5 1.4ZM34 56.3c.8-6.7 10.6-6.4 10.5.4s-11.3 6.5-10.5-.4Z" fill="#fff9ef" stroke="#85614f" stroke-width="1.65"/>
      <g transform="translate(14 26) rotate(-24)">
        <path d="M0 0Q-2-9-9-7-9 0 0 0Q0-8 6-9 9-2 0 0" stroke="#527d5c" stroke-width="1.3" fill="#91c994"/>
        <path d="M0 2Q-7 4-5-1-4-3-2-2-3-7 1-6 4-6 3-3 8-3 6 1 5 3 3 2 4 7 0 6-3 6-3 3Z" fill="#fffdfa" stroke="#977853" stroke-width="1.1"/>
        <circle cy="0" r="2.2" fill="#ffca59"/>
      </g>
    </svg>
    <svg class="mark" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round">
      <g class="cross"><circle cx="12" cy="12" r="10.8" fill="#e46362" stroke-width="2.2"/><path d="m8 8 8 8m0-8-8 8" stroke-width="3.1"/></g>
      <g class="tick"><circle cx="12" cy="12" r="10.8" fill="#32936b" stroke-width="2.2"/><path d="m6.8 12.2 3.6 3.7 7.1-8" stroke-width="3.1"/></g>
      <g class="dots" fill="#326e5e" stroke="none"><path d="M7 2h10a8 8 0 0 1 0 16h-6l-6 4 1-4A8 8 0 0 1 7 2Z" fill="#f0fff8" stroke="#588e7c" stroke-width="1.6"/><circle cx="6" cy="10" r="1.7"/><circle cx="12" cy="10" r="1.7"/><circle cx="18" cy="10" r="1.7"/></g>
    </svg>
  </span></button><main id="details">
  <div class="part">
    <div class="line"><strong>页面与酒馆原存档</strong><button id="again" type="button">重新核对</button></div>
    <div id="msg" role="status"></div>
    <small>如有冲突，也会复查小兔最新备份。不会下载或替换文件。</small>
  </div>
  <div class="part">
    <div class="line"><strong>当前页面</strong><small id="history"></small></div>
    <div id="auto" role="status"></div><div id="turn" role="status"></div>
    <aside><button id="saveNow" type="button">立即备份</button><button type="button" id="copy">下载页面</button></aside>
    <div id="pageReceipt" role="status"></div>
    <small>备份到小兔，或把页面下载到本机。<br>两个按钮都取当前聊天，和下方选择无关。</small>
    <button type="button" id="adopt" hidden>确认用当前页面更新独立备份</button>
  </div>
  <div class="part">
    <label for="slot"><strong>选择要下载的小兔备份</strong></label>
    <select id="slot"><option value="latest">最新备份</option><option value="previous">上一版</option><option value="older">上上版</option><option value="protected">替换前</option><option value="pending">待核对</option></select>
    <small id="why"></small><div id="version" role="status"></div>
    <button type="button" id="take">下载最新备份</button>
    <div id="receipt" role="status"></div>
  </div>
  <details><summary>备份位置与恢复方法</summary>
    <div id="where"></div><small>下载后，在原角色下导入为新聊天。先确认剧情完整，再处理旧聊天。<br>按住小兔拖动，轻点收起或展开。</small>
  </details></main></section>`;
  const $=s=>root.querySelector(s),panel=$('section'),badge=$('#badge');
  const get=()=>{try{return w.SillyTavern?.getContext?.()}catch{return null}};
  let rev=0,timer,boot,ctrl,observer,dead=false,prior='',expanded=false,alerted=false;
  const clear=[];
  let enabled=true;
  function mountControls(c){
    const box=d.createElement('div');
    box.id='rabbit-check-settings';
    box.className='inline-drawer';
    box.innerHTML=`<div class="inline-drawer-toggle inline-drawer-header">
      <b>小兔独立备份 · 2.4.1</b><div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
    </div>
    <div class="inline-drawer-content">
      <label class="checkbox_label"><input type="checkbox" id="rabbit-check-enable">启用小兔备份与核对</label>
      <small id="rabbit-check-state" role="status"></small>
      <button type="button" class="menu_button" style="width:100%;margin:8px 0">打开当前单聊的备份面板</button>
      <small>副本按角色、聊天分开保存在酒馆账号的 rabbit-check 文件夹。关闭后已有备份仍会保留。</small>
    </div>`;
    const toggle=box.querySelector('input'),summary=box.querySelector('small'),show=box.querySelector('button');
    const options=c.extensionSettings.rabbitCheck??={};
    enabled=toggle.checked=options.enabled!==false;
    function update(){
      summary.textContent=enabled?'已开启 · 每轮回复后备份，按住小兔可拖动':'已关闭 · 暂停自动备份和核对';
      show.disabled=!enabled;
    }
    toggle.onchange=()=>{
      options.enabled=enabled=toggle.checked;
      if(!enabled){
        cancelReview(active);
        if(active)active.queued=null;
        active=null;prior='';fold(false);
      }
      update();queue();
      c.saveSettingsDebounced();
    };
    show.onclick=()=>{
      if(!chat()){summary.textContent='请先打开一段单人聊天。';return}
      update();fold(true);
    };
    update();
    const parent=d.querySelector('#extensions_settings2')||d.querySelector('#extensions_settings');
    parent?.prepend(box);
    clear.push(()=>box.remove());
  }
  function chat(){
    if(!enabled)return;
    const c=get();
    if(!c||c.groupId!=null&&c.groupId!==''||c.characterId==null||!Array.isArray(c.chat)||d.querySelector('#chat .welcomePanel'))return;
    const av=c.characters?.[c.characterId]?.avatar,id=c.chatId||c.getCurrentChatId?.();
    if(!av||!id||typeof av!=='string'||typeof id!=='string'||/[\/\\\0]/.test(av+id))return;
    return {c,av,file:id+'.jsonl',key:JSON.stringify([av,id])};
  }
  function fold(open){
    expanded=open;panel.classList.toggle('fold',!open);badge.setAttribute('aria-expanded',String(open));
    panel.scrollTop=0;
    position();
    if(open)preview();
    else resetPreview();
  }
  const posKey='rabbit-check.position.v1';
  let point=null,drag=null,ignoreClick=false;
  try{
    const saved=JSON.parse(w.localStorage.getItem(posKey));
    if(Number.isFinite(saved?.x)&&Number.isFinite(saved?.y))point=saved;
  }catch{}
  function position(){
    if(dead||!el.isConnected)return;
    const v=w.visualViewport, width=v?.width||w.innerWidth,height=v?.height||w.innerHeight;
    const clamp=(x,max)=>Math.max(8,Math.min(x,max-8));
    const left=v?.offsetLeft||0,top=v?.offsetTop||0;
    panel.style.setProperty('--available',Math.max(60,height-16)+'px');
    panel.style.maxWidth=Math.max(50,width-16)+'px';
    const pw=panel.offsetWidth,ph=panel.offsetHeight;
    // 记住收起时的小兔锚点，展开只临时平移面板，不改动它。
    const x=(point?.x??1)*(width-50),y=(point?.y??.14)*(height-50);
    el.style.setProperty('right','auto','important');
    el.style.setProperty('left',(left+clamp(x-(pw-50)+(expanded?7:0),width-pw))+'px','important');
    el.style.setProperty('top',(top+clamp(y-(expanded?7:0),height-ph))+'px','important');
  }
  badge.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    ignoreClick=false;
    const box=badge.querySelector('.avatar').getBoundingClientRect();
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,left:box.left,top:box.top,moved:false};
    badge.setPointerCapture(e.pointerId);
  };
  badge.onpointermove=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.moved&&Math.hypot(dx,dy)<7)return;
    drag.moved=ignoreClick=true;
    const v=w.visualViewport;
    const ratio=(n,size)=>Math.max(0,Math.min(1,n/Math.max(1,size-50)));
    point={x:ratio(drag.left+dx-(v?.offsetLeft||0),v?.width||w.innerWidth),
           y:ratio(drag.top+dy-(v?.offsetTop||0),v?.height||w.innerHeight)};
    position();
  };
  badge.onpointerup=badge.onpointercancel=badge.onlostpointercapture=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    if(drag.moved)try{w.localStorage.setItem(posKey,JSON.stringify(point))}catch{}
    drag=null;
  };
  badge.onclick=e=>{
    if(ignoreClick&&e.detail){ignoreClick=false;return}
    fold(!expanded);
  };
  const resize=new w.ResizeObserver(position);
  resize.observe(panel);
  const viewport=w.visualViewport;
  w.addEventListener('resize',position);
  viewport?.addEventListener('resize',position);
  viewport?.addEventListener('scroll',position);
  clear.push(()=>{
    resize.disconnect();w.removeEventListener('resize',position);
    viewport?.removeEventListener('resize',position);
    viewport?.removeEventListener('scroll',position);
  });
  function status(tone,title,msg,state="no"){
    panel.dataset.tone=tone;panel.dataset.state=state;
    $('#label').textContent=title;
    badge.setAttribute('aria-label','小兔独立备份，'+title);
    badge.title=title+' · 拖动小兔调整位置';
    $('#msg').textContent=msg;
    if(tone==='warn'&&!alerted){fold(true);alerted=true}
    if(tone==='ok')alerted=false;
  }
  function cancel(){rev++;clearTimeout(timer);ctrl?.abort();ctrl=null}
  const busy=()=>d.body.dataset.generating==='true';
  // 网络任务使用不可变的角色、文件名和 JSONL 快照。异步回调不再从可能已切换的 chat 数组取数据。
  const endpoint='/api/plugins/rabbit-check/sync';
  let active=null, verified=null;
  function serial(c){
    const h={chat_metadata:c.chatMetadata??{},user_name:'unused',character_name:'unused'};
    return [h,...c.chat].map(x=>JSON.stringify(x)).join('\n');
  }
  function target(s){
    return {key:s.key,avatar:s.av,file:s.file,headers:s.c.getRequestHeaders()};
  }
  // abort 只通知传输层。独立计时同时覆盖请求和读取响应，迟到的结果不再更新界面或版本号。
  async function request(t,data,ctl=new w.AbortController()){
    const opening=data.action==='open',original=data.slot==='original';
    const limit=opening?6000:original?8500:20000;
    let timerId,fastTimer;
    const deadline=new Promise((_,reject)=>{
      const expire=()=>{
        reject(Error('请求超时'));
        ctl.abort();
      };
      timerId=w.setTimeout(expire,limit);
      if(opening)t.expedite=()=>{
        if(!fastTimer)fastTimer=w.setTimeout(expire,900);
      };
    });
    async function send(){
      const r=await w.fetch(endpoint,{method:'POST',mode:'same-origin',redirect:'error',cache:'no-store',
        headers:t.headers,signal:ctl.signal,body:JSON.stringify({avatar:t.avatar,file:t.file,...data})});
      if(!r.ok)throw Error(({404:data.action==='read'?'没有这份存档':'未连接小兔存储，请检查服务端插件并重启酒馆',413:'文件超过容量限制',422:'聊天数据不完整',507:'手机空间不足'})[r.status]||'HTTP '+r.status);
      const j=await r.json();
      if(data.action==='read'?typeof j?.result!=='string':!['empty','saved','aligned','conflict','pending'].includes(j?.status))throw Error('响应异常');
      return j;
    }
    try{return await Promise.race([send(),deadline])}
    finally{
      w.clearTimeout(timerId);w.clearTimeout(fastTimer);
      if(opening)t.expedite=null;
    }
  }
  const choices={
    latest:['最新备份','小兔最近保存的版本。找回丢失的楼层时，先看这份。'],
    previous:['上一版','日常对话中，比最新备份少一问一答。'],
    older:['上上版','再往前一份。三版轮换时，最早的这一份会被覆盖。'],
    protected:['替换前','删楼后条数减少或确认替换前的旧备份。单独留一份，下次触发时更新。'],
    pending:['待核对','发生冲突后另存的页面内容。单独留一份，不覆盖最新备份。']
  };
  let reading=null;
  function resetPreview(){
    reading?.abort();reading=null;
    $('#version').textContent='';
  }
  function describe(){
    const [name,why]=choices[$('#slot').value];
    $('#why').textContent=why;
    $('#take').textContent='下载「'+name+'」';
  }
  function info(raw){
    const text=raw.trimEnd();
    let count=0;
    for(let i=text.indexOf('\n');i>=0;i=text.indexOf('\n',i+1))count++;
    let time='';
    try{
      const last=JSON.parse(text.slice(text.lastIndexOf('\n')+1));
      const date=new Date(last.send_date);
      if(last.send_date&&Number.isFinite(date.getTime()))time=date.toLocaleString('zh-CN',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false});
    }catch{}
    return {count,time};
  }
  async function preview(){
    resetPreview();describe();
    const t=active,slot=$('#slot').value;
    if(!expanded||!t||dead)return;
    if(!t.ready||t.working||t.queued){
      $('#version').textContent='等待备份检查完成…';return;
    }
    const controller=reading=new w.AbortController();
    $('#version').textContent='正在读取版本信息…';
    try{
      const answer=await request(t,{action:'read',slot},controller);
      if(reading!==controller||t!==active||dead)return;
      const {count,time}=info(answer.result);
      $('#version').textContent=count+' 条'+(time?' · 末条消息 '+time:'');
    }catch(e){
      if(reading!==controller||t!==active||dead)return;
      $('#version').textContent=e.message==='没有这份存档'?'这段聊天还没有这一版。':'暂时无法预览，可尝试下载。';
    }finally{if(reading===controller)reading=null}
  }
  $('#slot').onchange=()=>{$('#receipt').textContent='';preview()};
  function historyStatus(data){
    const supported=data.versions===3;
    $('#history').textContent=supported?'一问一答 · 三版轮换':'旧存储 · 请升级';
    $('#slot option[value="older"]').disabled=!supported;
  }
  function note(t,msg,bad=false){
    if(dead||active!==t)return;
    t.problem=bad;
    $('#auto').textContent=msg;
    $('#auto').classList.toggle('bad',bad);
    $('#adopt').hidden=!t.blocked||!bad;
    if(bad&&!t.warned){fold(true);t.warned=true}
    if(!bad)t.warned=false;
    if(verified)renderVerdict();
  }
  function renderVerdict(){
    if(active?.problem)status('warn','请检查独立备份',verified,'no');
    else if(active?.blocked||active?.working||active?.queued||!active?.ready)status('wait','正在确认备份',verified,'checking');
    else status('ok','正文一致 · '+(chat()?.c.chat.length??0)+' 条',verified,'yes');
  }
  function ensure(s){
    if(!s){active=null;return}
    if(active?.key===s.key){
      if(active.waiting&&s.c.chat.length&&!busy()){
        active.waiting=false;
        void inspectBackup(active,s.c);
      }
      return active;
    }
    const t=active={...target(s),expected:null,blocked:false,engaged:false,working:false,
      ready:false,queued:null,priorRaw:null};
    $('#slot').value='latest';
    $('#history').textContent='每轮对话自动备份';
    $('#auto').textContent='';$('#turn').textContent='';
    $('#adopt').hidden=true;describe();
    $('#slot option[value="older"]').disabled=true;
    $('#where').textContent='rabbit-check/'+t.avatar.slice(0,-4)+'/'+t.file;
    t.waiting=!s.c.chat.length||busy();
    if(t.waiting)note(t,busy()?'生成结束后检查独立备份':'等待第一条消息');
    else void inspectBackup(t,s.c);
    return t;
  }
  // 只读复查。酒馆原存档通过核对，仍不能证明页面与小兔的最新副本一致。
  function aligned(r,count){
    return r.status==='aligned'&&r.count===count&&typeof r.rev==='string'&&!!r.rev;
  }
  function resumeBackup(t,r,raw){
    t.expected=r.rev;
    t.blocked=false;
    t.retryOpen=false;
    t.priorRaw=raw;
    note(t,'已复核 · 最新备份与页面正文一致 · '+r.count+' 条');
  }
  function cancelReview(t){
    if(!t)return;
    clearTimeout(t.reviewTimer);
    t.review?.abort();
    t.review=null;
  }
  function scheduleReview(t,delay=800){
    if(!t||dead||active!==t||!t.ready||(!t.blocked&&!t.retryOpen)||t.working||t.queued||busy()||t.review)return;
    clearTimeout(t.reviewTimer);
    const version=rev;
    t.reviewTimer=setTimeout(async()=>{
      const current=()=>!dead&&enabled&&active===t&&version===rev&&!busy()&&!t.working&&!t.queued;
      if(!current())return;
      const s=chat();
      if(s?.key!==t.key||!s.c.chat.length)return;
      const ctl=t.review=new w.AbortController();
      try{
        const raw=serial(s.c),count=s.c.chat.length;
        const r=await request(target(s),{action:'open',raw},ctl);
        if(!current()||t.review!==ctl)return;
        const now=chat();
        if(now?.key!==t.key)return;
        // 即使其他扩展静默修改了消息，也不能用过期的结果解除保护。
        if(aligned(r,count)&&!compare(raw,now.c)){
          resumeBackup(t,r,raw);
          if(expanded)preview();
        }else if(t.blocked)note(t,t.conflictMessage,true);
      }catch(e){
        if(current()&&t.review===ctl&&t.blocked)note(t,t.conflictMessage+' 复核失败 · '+e.message,true);
      }finally{if(t.review===ctl)t.review=null}
    },delay);
  }
  async function inspectBackup(t,c){
    try{
      note(t,'正在查看已有备份…');
      // 在异步检查前固定所属角色、聊天和内容。检查期间若有新消息，优先使用队列中的新快照。
      const raw=serial(c),count=c.chat.length;
      const canStart=complete(c.chat);
      // 重进时若仅多了尚未回复的用户消息，核对已完成的前缀。只读，绝不把截短的数据写入备份。
      let end=count;
      while(end>0&&!complete(c.chat,end))end--;
      let r=await request(t,{action:'open',raw});
      if(r.status==='conflict'&&end>0&&end<count&&r.count===end){
        const check=await request(t,{action:'open',raw:raw.split('\n',end+1).join('\n')});
        if(check.status==='aligned'&&check.rev===r.rev)r=check;
      }
      if(!dead&&active===t)historyStatus(r);
      if(!['empty','aligned','conflict'].includes(r.status))throw Error('检查结果异常');
      if(r.status==='empty'){
        if(r.rev!==null||r.count!==0)throw Error('空备份状态异常');
        if(!t.queued&&canStart&&enabled&&!dead&&active===t&&chat()?.key===t.key){
          t.queued={raw,count,adopt:false,first:true};
        }else if(!t.queued&&!canStart)note(t,'等 AI 回复后创建首份备份');
        return;
      }
      t.expected=r.rev;
      t.blocked=r.status==='conflict';
      if(t.blocked){
        t.conflictCount=r.count;
        t.conflictMessage='已有 '+r.count+' 条的备份与页面不同，已保护原副本。请先取回核对。';
        note(t,'等待聊天加载完成，再复核独立备份…');
      }
      else note(t,'已有独立备份 · '+r.count+' 条');
    }catch(e){
      // 未获取版本时只接受首次创建或相同内容。已有不同副本时，由存储端写到待核对。
      t.expected=null;t.retryOpen=true;
      if(!t.queued)note(t,'查看备份失败 · '+e.message+'。请下载页面，再点「立即备份」。',true);
    }finally{
      t.ready=true;
      if(t.blocked)scheduleReview(t);
      if(active===t&&expanded&&!t.queued)preview();
      if(t.queued)void drain(t);
      else if(!dead&&t===active&&verified)renderVerdict();
    }
  }
  async function drain(t){
    if(!enabled||!t.ready||t.working||!t.queued)return;
    cancelReview(t);
    const job=t.queued;t.queued=null;t.working=true;t.inflight=job.raw;
    if(t===active&&expanded){resetPreview();$('#version').textContent='正在更新备份…'}
    note(t,(job.first?'正在创建首份备份 · ':'正在写入 ')+job.count+' 条…');
    try{
      // 加载期间若消息已补齐，先按原文复查，避免把无关的附加字段写进待核对。
      if(!job.adopt&&t.blocked&&job.count===t.conflictCount&&active===t&&!dead&&!busy()){
        const probe=await request({...t},{action:'open',raw:job.raw}).catch(()=>null);
        if(probe&&aligned(probe,job.count)){
          const now=chat();
          if(!dead&&active===t&&now?.key===t.key&&!busy()&&!compare(job.raw,now.c)){
            resumeBackup(t,probe,job.raw);
            return;
          }
        }
      }
      if(!enabled)return;
      const wasBlocked=t.blocked;
      const r=await request(t,{action:job.adopt?'adopt':'write',raw:job.raw,expected:t.expected,blocked:t.blocked});
      if(!dead&&active===t)historyStatus(r);
      t.expected=r.rev;
      t.retryOpen=false;
      t.blocked=r.status==='pending';
      if(t.blocked){
        t.priorRaw=job.raw;
        t.conflictCount=r.count;
        t.conflictMessage='原备份 '+r.count+' 条已保护。页面 '+job.count+' 条另存于「待核对」。';
        // 版本变化也可能只是附加字段更新。同条数时先复核，再决定是否提醒。
        if(!wasBlocked&&r.count===job.count&&!busy())note(t,'页面已另存，正在复核最新备份…');
        else note(t,t.conflictMessage,true);
      }else if(r.status==='saved'&&r.count===job.count){
        t.priorRaw=job.raw;
        note(t,'独立备份已写入 · '+r.count+' 条 · '+new Date().toTimeString().slice(0,8));
      }else throw Error('未确认写入');
    }catch(e){
      t.priorRaw=null;
      note(t,'备份未确认 · '+e.message+'。请先下载页面。',true);
    }finally{
      t.working=false;t.inflight=null;
      if(t.blocked&&job.count===t.conflictCount)scheduleReview(t,0);
      if(active===t&&expanded&&!t.queued)preview();
      if(t.queued)void drain(t);else if(!dead&&t===active&&verified)renderVerdict();
    }
  }
  // 统一拦住发言、生成占位、切后台和核对补存等路径，手动保存和冲突确认除外。
  function complete(rows,end=rows.length){
    const last=rows[end-1];
    return !!last&&!last.is_user&&!['','...','…'].includes(last.mes?.trim()??'');
  }
  function turnStatus(s){
    $('#turn').textContent=!s.c.chat.length?'':busy()?'AI 生成中，结束后再备份。':
      !complete(s.c.chat)?'等 AI 回复后再自动备份。想保留当前内容，可先下载页面。':'';
  }
  function capture(s,adopt=false,manual=false){
    if(!s||!s.c.chat.length||s.key!==active?.key)return;
    const t=active;t.engaged=true;
    if(!adopt&&!manual&&(busy()||!complete(s.c.chat)))return;
    try{
      const raw=serial(s.c);
      if(!adopt&&(t.queued?raw===t.queued.raw:t.working?raw===t.inflight:raw===t.priorRaw))return;
      t.queued={raw,adopt,count:s.c.chat.length};
      void drain(t);
    }catch{note(t,'无法生成副本，请先复制最新楼层。',true)}
  }
  function changed(name,type){
    if(dead)return;
    const s=chat();
    if(!s||active?.key!==s.key)return;
    if(type==='first_message'||type==='quiet'||type==='impersonate')return;
    if(name==='MESSAGE_SENT'||busy()){
      active.engaged=true;return;
    }
    capture(s);
  }
  function supplement(){
    if(dead||!active?.engaged||busy())return;
    capture(chat());
  }
  function onHidden(){if(d.visibilityState==='hidden')supplement()}
  function download(raw,file){
    const u=w.URL.createObjectURL(new w.Blob([raw],{type:'application/octet-stream'}));
    const a=d.createElement('a');a.href=u;a.download=file;
    a.style.display='none';d.body.append(a);a.click();a.remove();
    w.setTimeout(()=>w.URL.revokeObjectURL(u),60000);
  }
  $('#take').onclick=async()=>{
    const t=active,slot=$('#slot').value,label=choices[slot][0];
    if(!t||t.key!==chat()?.key||t.downloading)return;
    t.downloading=true;
    $('#receipt').textContent='正在取回「'+label+'」…';
    try{
      const answer=await request(t,{action:'read',slot});
      if(dead||active!==t||t.key!==chat()?.key)return;
      const {count}=info(answer.result);
      const title=Array.from(t.file.slice(0,-6)).slice(0,45).join('');
      download(answer.result,label+'-'+count+'条-'+title+'.jsonl');
      $('#receipt').textContent='已请求下载「'+label+'」'+count+' 条，请在下载目录确认。';
    }catch(e){
      if(active===t)$('#receipt').textContent=e.message==='没有这份存档'
        ?'还没有「'+label+'」，未下载。':'取回失败 · '+e.message;
    }finally{t.downloading=false}
  };
  $('#adopt').onclick=()=>{
    const s=chat(),t=active;
    if(!t||s?.key!==t.key||!t.blocked||busy()||t.working||t.queued||!t.ready){
      $('#pageReceipt').textContent='请等生成和备份结束再操作。';return;
    }
    if(w.confirm('确认用当前页面的 '+s.c.chat.length+' 条作为今后的独立备份？旧副本会放进「替换前」，已有的「替换前」会被替换。酒馆原存档不会改动。'))capture(s,true);
  };
  $('#saveNow').onclick=()=>{
    const s=chat();
    if(s&&active?.waiting&&s.key===active.key)ensure(s);
    if(!s?.c.chat.length||busy()||s.key!==active?.key){$('#pageReceipt').textContent='请在生成结束后再试。';return}
    $('#pageReceipt').textContent='';
    if(!complete(s.c.chat)&&!w.confirm('这一轮还没有 AI 回复。现在保存会单独占用一版，仍要备份吗？'))return;
    if(!active.ready){
      note(active,'已收到备份请求，正在确认旧副本…');
      active.expedite?.();
    }else if(active.working){
      note(active,'正在写入，请等本次备份完成…');
    }
    active.priorRaw=null;capture(s,false,true);
  };

  function queue(delay=3200,manual=false){
    if(dead)return;
    cancelReview(active);cancel();verified=null;
    const s=chat();
    el.style.setProperty('display',s?'block':'none','important');
    if(prior!==s?.key){
      prior=s?.key;fold(false);alerted=false;$('#receipt').textContent='';$('#pageReceipt').textContent='';
    }
    ensure(s);
    if(!s)return;
    turnStatus(s);
    if(!s.c.chat.length){
      status('wait','等待聊天内容','有消息后会自动检查并创建首份备份。');return;
    }
    if(busy()){
      status('wait','生成中 · 未核对','生成结束后自动核对。请先别退出。');return;
    }
    status('wait','待核对 · 先别退','正在等待写入完成。需要离开时可以先下载页面副本。');
    scheduleReview(active,manual?0:800);
    const v=rev;
    timer=setTimeout(()=>verify(v,s.key,manual?1:0),delay);
  }
  function compare(raw,c){
    const lines=raw.trim().split('\n').filter(x=>x.trim());
    if(!lines.length)throw Error();
    const h=JSON.parse(lines[0]);
    if(!h||typeof h!=='object'||'mes' in h||!('chat_metadata' in h||'user_name' in h||'character_name' in h))throw Error();
    const a=c.chat, n=lines.length-1;
    let diff=-1;
    for(let i=0;i<n;i++){
      const m=JSON.parse(lines[i+1]),p=a[i];
      if(typeof m?.mes!=='string')throw Error();
      if(diff<0&&(!p||p.mes!==m.mes||p.name!==m.name||!!p.is_user!==!!m.is_user))diff=i;
    }
    if(diff<0&&a.length>n)diff=n;
    const lock=h.chat_metadata?.integrity,local=c.chatMetadata?.integrity;
    const detail='页面 '+a.length+' 条，存档 '+n+' 条。';
    if(lock&&local&&lock!==local)return detail+'校验标识不同，勿强制覆盖。';
    if(diff>=0)return detail+'第 '+(diff+1)+' 条起不同。';
    return '';
  }
  async function verify(v,k,second){
    if(dead||rev!==v)return;
    const s=chat();if(!s||s.key!==k||busy())return queue();
    if(!second){supplement();scheduleReview(active,0)}
    const ctl=ctrl=new w.AbortController();
    let reason='',title='未能核对';
    try{
      status('wait','核对中 · 先别退','正在读取酒馆当前存档。','checking');
      const data=await request(target(s),{action:'read',slot:'original'},ctl);
      if(dead||v!==rev)return;
      const active=chat();
      if(!active||active.key!==k||busy())return queue();
      if(typeof data?.result!=='string')throw Error();
      historyStatus(data);
      reason=compare(data.result,active.c);
      if(!reason){
        const time=new Date().toTimeString().slice(0,8);
        verified=time+' 核对通过，发言人、条数、正文一致。';
        renderVerdict();
        return;
      }
      title='正文或校验有差异';
    }catch(e){reason='读取原存档失败 · '+e.message+'。'}
    finally{if(ctrl===ctl)ctrl=null}
    if(dead||rev!==v)return;
    if(!second){
      status('wait','未确认 · 先别退',reason+'稍后自动再查一次。可先点「下载页面」。');
      timer=setTimeout(()=>verify(v,k,1),4500);return;
    }
    status('warn','先别退出 · 请备份',title+'。'+reason+'\n请暂停发送、切换或刷新。先点「下载页面」，确认下载后再核对。');
  }
  $('#again').onclick=()=>queue(0,true);
  $('#copy').onclick=()=>{
    const s=chat(),receipt=$('#pageReceipt');
    if(!s||s.key!==prior){receipt.textContent='当前聊天已变化，请重新核对。';return}
    if(!s.c.chat.length){receipt.textContent='页面没有消息，勿覆盖原存档。';return}
    try{
      download(serial(s.c),'页面副本-'+s.c.chat.length+'条-'+Date.now()+'.jsonl');
      receipt.textContent='已请求下载页面副本 · '+s.c.chat.length+' 条。请在下载目录确认文件。'+(busy()?'生成中可能只有部分正文，结束后请再备份。':'');
    }catch{receipt.textContent='下载未启动，请复制新楼层到备忘录。'}
  };
  function dispose(){
    dead=true;cancelReview(active);resetPreview();cancel();clearTimeout(boot);observer?.disconnect();el.remove();
    for(const off of clear)try{off()}catch{}
    w.removeEventListener('pagehide',hide);d.removeEventListener('visibilitychange',onHidden);
    if(w[key]===dispose)delete w[key];
  }
  function hide(e){supplement();if(!e.persisted)dispose()}
  function init(n=0){
    if(dead)return;
    const c=get();
    if(!c?.eventSource||!c.eventTypes||!c.extensionSettings||!d.body){
      if(n<120)boot=setTimeout(()=>init(n+1),250);return;
    }
    el.style.setProperty('display','none','important');d.body.append(el);
    mountControls(c);
    const bus=c.eventSource;
    for(const name of ['CHAT_CHANGED','CHAT_LOADED','MESSAGE_SENT','MESSAGE_RECEIVED','MESSAGE_DELETED','MESSAGE_EDITED','MESSAGE_UPDATED','MESSAGE_SWIPED','MESSAGE_SWIPE_DELETED','GENERATION_ENDED','GENERATION_STOPPED']){
      const type=c.eventTypes[name];if(!type)continue;
      const f=(_id,type)=>{
        if(dead)return;
        try{
          if(name==='CHAT_CHANGED'||name==='CHAT_LOADED'){queue();return}
          const before=active?.key;
          queue();
          if(before===active?.key)changed(name,type);
        }catch(e){console.warn('[小兔独立备份] 事件处理失败',e)}
      };
      bus.on(type,f);clear.push(()=>bus.removeListener(type,f));
    }
    observer=new w.MutationObserver(()=>{queue();if(!busy())supplement()});
    observer.observe(d.body,{attributes:true,attributeFilter:['data-generating']});
    queue();
  }
  w[key]=dispose;
  w.addEventListener('pagehide',hide);d.addEventListener('visibilitychange',onHidden);
  init();
})();
