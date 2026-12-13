/* 小兔独立备份 2.3.0 · 仅使用当前酒馆的同源接口；只向独立备份目录写入。 */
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
    section{--ink:#294c42;--edge:#cee3da;--accent:#33745e;--paper:#f8fcf8;--tint:#e7f4ec;color:var(--ink);background:var(--paper);border:1px solid var(--edge);border-radius:21px;box-shadow:0 5px 22px #203f3624,0 1px 4px #203f3610;font:14px/1.55 system-ui,sans-serif;font-variant-numeric:tabular-nums;overflow:auto;max-height:72vh;max-width:100%;width:min(288px,calc(100vw - 16px));color-scheme:light}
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
    main{padding:0 12px 13px}
    #msg{white-space:pre-line;background:var(--tint);border-radius:12px;padding:9px 11px;font-size:13px;overflow-wrap:anywhere}
    aside{display:flex;gap:8px;margin:11px 0 9px}
    aside button{flex:1;background:white;border:1px solid var(--edge);font-weight:600;white-space:nowrap;padding:7px 4px}
    #copy{background:var(--accent);border-color:transparent;color:white}
    small{font-size:12px;display:block;opacity:.86}
    #receipt:not(:empty){margin-top:7px;font-size:12px;font-weight:600}
    #auto{font-size:13px;color:var(--accent);font-weight:650;margin:10px 0 3px}
    #auto.bad{color:#ad413b}
    #where{font-size:11px;line-height:1.5;overflow-wrap:anywhere;opacity:.85;user-select:text}
    #slot{border:1px solid var(--edge);background:#fff;border-radius:11px;min-width:0;flex:1;padding:5px;color:inherit;font:inherit}
    #adopt{width:100%;background:var(--tint);margin:0 0 8px;font-size:12px}
    #take{flex:0 0 38%}
    #copy{color:inherit;background:#fff;border-color:var(--edge)}
    #saveNow{color:#fff;background:var(--accent);border-color:transparent}
    aside button{font-size:13px}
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
  <div id="msg" role="status"></div><div id="auto" role="status"></div><small id="history"></small><div id="where"></div>
  <aside><button id="saveNow" type="button">立即备份</button><button type="button" id="copy">下载页面</button><button type="button" id="again">重新核对</button></aside>
  <aside><select id="slot" aria-label="要取回的独立备份"><option value="latest">最新备份</option><option value="previous">上一版</option><option value="older">上上版</option><option value="protected">替换前</option><option value="pending">待核对</option></select><button type="button" id="take">下载备份</button></aside>
  <button type="button" id="adopt" hidden>确认用当前页面更新独立备份</button>
  <small>「下载页面」取当前内容，「下载备份」取已写入的副本。可在原角色下导入成新聊天。绿勾只表示正文核对通过。</small>
  <div id="receipt" role="status"></div></main></section>`;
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
      <b>小兔独立备份 · 2.3.0</b><div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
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
      summary.textContent=enabled?'已开启 · 聊天变动时自动备份':'已关闭 · 暂停自动备份和核对';
      show.disabled=!enabled;
    }
    toggle.onchange=()=>{
      options.enabled=enabled=toggle.checked;
      if(!enabled){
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
  }
  badge.onclick=()=>fold(!expanded);
  function status(tone,title,msg,state="no"){
    panel.dataset.tone=tone;panel.dataset.state=state;
    $('#label').textContent=title;
    badge.setAttribute('aria-label','小兔独立备份，'+title);
    badge.title=title;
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
  function historyStatus(data){
    const supported=data.versions===3;
    $('#history').textContent=supported?'三版轮换已开启 · 正文变化时更新':'存储组件为旧版 · 升级后可用三版轮换';
    $('#slot option[value="older"]').disabled=!supported;
  }
  function note(t,msg,bad=false){
    if(dead||active!==t)return;
    t.problem=bad;
    $('#auto').textContent=msg;
    $('#auto').classList.toggle('bad',bad);
    $('#adopt').hidden=!t.blocked;
    if(bad&&!t.warned){fold(true);t.warned=true}
    if(!bad)t.warned=false;
    if(verified)renderVerdict();
  }
  function renderVerdict(){
    if(active?.problem)status('warn','请检查独立备份',verified,'no');
    else if(active?.working||active?.queued||!active?.ready)status('wait','正在确认备份',verified,'checking');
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
    $('#history').textContent='';
    $('#slot option[value="older"]').disabled=true;
    $('#where').textContent='rabbit-check/'+t.avatar.slice(0,-4)+'/'+t.file;
    t.waiting=!s.c.chat.length||busy();
    if(t.waiting)note(t,busy()?'生成结束后检查独立备份':'等待第一条消息');
    else void inspectBackup(t,s.c);
    return t;
  }
  async function inspectBackup(t,c){
    try{
      note(t,'正在查看已有备份…');
      // 在异步检查前固定所属角色、聊天和内容。检查期间若有新消息，优先使用队列中的新快照。
      const raw=serial(c),count=c.chat.length;
      const r=await request(t,{action:'open',raw});
      if(!dead&&active===t)historyStatus(r);
      if(!['empty','aligned','conflict'].includes(r.status))throw Error('检查结果异常');
      if(r.status==='empty'){
        if(r.rev!==null||r.count!==0)throw Error('空备份状态异常');
        if(!t.queued&&enabled&&!dead&&active===t&&chat()?.key===t.key){
          t.queued={raw,count,adopt:false,first:true};
        }
        return;
      }
      t.expected=r.rev;
      t.blocked=r.status==='conflict';
      if(t.blocked)note(t,'已有 '+r.count+' 条的备份与页面不同，已保护原副本。请先取回核对。',true);
      else note(t,'已有独立备份 · '+r.count+' 条');
    }catch(e){
      // 未获取版本时只接受首次创建或相同内容。已有不同副本时，由存储端写到待核对。
      t.expected=null;
      if(!t.queued)note(t,'查看备份失败 · '+e.message+'。请下载页面，再点「立即备份」。',true);
    }finally{
      t.ready=true;
      if(t.queued)void drain(t);
      else if(!dead&&t===active&&verified)renderVerdict();
    }
  }
  async function drain(t){
    if(!enabled||!t.ready||t.working||!t.queued)return;
    const job=t.queued;t.queued=null;t.working=true;t.inflight=job.raw;
    note(t,(job.first?'正在创建首份备份 · ':'正在写入 ')+job.count+' 条…');
    try{
      const r=await request(t,{action:job.adopt?'adopt':'write',raw:job.raw,expected:t.expected,blocked:t.blocked});
      if(!dead&&active===t)historyStatus(r);
      t.expected=r.rev;
      t.blocked=r.status==='pending';
      if(t.blocked){
        t.priorRaw=job.raw;
        note(t,'原备份 '+r.count+' 条已保护。页面 '+job.count+' 条另存于「待核对」。',true);
      }else if(r.status==='saved'&&r.count===job.count){
        t.priorRaw=job.raw;
        note(t,'独立备份已写入 · '+r.count+' 条 · '+new Date().toTimeString().slice(0,8));
      }else throw Error('未确认写入');
    }catch(e){
      t.priorRaw=null;
      note(t,'备份未确认 · '+e.message+'。请先下载页面。',true);
    }finally{
      t.working=false;t.inflight=null;
      if(t.queued)void drain(t);else if(!dead&&t===active&&verified)renderVerdict();
    }
  }
  function capture(s,adopt=false){
    if(!s||!s.c.chat.length||s.key!==active?.key)return;
    const t=active;t.engaged=true;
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
    if(name==='MESSAGE_RECEIVED'&&busy()&&['','...','…'].includes(s.c.chat.at(-1)?.mes?.trim()))return;
    if(busy()&&!['MESSAGE_RECEIVED','MESSAGE_SENT','MESSAGE_DELETED'].includes(name)){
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
    const t=active,slot=$('#slot').value;
    if(!t||t.key!==chat()?.key)return;
    try{
      const answer=await request(t,{action:'read',slot});
      if(dead||active!==t)return;
      download(answer.result,t.file);
      $('#receipt').textContent='已请求下载「'+$('#slot option[value="'+slot+'"]').textContent+'」'+(answer.result.trim().split('\n').length-1)+' 条。请到下载目录确认，再到原角色下导入为新聊天。';
    }catch(e){
      if(active===t)$('#receipt').textContent=e.message==='没有这份存档'&&['previous','older'].includes(slot)
        ?'还没有这一版，正文变化后会自动保留历史。':'取回失败 · '+e.message;
    }
  };
  $('#adopt').onclick=()=>{
    const s=chat(),t=active;
    if(!t||s?.key!==t.key||!t.blocked||busy()||t.working||t.queued||!t.ready){
      $('#receipt').textContent='请等生成和备份结束再操作。';return;
    }
    if(w.confirm('确认用当前页面的 '+s.c.chat.length+' 条作为今后的独立备份？旧副本会放进「替换前」，已有的「替换前」会被替换。酒馆原存档不会改动。'))capture(s,true);
  };
  $('#saveNow').onclick=()=>{
    const s=chat();
    if(s&&active?.waiting&&s.key===active.key)ensure(s);
    if(!s?.c.chat.length||busy()||s.key!==active?.key){$('#receipt').textContent='请在生成结束后再试。';return}
    $('#receipt').textContent='';
    if(!active.ready){
      note(active,'已收到备份请求，正在确认旧副本…');
      active.expedite?.();
    }else if(active.working){
      note(active,'正在写入，请等本次备份完成…');
    }
    active.priorRaw=null;capture(s);
  };

  function queue(delay=3200,manual=false){
    if(dead)return;
    cancel();verified=null;
    const s=chat();
    el.style.setProperty('display',s?'block':'none','important');
    if(prior!==s?.key){
      prior=s?.key;fold(false);alerted=false;$('#receipt').textContent='';
    }
    ensure(s);
    if(!s)return;
    if(!s.c.chat.length){
      status('wait','等待聊天内容','有消息后会自动检查并创建首份备份。');return;
    }
    if(busy()){
      status('wait','生成中 · 未核对','生成结束后自动核对。请先别退出。');return;
    }
    status('wait','待核对 · 先别退','正在等待写入完成。需要离开时可以先下载页面副本。');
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
    if(!second)supplement();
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
        verified=time+' 核对时，页面与酒馆存档的发言人、条数和当前正文一致。';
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
    const s=chat(),receipt=$('#receipt');
    if(!s||s.key!==prior){receipt.textContent='当前聊天已变化，请重新核对。';return}
    if(!s.c.chat.length){receipt.textContent='页面没有消息，勿覆盖原存档。';return}
    try{
      download(serial(s.c),'页面副本-'+s.c.chat.length+'条-'+Date.now()+'.jsonl');
      receipt.textContent='已请求下载 '+s.c.chat.length+' 条。请在下载目录确认文件。'+(busy()?'生成中可能只有部分正文，结束后请再备份。':'');
    }catch{receipt.textContent='下载未启动，请复制新楼层到备忘录。'}
  };
  function dispose(){
    dead=true;cancel();clearTimeout(boot);observer?.disconnect();el.remove();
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
