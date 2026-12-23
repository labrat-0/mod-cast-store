'use strict';
const glyphs={
  search:'M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 4 2.8Q12 12 12 14 M12 17h.01',
  save:'M6 3h12q1 0 1 1v17l-7-4-7 4V4q0-1 1-1Z',
  left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',arrow:'M3 12h17m-6-6 6 6-6 6',
  tune:'M3 6h6m4 0h8M3 17h11m4 0h3M13 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  play:'M6 3.5 20 12 6 20.5Z',close:'M6 6l12 12M18 6 6 18',
  star:'M12 1C13 9 15 11 23 12 15 13 13 15 12 23 11 15 9 13 1 12 9 11 11 9 12 1Z',
  copy:'M9 9h12v12H9ZM5 16H3V3h13v2',download:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5'
};
function icon(id){
 const s=document.createElementNS('http://www.w3.org/2000/svg','svg');
 s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');
 s.innerHTML='<path d="'+glyphs[id]+'" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>';return s;
}
function action(label,fn,cls='action',symbol,only=false){
 const b=el('button',cls);
 if(symbol)b.append(icon(symbol));
 if(!only)b.append(label);
 else{b.title=label;b.setAttribute('aria-label',label)}
 b.onclick=fn;return b;
}
const named=p=>p.title.replace(/\b\w/g,v=>v.toUpperCase());
const isPack=p=>p.id.startsWith('pack-');
const kind=p=>isPack(p)?'Mod pack':p.category==='icons'?'Icon set':p.category==='bar'?'Bar mod':'Layout';
const wallpapers=['profile','dtla-night','dtla-sunset','spacex-0','spacex-3','spacex-6','aurora','deep-ocean','ember','forest-mist','ice','nebula','neon-dusk','synth-horizon'];
const wallAsset=id=>asset('assets/art/'+({'spacex-0':'rocket','synth-horizon':'horizon'}[id]||id)+'.jpg');
const credits={
 'dtla-sunset':['Kevin Stanchfield','CC BY 2.0','Downtown_LA_at_Sunset..jpg','by/2.0'],
 'dtla-night':['Camiloarenivar','CC BY-SA 4.0','Downtown_Los_Angeles_at_Night.jpg','by-sa/4.0'],
 'spacex-3':['Charles & Maggie Boyer','CC0'],
 'spacex-0':['SpaceX','CC0'],'spacex-6':['SpaceX','CC0']
};
function artCredit(id){
 const c=credits[id],line=el('small','credit');
 if(c){
   const [name,license,file,path]=c;
   if(!file)line.textContent=name+' · '+license;
   else{
     const source=el('a',null,name),terms=el('a',null,license);
     source.href='https://commons.wikimedia.org/wiki/File:'+file;
     terms.href='https://creativecommons.org/licenses/'+path+'/';
     for(const link of [source,terms]){link.target='_blank';link.rel='noopener'}
     line.append('Photo · ',source,' · ',terms,' · TV crop');
   }
 }
 return line;
}
const popular=['pack-newsroom','pack-gameday','pack-paddock','pack-orbit','pack-rhythm'];
const feedTypes=new Set(['bulletin','bluesky','quakes','github','markets','headlines','weather','cam','mission','spacestats']);
function feedRank(p){
 const cards=parse(p.source).widgets;
 if(cards.some(w=>['bulletin','bluesky','quakes','github'].includes(w.type)))return isPack(p)?3:2;
 return cards.some(w=>feedTypes.has(w.type))?1:0;
}
const features=['pack-dusk','pack-orbit','pack-coast','pack-night','pack-work'];
const stories={
 'pack-night':'A living koi pond, an analog clock and the next event on your calendar. Built for a quieter evening.',
 'pack-work':'Set a focus timer, check off priorities and see your meetings alongside three city clocks.',
 'pack-radio':'Give your station the big screen with track details, a studio clock and a shortcut to the tuner.',
 'pack-countdown':'Watch the launch feed beside a countdown, UTC clock and a shortcut to Space.',
 'night-lcd':'A dim seven-segment clock with sunrise, sunset and moon phase for the nightstand.'
};
let tab='home', filter='all', category='all', page=0, featured=0;
let saved=new Set();
try{saved=new Set(JSON.parse(localStorage.getItem('mod.saved')||'[]'))}catch{}
function save(p,cls=''){
 const b=action('',()=>{
   if(saved.has(p.id))saved.delete(p.id);else saved.add(p.id);
   try{localStorage.setItem('mod.saved',JSON.stringify([...saved]))}catch{}
   if(tab==='saved')render();
   document.querySelectorAll('[data-pin]').forEach(updatePin);
 },'save '+cls,'save',true);
 b.dataset.pin=p.id;b.dataset.name=p.title;updatePin(b);return b;
}
function updatePin(b){
 const active=saved.has(b.dataset.pin);
 b.setAttribute('aria-pressed',String(active));b.title=(active?'Unsave ':'Save ')+b.dataset.name;b.setAttribute('aria-label',b.title);
}
function pager(n,count,change,number=true){
 const g=el('div','pager');
 if(number)g.append(el('span',null,(n+1)+' / '+count));
 for(const dir of [-1,1])g.append(action((dir<0?'Previous':'Next')+(number?' page':' feature'),()=>change((n+dir+count)%count),'circle',dir<0?'left':'right',true));
 return g;
}
function art(p,large=false){
 const a=el('div','art');a.setAttribute('aria-hidden','true');
 const id=p.id;const scene=parse(p.source);
 const image=(file,cls='cover')=>{const pic=el('img',cls);pic.src=asset('assets/art/'+file);pic.alt='';a.append(pic)};
 function graphic(content){const g=document.createElementNS('http://www.w3.org/2000/svg','svg');g.classList.add('graphic');g.setAttribute('viewBox','0 0 360 200');g.innerHTML=content;a.append(g)}
 if(['pack-outdoor','pack-airwaves','pack-launchpad','pack-newsroom','pack-paddock','pack-rhythm','pack-gameday'].includes(id)){
   const pic=el('img','cover');pic.src=asset('assets/previews/'+id+'.jpg');pic.alt='';a.append(pic);
 }else if(scene.widgets.length===1 && ['bulletin','bluesky','quakes','github','daystats'].includes(scene.widgets[0].type)){
   const {type,props}=scene.widgets[0], key=props.channel;
   const sample={
     bluesky:{title:'Bluesky',rows:feedSamples.bluesky},
     quakes:{title:'USGS  /  M2.5+',rows:feedSamples.quakes},
     github:{title:'GitHub Inbox',rows:[['12 unread','4 reviews, 2 mentions, 1 assigned, 5 other']]},
     daystats:{title:'Time Left',rows:[['Day  /  11%','2h 52m today']]}
   };
   const {title,rows}=sample[type]||bulletinExample(key);
   const sport=['nba','nfl','mlb','nhl'].includes(key), race=['drivers','race','teams','f1'].includes(key);
   a.classList.add('feed-poster');
   a.style.setProperty('--accent',sport||type==='github'?'#96f5bf':race||type==='quakes'?'#ff967e':key==='hn'?'#ffb15d':'#95cfff');
   const head=el('div');
   head.append(el('strong',null,title),el('span',null,'SAMPLE'));
   a.append(head,el('small',null,rows[0][0]),el('b',null,rows[0][1]));
 }else if(scene.bar?.wallpaper){
   a.classList.add('landscape');
   if(large){const pic=el('img','cover');pic.src=wallAsset(scene.bar.wallpaper);pic.alt='';a.append(pic)}
   else a.append(previewScreen(p,scene));
 }else if(['pack-night','aquarium','pond'].includes(id)){a.classList.add('fishart');image('koi.svg')}
 else if(['night-lcd','lcd-clock','night','quiet'].includes(id)){
   image('horizon.jpg');const t=el('strong','poster digital',localTime());a.append(t);
 }else if(['pack-radio','listening-room','sound','airplay'].includes(id)){
   a.style.background='linear-gradient(130deg,#ec5526,#ff9767)';
   a.append(el('div','disc'));const sleeve=el('div','sleeve');
   const lines=Array.from({length:15},(_,i)=>'<path d="M-25 '+(50+i*8)+'Q20 '+(2+i*8)+' 55 '+(50+i*8)+'T135 '+(50+i*8)+'T215 '+(50+i*8)+'" />').join('');
   sleeve.innerHTML='<svg viewBox="0 0 150 150"><rect width="150" height="150" fill="#faf1cd"/><circle cx="80" cy="55" r="41" fill="#ff4c20"/><g fill="none" stroke="#231f2a" stroke-width="4">'+lines+'</g></svg>';a.append(sleeve);
 }else if(['pack-countdown','skies','flight'].includes(id)){
   image('rocket.jpg');a.append(el('div','sat','T−00:04:28'));
 }else if(['world-desk','world-clock','pack-daylight','follow-the-sun'].includes(id)){
   a.style.background='radial-gradient(circle at 50% 80%,#1a64a1,#071e3b)';
   let grid='';
   for(let i=-8;i<=8;i++){
     const u=i/9;
     grid+='<ellipse cx="180" cy="125" rx="'+Math.abs(111*Math.sin(u*Math.PI/2))+'" ry="111"/><ellipse cx="180" cy="'+(125+111*u)+'" rx="'+(111*Math.sqrt(1-u*u))+'" ry="'+(20*(1-u*u))+'"/>';
   }
   graphic('<g fill="none" stroke="#67d1ff" opacity=".62" transform="rotate(25 180 125)">'+grid+'</g><path d="M50 156Q134 -18 277 87T311 160" stroke="#c1ff91" fill="none" stroke-width="2"/><g fill="#e6ff87"><circle cx="277" cy="87" r="5"/><circle cx="90" cy="93" r="4"/></g>');
   a.append(el('div','world','LAX  ·  BER  ·  TYO'));
 }else if(['focus','desk','pack-work','stretch','standup'].includes(id)){
   a.style.background='radial-gradient(ellipse at 50% 85%,#314637,#122720)';
   const duration=scene.widgets.find(w=>w.type==='focus')?.props.minutes||25;
   let lines='';
   for(let i=0;i<=60;i++)lines+='<path transform="rotate('+(i*5-150)+' 180 106)" d="M180 20v'+(i%5?9:16)+'" stroke="'+(i<44?'#c8f692':'#546654')+'" stroke-width="3"/>';
   graphic(lines+'<text x="180" y="118" fill="#eefbdc" text-anchor="middle" font-family="Space" font-weight="600" font-size="44">'+duration+':00</text><text x="180" y="144" fill="#adcc99" text-anchor="middle" font-size="12" letter-spacing="4" font-family="monospace">FOCUS</text>');
 }else if(['pack-review','month-board','calendar','planning','day-planner','agenda'].includes(id)){
   a.style.background='linear-gradient(140deg,#3942b6,#918dff)';
   const now=new Date();
   graphic(`<g transform="rotate(-9 180 100)"><rect x="90" y="28" width="180" height="158" rx="14" fill="#202476"/><rect x="90" y="17" width="180" height="158" rx="14" fill="#fff5d9"/><path d="M90 60V31Q90 17 104 17H256Q270 17 270 31V60" fill="#fa5835"/><g text-anchor="middle" font-family="Space" font-weight="700"><text x="180" y="48" font-size="25" fill="#fff">${now.toLocaleString('en',{weekday:'long'}).toUpperCase()}</text><text x="180" y="149" font-size="102" fill="#28263f">${now.getDate()}</text></g></g>`);
 }else if(['pack-ship','pack-check','on-call','ops-room','dispatch'].includes(id)){
   const ship=id==='pack-ship',mint=ship?'#a7ffbf':'#7ce8ff';
   a.style.background=ship?'#09221b':'#101d37';
   let lines='';
   for(let i=0;i<41;i++)lines+='<rect x="'+(18+i*8)+'" y="145" width="5" height="19" rx="2" fill="'+(i%15===8?'#ff9559':mint)+'" opacity="'+(.4+i%5*.15)+'"/>';
   graphic(lines+'<g fill="'+mint+'" font-family="monospace"><text x="32" y="65" font-size="19">● '+(ship?'RELEASE':'SERVICE')+'</text><text x="28" y="116" font-size="48" font-weight="bold">'+(ship?'&gt; ship_':'STATUS')+'</text></g>');
 }else if(['pack-cinema','screening','pack-lesson','course','rehearse'].includes(id)){
   const cinema=['pack-cinema','screening'].includes(id);
   a.style.background=cinema?'linear-gradient(150deg,#721527,#fa6447)':'linear-gradient(150deg,#127572,#5ec4b7)';
   let film='';
   for(let i=0;i<17;i++)film+='<path d="M'+(i*26-30)+' 29v12m0 118v12" stroke="#f9dfb0" stroke-width="16"/>';
   graphic('<g transform="rotate(-9 180 100)"><rect x="-30" y="20" width="420" height="160" fill="#221c29"/>'+film+'<rect x="95" y="50" width="170" height="100" fill="'+(cinema?'#d24233':'#22827b')+'"/><path d="M160 68L214 100 160 132Z" fill="#ffe2bc"/></g>');
 }else if(['pack-family','morning-brief','kitchen','sun-and-moon','daily'].includes(id)){
   a.style.background='linear-gradient(#fe894f,#ffdb87)';
   graphic('<circle cx="180" cy="97" r="63" fill="#fff6ba"/><path d="M0 98Q100 90 180 150T360 114V200H0" fill="#ea5335"/><path d="M0 188Q145 157 260 112T360 95V200H0" fill="#325049"/><path d="M0 118Q110 118 310 200H0" fill="#152e3c"/><path fill="#fff4ce" d="M150 115v-29l29-23 29 23v28Z"/><path fill="#632333" d="M133 87l46-34 46 34Z M173 114V94h13v20Z"/>');
 }else if(['pack-wire','pack-markets','market-watch'].includes(id)){
   const wire=id==='pack-wire';
   a.style.background=wire?'#cd3536':'#092923';
   let chart='';
   for(let i=0;i<32;i++){
     const y=158-i*3+15*Math.sin(i*.7)+7*Math.sin(i*3);
     chart+='<path d="M'+(i*12)+' '+y+'v35" stroke="'+(i%4?'#7defba':'#ff9074')+'" stroke-width="7"/>';
   }
   graphic(wire?'<g fill="#fff7ea"><path d="M46 59H316V67H46ZM46 137H316V145H46Z"/><text x="180" y="123" text-anchor="middle" font-family="Space" font-weight="700" font-size="66">NEWS</text></g>':chart+'<text x="23" y="63" fill="#bbf8cb" font-family="Space" font-size="33">MARKETS</text>');
 }else if(['garden','companion','reading'].includes(id)){
   a.style.background='radial-gradient(ellipse,#654761,#342c4a)';image(id==='garden'?'plant-bloom.png':'pet-happy.png','mascot')
 }else if(scene.widgets.some(w=>w.type==='score')){
   a.style.background=id==='pack-table'?'linear-gradient(110deg,#346b57 50%,#222a27 50%)':'linear-gradient(110deg,#2146aa 50%,#c6422f 50%)';const board=el('div','scoreboard');board.append(el('span',null,'08'),el('span',null,'12'));a.append(board)
 }else{
   a.style.setProperty('--c',HUES[p.category]);a.style.background='linear-gradient(135deg,color-mix(in srgb,var(--c) 24%,#0e121b),#121424)';
   a.append(previewScreen(p,scene));
 }
 return a;
}
function previewScreen(p,scene){
 return p.source.startsWith('RAT 2\nModule Icons')?iconScreen(p,p.source.split('\n')[3].slice(6)):screen(p,scene)
}
function localTime(){return new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})}
function hero(){
 const p=plugins.find(p=>p.id===features[featured])||plugins[0];
 const area=el('section','hero'),cover=el('div','heroArt'),body=el('div','heroCopy'),dots=el('div','indicators');
 area.setAttribute('aria-label','Featured plugins');
 cover.append(art(p,true));
 const tag=el('div','eyebrow');tag.append(icon('star'),'Featured '+kind(p));
 const row=el('div','row');row.append(action('Customize',()=>customize(p),'action main','tune'),action('Preview',()=>details(p),'action','play'),save(p,'action'));
 body.append(tag,el('h1',null,named(p)),el('p',null,stories[p.id]||p.summary),row);
 const choose=i=>{
   const label=document.activeElement.getAttribute('aria-label');
   featured=i;const next=hero();area.replaceWith(next);
   if(label)Array.from(next.querySelectorAll('button')).find(b=>b.getAttribute('aria-label')===label)?.focus({preventScroll:true});
 };
 features.forEach((id,i)=>{const dot=action('Show '+(plugins.find(x=>x.id===id)?.title||id),()=>choose(i),'dot',null,true);dot.setAttribute('aria-current',String(i===featured));dots.append(dot)});
 area.append(cover,body,dots,pager(featured,features.length,choose,false));
 const credit=artCredit(parse(p.source).bar?.wallpaper);
 if(credit.hasChildNodes())area.append(credit);
 return area;
}
function entry(p){
 const c=el('article','entry'),open=action('',()=>details(p),'open');
 const tags=el('div','tagline');tags.append(p.category.replace('-',' '),el('i'),kind(p));
 open.append(art(p),el('h3',null,named(p)),tags);c.append(open,save(p));return c;
}
const mobile=matchMedia('(max-width:760px)'), medium=matchMedia('(max-width:1049px)');
function go(dest){tab=dest;page=0;filter='all';category='all';$('q').value='';render()}
function render(){
 const main=$('main');main.replaceChildren();
 document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-current',String(tab===b.dataset.tab)));
 const line=el('div','line'),cols=mobile.matches?2:medium.matches?4:5;
 if(tab==='home'){
   const shelf=el('div','shelf');
   line.append(el('h2',null,'Staff picks'),action('Browse all '+plugins.length,()=>go('catalog'),'browse'));
   line.lastChild.append(icon('arrow'));
   for(const id of popular.slice(0,mobile.matches?2:cols)){const p=plugins.find(x=>x.id===id);if(p)shelf.append(entry(p))}
   main.append(hero(),line,shelf);return;
 }
 const words=$('q').value.toLowerCase().trim().split(/\s+/);
 const matches=plugins.filter(p=>(tab!=='saved'||saved.has(p.id))&&(category==='all'||category===p.category)&&(filter==='all'||kind(p)===filter||(filter==='feeds'&&feedRank(p)>0))&&words.every(w=>(p.title+' '+p.id+' '+p.summary+' '+p.category+' '+kind(p)+' '+p.source).toLowerCase().includes(w)));
 if(filter==='feeds')matches.sort((a,b)=>feedRank(b)-feedRank(a));
 const size=cols*2,count=Math.max(1,Math.ceil(matches.length/size));
 page=Math.min(count-1,page);
 line.append(el('h2',null,(tab==='saved'?'Saved':'Catalog')+' · '+matches.length));
 if(count>1)line.append(pager(page,count,i=>{page=i;render()}));
 const sub=el('div','subnav');
 for(const [type,label] of [['all','All'],['feeds','Live feeds'],['Mod pack','Mod packs'],['Layout','Layouts'],['Bar mod','Bars'],['Icon set','Icons']]){
   const b=action(label,()=>{filter=type;page=0;render()},'');b.setAttribute('aria-pressed',String(type===filter));sub.append(b)
 }
 const select=el('select');select.setAttribute('aria-label','Category');
 select.add(new Option('All categories','all'));
 for(const name of [...new Set(plugins.map(p=>p.category))].sort())select.add(new Option(name[0].toUpperCase()+name.slice(1),name));
 select.value=category;select.onchange=()=>{category=select.value;page=0;render()};sub.append(select);
 const gallery=el('div','library');
 for(const p of matches.slice(page*size,page*size+size))gallery.append(entry(p));
 if(!matches.length){const empty=el('div','nothing',tab==='saved'&&!saved.size?'Bookmark a plugin to keep it here on this device.':'No plugins match these filters.');empty.append(action('Browse all',()=>go('catalog')));gallery.append(empty)}
 main.append(line,sub,gallery);
}
function asset(name){return typeof assets==='undefined'?name:assets[name]}
document.querySelector('.search').prepend(icon('search'));
document.querySelector('nav button[data-tab=saved]').prepend(icon('save'));
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>go(b.dataset.tab));
$('q').oninput=()=>{if(tab==='home')tab='catalog';page=0;render()};
$('help').append(icon('help'));$('help').onclick=$('install').onclick=()=>instructions();
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]'))return;
 if(e.key==='/'&&e.target!==$('q')){e.preventDefault();$('q').focus()}
 if(e.key==='Escape'&&e.target===$('q')){go('home');$('q').blur()}
 if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.target.closest('input,select'))return;
 document.querySelector('.pager')?.querySelectorAll('button')[e.key==='ArrowLeft'?0:1]?.click();
});
for(const m of [mobile,medium])m.addEventListener('change',()=>{page=0;render()});
async function load(){
 try{
    const res = await fetch('catalog.json', { cache: 'no-cache' });
    const data = await res.json();
    if (data.spec !== 1 || !Array.isArray(data.plugins)||!data.plugins.length)throw Error();
    plugins=data.plugins;render();
 }catch(e){$('main').replaceChildren(el('p','blank','Could not load the catalog. Check your connection.'),action('Retry',load));console.error(e)}
}
load();

