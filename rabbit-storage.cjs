/*
 小兔存储 2.3.0 · 适配 SillyTavern 1.19.1
 先下载尚未保存的页面，停止酒馆。进入酒馆根目录运行：
 node /sdcard/Download/rabbit-storage.cjs            仅安装备份存储
 node /sdcard/Download/rabbit-storage.cjs --remove   卸载本程序安装的组件，保留备份
 默认账号 default-user。其他账号可追加 --user=账号目录名。
 存储插件安装在 plugins。启用全局服务端插件前会备份 config.yaml。
 此安装器仅包含存储端，前端通过酒馆的安装扩展功能添加。
*/
'use strict';
const fs=require('node:fs'),path=require('node:path'),{createRequire}=require('node:module'),crypto=require('node:crypto');
const root=process.cwd(),join=(...a)=>path.join(root,...a);
const exists=p=>fs.lstatSync(p,{throwIfNoEntry:false});
const check=(ok,msg)=>{if(!ok)throw Error(msg)};
const read=p=>fs.readFileSync(p,'utf8');
const hash=x=>crypto.createHash('sha256').update(x).digest('hex');
const args=process.argv.slice(2);
const user=args.find(x=>x.startsWith('--user='))?.slice(7)||'default-user';
const remove=args.includes('--remove');
function dir(p){
 if(!exists(p))fs.mkdirSync(p,{mode:0o700});
 check(exists(p).isDirectory(),'路径不是普通目录，请检查 '+p);
}
function put(p,content){
 const temp=path.join(path.dirname(p),'.rabbit-'+crypto.randomUUID());
 fs.writeFileSync(temp,content,{mode:0o600,flag:'wx'});
 try{fs.renameSync(temp,p)}finally{if(exists(temp))fs.unlinkSync(temp)}
}
function install(){
 check(exists(join('server.js'))&&exists(join('package.json'))&&JSON.parse(read(join('package.json'))).name==='sillytavern','请先进入实际的 SillyTavern 根目录再运行。');
 check(/^[a-zA-Z0-9_-]+$/.test(user),'无效的用户名');
 const config=join('config.yaml');
 check(exists(config)?.isFile(),'请使用普通的 config.yaml 文件，先正常启动过一次酒馆。');
 const yaml=createRequire(join('package.json'))('yaml');
 const initial=read(config),cfg=yaml.parse(initial),dataRoot=path.resolve(root,cfg.dataRoot||'data');
 const account=path.join(dataRoot,user);
 check(exists(account)?.isDirectory()&&exists(path.join(account,'chats'))?.isDirectory(),'未找到账号目录，请检查 --user 和 config.yaml 的 dataRoot。');
 const plugins=join('plugins'),ext=path.join(account,'extensions'),client=path.join(ext,'rabbit-check-local');
 const server=path.join(plugins,'rabbit-check.mjs'),marker=join('rabbit-storage.install.json');
 check(args.every(x=>['--remove','--allow-existing','--user='+user].includes(x)),'参数有误，请检查命令。');
 dir(plugins);
 check(!exists(marker)||exists(marker).isFile(),'安装标识文件异常');
 const old=exists(marker)&&JSON.parse(read(marker));
 if(old)check(old.id==='rabbit-storage-v21'&&old.user===user&&old.account===account,'安装信息或账号不匹配，请检查原安装目录。');
 const ui=Boolean(old?.ui)&&remove;
 if(old?.ui&&!remove&&exists(path.join(client,'manifest.json'))){console.log('请先在管理扩展中移除 2.1 本地版界面，然后重新执行本命令。');return}
 check(!exists(ext)||exists(ext).isDirectory(),'请检查账号扩展目录。');
 check(!exists(path.join(ext,'rabbit-check','rabbit-install.json')),'已安装小兔 2.0 一体版，已包含存储功能，无需重复安装。');
 if(ui&&exists(client))check(old?.ui&&exists(client).isDirectory(),'发现同名扩展，已停止以保护原文件。');
 const files=[server],payload=[backend];
 if(ui){
   files.push(path.join(client,'index.js'),path.join(client,'manifest.json'));
   payload.push(null,null);
 }
 files.forEach((p,i)=>{
   if(exists(p))check(exists(p).isFile()&&old&&(old.hashes[i]===hash(read(p))||read(p)===payload[i]),'同名文件存在或已修改，未覆盖 '+p);
 });
 const other=fs.readdirSync(plugins).filter(n=>n!=='rabbit-check.mjs'&&(/\.(mjs|js|cjs)$/i.test(n)||exists(path.join(plugins,n))?.isDirectory()));
 if(remove){
   check(old,'没有找到本安装器的记录');
   for(const p of files)if(exists(p))fs.unlinkSync(p);
   fs.unlinkSync(marker);
   if(ui&&exists(client)&&!fs.readdirSync(client).length)fs.rmdirSync(client);
   const back=join('config.yaml.rabbit-check.bak');
   if(old.after&&old.after===hash(initial)&&!other.length&&exists(back)?.isFile()&&hash(read(back))===old.before){
     put(config,read(back));console.log('已恢复安装前的 config.yaml。');
   }else console.log('现有 config.yaml 已保留，若无需任何服务端插件可关闭 enableServerPlugins。');
   console.log('已卸载。保留全部独立备份，重启酒馆生效。');return;
 }
 let next=initial;
 if(cfg.enableServerPlugins!==true){
   check(!other.length||args.includes('--allow-existing'),'开启服务端插件也会加载以下项目，请核对来源，确认可信后在原命令后加 --allow-existing 再运行：'+other.join('、'));
   if(cfg.enableServerPlugins===undefined)next=initial+'\nenableServerPlugins: true\n';
   else next=initial.replace(/^(enableServerPlugins:[ \t]*)false([ \t]*(?:#.*)?\r?)$/m,(_m,a,b)=>a+'true'+b);
   check(yaml.parse(next).enableServerPlugins===true,'请先手动将 config.yaml 的 enableServerPlugins 设为 true。');
 }
 const backup=join('config.yaml.rabbit-check.bak');
 if(next!==initial){
   if(!exists(backup))fs.writeFileSync(backup,initial,{flag:'wx',mode:0o600});
   else check(exists(backup).isFile()&&read(backup)===initial,'原配置备份已存在且内容不同。请先另存配置并手动启用 enableServerPlugins。');
 }

 dir(path.join(account,'rabbit-check'));
 const state=old||{id:'rabbit-storage-v21',user,account};
 state.ui=ui;
 if(next!==initial)Object.assign(state,{before:hash(initial),after:hash(next)});
 state.hashes=payload.map(hash);
 put(marker,JSON.stringify(state,null,2));
 files.forEach((p,i)=>put(p,payload[i]));
 if(next!==initial){put(config,next);console.log('已备份 config.yaml 并开启 enableServerPlugins。')}
 console.log('小兔存储已安装。版本 2.3.0 · 每段单聊保留三版。');
 console.log('重启酒馆后启用小兔独立备份扩展。');
 console.log('首次备份后可在这里查看：'+path.join(account,'rabbit-check'));
}

const backend = "// rabbit-check 2.3.0 · SillyTavern 1.19.1 · 用户目录下独立写入。主存档仅读取。\nimport fs from 'node:fs/promises';\nimport path from 'node:path';\nimport { randomUUID, createHash } from 'node:crypto';\nexport const info = {id:'rabbit-check', name:'小兔独立备份', description:'按当前用户、角色和聊天保存页面 JSONL，保留历史，支持取回。'};\nconst tasks = new Map();\nfunction fail(status) { throw Object.assign(new Error('rabbit-check'),{status}); }\nconst sha = raw => createHash('sha256').update(raw).digest('hex');\nconst valid = x => typeof x==='string' && x.length>0 && !/[\\/\\\\\\x00-\\x1f\\x7f]/.test(x)\n  && x!=='.' && x!=='..' && Buffer.byteLength(x)<=255 && Buffer.from(x).toString()===x;\nasync function stat(p) { try{return await fs.lstat(p)}catch(e){if(e.code==='ENOENT')return null;throw e} }\nasync function folder(root,parts,create) {\n  let p=root;\n  for(const part of parts){\n    p=path.join(p,part);\n    if(create)try{await fs.mkdir(p,{mode:0o700})}catch(e){if(e.code!=='EEXIST')throw e}\n    const st=await stat(p);\n    if(!st)return null;\n    if(!st.isDirectory())fail(400);\n  }\n  return p;\n}\nfunction decode(raw) {\n  if(typeof raw!=='string'||Buffer.byteLength(raw)>64*1024*1024)fail(413);\n  const lines=raw.trim().split(/\\r?\\n/);\n  let data;\n  try{data=lines.map(x=>JSON.parse(x))}catch{fail(422)}\n  const h=data.shift();\n  if(!h?.chat_metadata || typeof h.chat_metadata!=='object'||Array.isArray(h.chat_metadata)||'mes' in h||\n    !data.length||data.some(m=>typeof m?.mes!=='string'||typeof m.name!=='string'))fail(422);\n  return {raw,rev:sha(raw),rows:data,lock:h.chat_metadata.integrity};\n}\nasync function read(root,parts,file){\n  const dir=await folder(root,parts,false);\n  if(!dir)return null;\n  const p=path.join(dir,file),s=await stat(p);\n  if(!s)return null;\n  if(!s.isFile()||s.size>64*1024*1024)fail(422);\n  return decode(await fs.readFile(p,'utf8'));\n}\nasync function write(root,parts,file,raw,beforeCommit) {\n  const dir=await folder(root,parts,true), dest=path.join(dir,file);\n  const st=await stat(dest);\n  if(st&&!st.isFile())fail(400);\n  const tmp=path.join(dir,'.rc-'+randomUUID()+'.tmp');\n  const handle=await fs.open(tmp,'wx',0o600);\n  try{\n    try{await handle.writeFile(raw,'utf8');await handle.sync()}finally{await handle.close()}\n    if(beforeCommit)await beforeCommit();\n    await fs.rename(tmp,dest);\n  }finally{await fs.unlink(tmp).catch(()=>{})}\n}\nfunction same(a,b) {\n  return (!a.lock||!b.lock||a.lock===b.lock)&&a.rows.length===b.rows.length&&a.rows.every((m,i)=>{\n    const n=b.rows[i];return m.name===n.name&&!!m.is_user===!!n.is_user&&m.mes===n.mes;\n  });\n}\nasync function operate(root,owner,file,body) {\n  const base=['rabbit-check',owner], series=name=>[...base,name];\n  if(body.action==='read'){\n    const where={original:['chats',owner],latest:base,previous:series('上一版'),older:series('上上版'),pending:series('待核对'),protected:series('替换前')};\n    if(!Object.hasOwn(where,body.slot))fail(400);\n    const item=await read(root,where[body.slot],file);\n    if(!item)fail(404);\n    return {result:item.raw};\n  }\n  if(!['open','write','adopt'].includes(body.action))fail(400);\n  const page=decode(body.raw);\n  const current=await read(root,base,file);\n  const revision=current?.rev??null;\n  const result=(status,item)=>({status,rev:item?.rev??null,count:item?.rows.length??0});\n  if(body.action==='open'){\n    if(!current)return result('empty',null);\n    return result(same(current,page)?'aligned':'conflict',current);\n  }\n  if(page.rev===revision)return result('saved',current);\n  // 页面初始内容与备份不同，或别的页面已推进备份时，自动写入只能进待核对目录。\n  if(body.expected!==revision || (body.action==='write'&&body.blocked!==false)){\n    await write(root,series('待核对'),file,page.raw);\n    return result('pending',current);\n  }\n  // 每段聊天串行提交。先把新内容和上一版写入临时文件，再移动历史，最后替换最新文件。\n  // 只变更元数据时更新最新内容，不消耗一个历史版本。\n  await write(root,base,file,page.raw,async()=>{\n    if(!current)return;\n    if(body.action==='adopt'||page.rows.length<current.rows.length){\n      await write(root,series('替换前'),file,current.raw);\n    }\n    if(same(current,page))return;\n    const previous=series('上一版');\n    await write(root,previous,file,current.raw,async()=>{\n      const from=path.join(root,...previous,file);\n      const prior=await stat(from);\n      if(!prior)return;\n      if(!prior.isFile()||prior.size>64*1024*1024)fail(422);\n      // 若上次在最后一次重命名前中断，上一版和当前相同，无须再次轮换。\n      if(prior.size===Buffer.byteLength(current.raw)&&sha(await fs.readFile(from))===revision)return;\n      const older=path.join(await folder(root,series('上上版'),true),file);\n      const st=await stat(older);\n      if(st&&!st.isFile())fail(400);\n      await fs.rename(from,older);\n    });\n  });\n  return result('saved',page);\n}\nexport async function init(router) {\n  router.post('/sync',async(req,res)=>{\n    res.set('Cache-Control','no-store');\n    try {\n      const dirs=req.user?.directories;\n      if(!dirs?.root)fail(403);\n      const root=path.resolve(dirs.root),{avatar,file}=req.body??{};\n      if(!valid(avatar)||!avatar.endsWith('.png')||!valid(file)||!file.endsWith('.jsonl')||file.length<=6)fail(400);\n      const owner=avatar.slice(0,-4);\n      if(!valid(owner))fail(400);\n      const key=JSON.stringify([root,owner,file]);\n      const job=(tasks.get(key)??Promise.resolve()).catch(()=>{}).then(()=>operate(root,owner,file,req.body));\n      tasks.set(key,job);\n      try{res.json({...(await job),versions:3})}finally{if(tasks.get(key)===job)tasks.delete(key)}\n    } catch(e) {\n      const status=e.code==='ENOSPC'?507:e.status||500;\n      if(!res.headersSent)res.status(status).json({error:'rabbit-check',status});\n    }\n  });\n}\n";

try{install()}catch(e){console.error('小兔安装提示：'+e.message);process.exitCode=1}