function sheet(title,guide=false){
 const d=el('dialog',guide?'detail guide':'detail'),head=el('div','head');
 d.setAttribute('aria-label',title);
 head.append(el('h2',null,title),action('Close',()=>d.close(),'circle','close',true));
 d.append(head);document.body.append(d);d.onclose=()=>d.remove();return d;
}
function instructions(){
 const d=sheet('Use a plugin on your TV',true);
 for(const [heading,body] of [
   ['1  ·  Keep your current layout','Save your workspace in MOD//CAST. For a full pack, choose New workspace in Store and give it a name.'],
   ['2  ·  Choose a layout','On the TV, open Store and choose Mod packs or a category. On the phone, open Widgets → Marketplace. Your device needs a catalog that includes the plugin.'],
   ['3  ·  Make it yours','For a custom version, choose Customize here and copy the .rat. Paste it into your paired MOD//CAST agent and ask it to apply the layout. The TV checks available space.'],
   ['4  ·  Adjust and save','Press REPLAY in the workspace to move or resize a widget. Ask for Undo to revert an edit, or save the workspace to keep it.']
 ])d.append(el('h3',null,heading),el('p',null,body));
 d.showModal();
}
function details(p){
 const d=sheet(named(p)),scene=parse(p.source),view=el('div','view'),stage=el('section'),info=el('section');
 d.style.setProperty('--c',HUES[p.category]||'#ff774f');
 const types=new Set(scene.widgets.map(w=>w.type));
 const note=el('small',null,'TV layout · Sample data · Preview changes carry over to Customize.');
 const explain=el('div','explain');
 const routes={weather:'Weather',sunmoon:'Weather',markets:'Markets',headlines:'Service status',analog:'World clocks',clock:'World clocks',lcd:'World clocks',utc:'World clocks',worldclock:'World clocks',agenda:'Calendar',event:'Calendar',month:'Calendar',weekday:'Calendar',date:'Calendar',mission:'Mission control',flight:'The launch',tuner:'Radio tuner',cam:'The live video',spacestats:'Space analytics'};
 const examples={weather:'Review the forecast and open nearby live cameras.',sunmoon:'Review the forecast and daylight conditions.',markets:'Browse market groups and inspect the price chart.',agenda:'Review your day and manage events.',event:'Review upcoming appointments.',worldclock:'Compare local times across cities.',focus:'See the remaining time from across the room.',checklist:'Read your entire list. Ask the agent to check off a task.',launch:'Enlarge the countdown. Open Space for mission details.',tile:'Open this destination with the TV remote.'};
 let active='';
 explain.setAttribute('aria-live','polite');
 function showAction(w,node){
   active=w.id;
   const value=Array.from(node.querySelectorAll(':scope > span:not(.k,.sky,.moon,.dotbar,.ghost),.zone-strip>span')).map(part=>part.textContent.trim()).filter(Boolean).join('   ·   ');

   const target=w.type==='tile'?TARGETS[w.props.target]:routes[w.type]||(['track','nowcard','nowplaying'].includes(w.type)?'Music player during playback':'Full screen');
   explain.replaceChildren(el('div','reading',value),el('strong',null,'OK  →  '+target),el('div',null,examples[w.type]||'Use the TV remote to open this panel.'));
 }
 const selectable=scene.widgets.filter(w=>!['panel','pip'].includes(w.type));
 if(selectable.length)explain.textContent='Select a panel to see what OK opens on the TV.';

 const expand=action('Enlarge preview',()=>{
   const wide=d.classList.toggle('wide-view');expand.textContent=wide?'Show details':'Enlarge preview';
   expand.setAttribute('aria-pressed',String(wide));d.scrollTop=0;
 },'browse');
 const toolbar=el('div','preview-tools');toolbar.append(note,expand);
 const attribution=el('div');
 stage.append(el('div'),toolbar,explain,attribution);
 const draw=()=>{
   const canvas=previewScreen(p,scene);
   if(selectable.length)canvas.setAttribute('role','group');
   canvas.querySelectorAll('.w').forEach((node,i)=>{
     const w=scene.widgets[i];if(!selectable.includes(w))return;
     node.setAttribute('role','button');node.tabIndex=0;node.setAttribute('aria-label','Open '+w.id);
     node.onclick=()=>{canvas.querySelector('.picked')?.classList.remove('picked');node.classList.add('picked');showAction(w,node)};
     if(active===w.id)node.click();
     node.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();node.click()}};
   });
   stage.firstChild.replaceWith(canvas);
   attribution.replaceChildren(artCredit(scene.bar?.wallpaper));
 };
 draw();
 const buttons=el('div','buttons');
 buttons.append(action('Customize',()=>{
   const source=p.source.replace(/^Bar .+$/m,()=> 'Bar '+JSON.stringify(scene.bar)).replace(/^Add [^\n]+/gm,line=>{
     const w=scene.widgets.find(item=>item.id===line.split(/\s+/)[1]);
     return line.split('{')[0].trimEnd()+' '+JSON.stringify(w.props);
   });
   d.close();customize({...p,source});
 },'action main','tune'),save(p,'action'));
 info.append(el('div','eyebrow',p.category+' / '+kind(p)),el('p',null,p.summary),buttons);
 if(scene.bar?.wallpaper){
   const swap=el('div','try'),label=el('label',null,'Wallpaper '),pick=el('select');
   for(const wall of wallpapers)pick.add(new Option(wall.replaceAll('-',' '),wall));
   pick.value=scene.bar.wallpaper;
   pick.onchange=()=>{scene.bar.wallpaper=pick.value;draw()};
   label.append(pick);swap.append(label);stage.append(swap);
 }
 const tips=[
 ['bulletin','Choose Customize to switch feeds. Scores refresh every minute. Headlines and F1 data refresh every 15 minutes.'],
 ['daystats','Time remaining uses the TV clock. Weeks start on Monday.'],
 ['github','Open Widgets on the paired phone, select GitHub Inbox and tap Connect GitHub. Enter the token only on that screen. Keep it open to share counts.'],
 ['bluesky','Choose Customize to change the public handle. Posts and reposts refresh every five minutes.'],
 ['quakes','Times are UTC. USGS reports refresh every five minutes. Use local alert services for emergencies.'],
 ['cam','The camera still refreshes once a minute. Select it on the TV to play the stream.'],
 ['pip','Start a video separately and dock it. The video slot positions the playing stream.'],
 ['score','Scores are manual. Try “Add one point to Home.”'],
 ['agenda','Add meetings to the TV calendar to populate the agenda.'],
 ['event','The next event comes from your TV calendar.'],
 ['nowcard','Tune in to a station first to see the playing track.'],
 ['worldclock','Choose your cities in Customize. The clocks use each city’s local time.'],
 ['focus','The timer starts on installation. Change its minutes to restart it.'],
 ['koi','Try a different fish count, or turn off the pond in Customize.'],
 ['pet','Give your pet a name in Customize. Ask your agent to feed it.'],
 ['plant','Name your plant in Customize. Ask your agent to water it.']
 ].filter(([type])=>types.has(type)).map(([,tip])=>tip);
 const prompt=p.category==='icons'?'Apply the '+p.title+' rail icons.':p.category==='bar'?'Install '+p.title+' on my current workspace.':'Create a workspace called '+p.title+', install '+p.id+' and save it.';
 const words=el('p',null,prompt);
 const copy=action('Copy request',async()=>{
   try{await navigator.clipboard.writeText(prompt);copy.textContent='Copied'}
   catch{window.getSelection().selectAllChildren(words);copy.textContent='Copy selected text'}
 },'browse','copy');
 info.append(el('h3',null,'Ask your agent'),words,copy);
 for(const tip of tips.slice(0,2))info.append(el('p',null,tip));
 info.append(action('How to install',instructions,'browse','help'));
 view.append(stage,info);d.append(view);
 for(const {type,props,id} of scene.widgets){
   const controls=el('div','try');
   if(type==='koi'||type==='focus'){
     const fish=type==='koi',prop=fish?'fish':'minutes';
     controls.append(fish?'Koi':'Focus');
     const choices=fish?[1,2,3]:[...new Set([15,25,50,props.minutes||25])].sort((a,b)=>a-b);
     for(const v of choices){
       const b=action(String(v)+(fish?'':' min'),()=>{
         props[prop]=v;draw();
         for(const peer of controls.children)peer.setAttribute('aria-pressed',String(peer===b));
       },'');
       b.setAttribute('aria-pressed',String(v===(props[prop]||(fish?3:25))));controls.append(b);
     }
   }
   if(type==='score'){
     const value=el('strong',null,props.value||0),name=props.text||id;
     const adjust=delta=>{props.value=Math.max(0,Math.min(9999,(props.value||0)+delta));value.textContent=props.value;draw()};
     controls.append(name,action('−',()=>adjust(-1),''),value,action('+',()=>adjust(1),''));
     controls.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-label',(i?'Increase ':'Decrease ')+name));
   }
   if(type==='checklist'){
     const lines=props.text.split('\n');
     lines.forEach((line,i)=>{
       if(!/^\[[ xX]\]/.test(line))return;
       const label=el('label'),check=el('input');check.type='checkbox';check.checked=/^\[x\]/i.test(line);
       check.onchange=()=>{lines[i]=(check.checked?'[x]':'[ ]')+line.slice(3);props.text=lines.join('\n');draw()};
       label.append(check,line.slice(3).trim());controls.append(label);
     });
   }
   if(controls.childElementCount)stage.append(controls);
 }
 if(scene.widgets.length===1 && ['bluesky','quakes','github','bulletin'].includes(scene.widgets[0].type)){
   feedPreview(d,stage,scene.widgets[0],draw);
 }
 d.showModal();
}
