'use strict';
const glyphs={
  pause:'M8 5v14M16 5v14',
  dial:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6.5V12l3.5 2.5',
  sun:'M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3M4.6 4.6l2.1 2.1M17.3 17.3l2.1 2.1M4.6 19.4l2.1-2.1M17.3 6.7l2.1-2.1',
  cloud:'M7 19a5 5 0 0 1-.6-10A6 6 0 0 1 18 10.5 4.3 4.3 0 0 1 17.5 19Z',
  search:'M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 4 2.8Q12 12 12 14 M12 17h.01',
  save:'M6 3h12q1 0 1 1v17l-7-4-7 4V4q0-1 1-1Z',
  left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',arrow:'M3 12h17m-6-6 6 6-6 6',
  tune:'M3 6h6m4 0h8M3 17h11m4 0h3M13 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
  play:'M6 3.5 20 12 6 20.5Z',close:'M6 6l12 12M18 6 6 18',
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
// Mods the phone app draws on the shared screen today (its Workspace.supported). Keep in step with the README.
const READY=new Set(['desk','stretch','night','rehearse','message','stopwatch','progress','year-progress','focus','todo','month-board','game-night','match','analog-desk','pack-table','feed-time']);
const ready=p=>READY.has(p.id);
const wallpapers=['profile','dtla-night','dtla-sunset','spacex-0','spacex-3','spacex-6','aurora','deep-ocean','ember','forest-mist','ice','nebula','neon-dusk','synth-horizon'];
const wallAsset=id=>asset('assets/art/'+({'spacex-0':'rocket','synth-horizon':'horizon'}[id]||id)+'.jpg');
const credits={
 lion:['Rosa Bonheur','CC0'],listener:["Charles Cordier",'CC0'],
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
     line.append('Photo · ',source,' · ',terms,' · cropped for the big screen, redrawn as lines on the card');
   }
 }
 return line;
}
const popular=['focus','month-board','analog-desk','desk','pack-table','match','stopwatch','year-progress','todo','night'];
const feedTypes=new Set(['bulletin','bluesky','quakes','github','markets','headlines','weather','cam','mission','spacestats']);
function feedRank(p){
 const cards=parse(p.source).widgets;
 if(cards.some(w=>['bulletin','bluesky','quakes','github'].includes(w.type)))return isPack(p)?3:2;
 return cards.some(w=>feedTypes.has(w.type))?1:0;
}
// The home page leads with mods that work on the shared screen today.
const features=['focus','match','desk','month-board','night','pack-table'];
const stories={
 focus:'One goal and a 25 minute timer, big enough to read from the couch. Press OK to start.',
 match:'Home, away and the match clock. Press OK to add a point.',
 desk:'A focus timer, a short checklist and today’s date down one side of the screen.',
 'month-board':'The whole month on the wall, with today’s weekday and date beside it.',
 night:'A quiet clock, the date and what is playing, for the end of the day.',
 'pack-table':'Two scores, a round timer and the house rules for game night.'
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
// The dot picture behind each plugin. A plugin without its own picture uses its category's.
const SUBJECT={'pack-orbit':'ascent',
 'pack-countdown':'rocket',skies:'rocket',flight:'ascent','launch-loop':'ascent','pack-launchpad':'rocket',
 'pack-gameday':'basketball','feed-nba':'basketball','feed-nfl':'football','feed-nhl':'puck','feed-mlb':'baseball','feed-sports':'basketball','pack-match':'football',match:'football',
 'pack-paddock':'tyre','feed-f1':'tyre','feed-drivers':'tyre','feed-race':'tyre','feed-teams':'tyre',
 message:'letter',earthquakes:'quake',
 'pack-night':'koi',pond:'koi',aquarium:'koi',kitchen:'cup',cook:'cup',garden:'plant',routine:'plant',companion:'pet',reading:'book',course:'book','pack-lesson':'book',rehearse:'book',
 night:'moon','night-lcd':'moon','lcd-clock':'clock','split-flap':'clock','sun-and-moon':'moon',quiet:'moon','analog-desk':'clock','world-clock':'clock',stopwatch:'timer',
 'pack-rhythm':'sun','morning-brief':'sun','follow-the-sun':'sun','pack-daylight':'sun',departure:'cloud','pack-outdoor':'cloud',travel:'globe','pack-family':'house',
 focus:'timer',desk:'timer',stretch:'timer',calendar:'calendar','month-board':'calendar',agenda:'calendar',planning:'calendar','day-planner':'calendar','pack-review':'calendar',
 todo:'list',progress:'ring','year-progress':'ring','feed-time':'ring',
 screening:'film','pack-cinema':'film',
 // Lab machines: news, developer, system, radio and space tools.
 'dispatch':'rack-cables','pack-wire':'patch-board','pack-airwaves':'scope','feed-world':'server-aisle','feed-tech':'chip-die','pack-newsroom':'rack-cables','feed-hn':'socket','public-posts':'chip-city','standup':'chip-pins','on-call':'rack-cables','ops-room':'control-panel','pack-ship':'chip-city','github-inbox':'circuit','daily':'circuit','launcher':'slots','pack-check':'socket','studio':'patch-board','sound':'scope','airplay':'slots','tuner-card':'scope','mission-control':'server-aisle','space-numbers':'test-chamber','cam-window':'vacuum-chamber','pack-work':'patch-board'
};
const BY_CATEGORY={news:'server-aisle',sport:'basketball',media:'vinyl',world:'globe',time:'clock',finance:'market',home:'house',productivity:'list',dev:'chip-die',games:'dice',pets:'pet',system:'slots','full-screen':'ring',bar:'grid',icons:'grid'};
const BANNER={focus:'lab-panel',desk:'lab-rack',match:'lion',night:'listener'};
const subject=p=>SUBJECT[p.id]||BY_CATEGORY[p.category]||'grid';
// Short sample readings for the small layout on a card, longest first. The full preview has the real panels.
const READING={
 clock:['21:08'],lcd:['21:08'],utc:['05:08 UTC','05:08'],analog:['21:08'],worldclock:['NYC  BER  TYO','BER  TYO','TYO'],date:['MON 21 DEC','21 DEC'],weekday:['MONDAY','MON'],month:['DECEMBER','DEC'],
 weather:['14° CLOUDY','14°'],sunmoon:['SUNSET 16:47','16:47'],agenda:['09:30 REVIEW','AGENDA','09:30'],event:['09:30 REVIEW','09:30'],focus:['25:00'],seconds:['00:42'],
 dayprogress:['TODAY 63%','63%'],yearprogress:['2026 97%','97%'],daystats:['2h 52m LEFT','2h 52m'],markets:['NASDAQ +0.8%','+0.8%'],headlines:['HEADLINES','LIVE'],
 checklist:['CHECKLIST','LIST'],launch:['T-02:14:00','T-2H'],mission:['NEXT LAUNCH','LAUNCH'],flight:['342 KM'],spacestats:['LAUNCH STATS','STATS'],tuner:['FM 94.3','FM'],
 nowcard:['NOW PLAYING','PLAYING'],nowplaying:['NOW PLAYING','PLAYING'],track:['ON AIR'],pip:['VIDEO'],cam:['LIVE CAM','CAM'],bluesky:['POSTS'],quakes:['QUAKES'],github:['INBOX'],score:['12'],quote:['QUOTE'],text:['NOTE']
};
const FEEDS={hn:'HACKER NEWS',world:'WORLD',tech:'TECH',sports:'SPORT',f1:'F1 NEWS',drivers:'DRIVERS',teams:'TEAMS',race:'RACE',nba:'NBA',nfl:'NFL',nhl:'NHL',mlb:'MLB'};
function readings(w){
 if(w.type==='bulletin'){const f=FEEDS[w.props.channel]||'FEED';return f==='HACKER NEWS'?[f,'HN']:[f,f.split(' ')[0]]}
 if(w.type==='tile'){const name=TARGETS[w.props.target]||'OPEN';return [name,name.split(' ')[0]]}
 if(w.type==='focus')return [(w.props.minutes||25)+':00'];
 if(w.type==='score')return [String(w.props.value??0).padStart(2,'0')];
 if(['pet','plant'].includes(w.type)&&w.props.name)return [w.props.name.toUpperCase()];
 return READING[w.type]||[];
}
function miniLayout(host,scene){
 // The real arrangement, fitted to the lower part of the card so the picture stays clear.
 const plates=[],ws=scene.widgets.filter(w=>!['koi','panel'].includes(w.type)),box={x:Math.min(...ws.map(w=>w.x))};
 // Rows share the height evenly, so short ones still have room for a word.
 const lines=[...new Set(ws.map(w=>w.y))].sort((a,b)=>a-b).filter((y,i,all)=>!i||y-all[i-1]>40),row=y=>{const n=lines.findIndex(t=>y<=t+40);return (n<0?lines.length:n)/lines.length};
 box.w=Math.max(...ws.map(w=>w.x+w.w))-box.x;
 for(const w of scene.widgets){
   if(['koi','panel'].includes(w.type))continue;
   const n=el('div','mini');
   Object.assign(n.style,{left:5+90*(w.x-box.x)/box.w+'%',top:57+39*row(w.y)+'%',width:90*w.w/box.w+'%',height:39*(row(w.y+w.h)-row(w.y))+'%'});
   if(w.type==='markets')n.classList.add('up');
   host.append(n);plates.push([n,w,readings(w)]);
 }
 // Only show a reading that fits at a readable size.
 host.fitLabels=()=>{
   for(const [n,w,words] of plates){
     const wide=n.clientWidth-6,tall=n.clientHeight,big=['lcd','clock','score'].includes(w.type);
     n.textContent='';
     for(const text of words){
       const size=Math.min(big?30:12,wide/(text.length*.62),tall*.92);
       if(size>=10){n.textContent=text;n.style.fontSize=size+'px';break}
     }
     // An analog clock too small for the time shows its face instead.
     if(w.type==='analog'&&!n.textContent&&Math.min(wide,tall)>=12)n.append(icon('dial'));
   }
 };
}
function art(p,large=false){
 const a=el('div','art');a.setAttribute('aria-hidden','true');
 const scene=parse(p.source),picture=subject(p);
 if(large){dotArt(a,BANNER[p.id]||picture,true);return a}
 if(!scene.widgets.length){
   a.classList.add(p.category==='icons'?'iconset':'barset');a.append(previewScreen(p,scene));return a;
 }
 a.classList.add('high');dotArt(a,scene.bar?.wallpaper&&p.id!=='pack-orbit'?(PLATES['cut-'+scene.bar.wallpaper]?'cut-':'')+scene.bar.wallpaper:picture);
 if(scene.widgets.length===1 && ['bulletin','bluesky','quakes','github','daystats'].includes(scene.widgets[0].type)){
   const {type,props}=scene.widgets[0];
   const sample={
     bluesky:{title:'Bluesky',rows:feedSamples.bluesky},
     quakes:{title:'USGS  /  M2.5+',rows:feedSamples.quakes},
     github:{title:'GitHub Inbox',rows:[['12 unread','4 reviews, 2 mentions, 1 assigned']]},
     daystats:{title:'Time Left',rows:[['Day  /  11%','2h 52m today']]}
   };
   const {title,rows}=sample[type]||bulletinExample(props.channel);
   a.classList.add('feed-poster');
   const card=el('div','plate'),head=el('div');
   head.append(el('strong',null,title),el('span',null,'SAMPLE'));
   card.append(head,el('b',null,rows[0][1]));a.append(card);
 }else miniLayout(a,scene);
 return a;
}
function previewScreen(p,scene){
 return p.source.startsWith('RAT 2\nModule Icons')?iconScreen(p,p.source.split('\n')[3].slice(6)):screen(p,scene)
}
function hero(){
 const p=plugins.find(p=>p.id===features[featured])||plugins[0];
 const area=el('section','hero'),cover=el('div','heroArt'),body=el('div','heroCopy'),dots=el('div','indicators');
 area.setAttribute('aria-label','Featured plugins');
 cover.append(art(p,true));
 const tag=el('div','eyebrow');tag.append(ready(p)?'Works on the shared screen':'Made for the Roku app');
 const row=el('div','row');row.append(action('Preview',()=>details(p),'action main','play'),action('Customize',()=>customize(p),'action','tune'),save(p,'action'));
 body.append(tag,el('h1',null,named(p)),el('p',null,stories[p.id]||p.summary),row);
 const choose=i=>{
   const label=document.activeElement.getAttribute('aria-label');
   featured=i;const next=hero();area.replaceWith(next);
   if(label)Array.from(next.querySelectorAll('button')).find(b=>b.getAttribute('aria-label')===label)?.focus({preventScroll:true});
 };
 features.forEach((id,i)=>{const dot=action('Show '+(plugins.find(x=>x.id===id)?.title||id),()=>choose(i),'dot',null,true);dot.setAttribute('aria-current',String(i===featured));dots.append(dot)});
 area.append(cover,body,dots,pager(featured,features.length,choose,false));
 const still=action('',()=>{setStill(!flowPaused);mark()},'circle',null,true),mark=()=>{still.replaceChildren(icon(flowPaused?'play':'pause'));still.setAttribute('aria-label',flowPaused?'Play banner motion':'Pause banner motion');still.title=still.getAttribute('aria-label')};mark();
 if(!calm.matches)area.querySelector('.pager').prepend(still);
 for(const at of ['tl','bl'])area.append(el('i','screw '+at));
 const credit=artCredit(BANNER[p.id]||(subject(p)==='rocket'?'spacex-0':''));
 if(credit.hasChildNodes())area.append(credit);
 return area;
}
// Where the app stands, in the README's words.
function intro(){
 const box=el('section','intro'),copy=el('div','introCopy'),fig=el('figure'),img=el('img'),cap=el('figcaption'),count=plugins.filter(ready).length;
 box.setAttribute('aria-label','About MOD//CAST');
 const row=el('div','row');
 row.append(action('See the '+count+' ready now',()=>{go('catalog');filter='ready';render()},'action main','play'),action('How it will work',()=>instructions(),'action','help'));
 copy.append(el('div','eyebrow','MOD//CAST on your phone'),el('h2',null,'Your phone. The big screen. Your layout.'),
   el('p',null,'Ask your agent for a workspace. Add to it or take things away on the fly, with the model you choose. Then share your phone to a TV: the TV needs no MOD//CAST app, and your phone is the remote.'),
   el('p',null,'MOD//CAST is moving from a Roku app to a phone app. '+count+' of the '+plugins.length+' mods already work on the shared screen in our tests. The others were made for the Roku app and are being moved over.'),row);
 img.src=asset('assets/previews/shared-screen.jpg');img.width=1847;img.height=1346;
 img.alt='A workspace with a clock, checklist, focus timer and calendar, the full-screen music player, and the phone remote';
 const source=el('a',null,'Emperor Vespasian');source.href='https://www.clevelandart.org/art/1929.998';source.target='_blank';source.rel='noopener';
 cap.append("Two TV screens and the phone that runs them, drawn by the app's own code. Portrait: ",source,', Cleveland Museum of Art, CC0.');
 fig.append(img,cap);box.append(copy,fig);return box;
}
function entry(p){
 const c=el('article','entry'),open=action('',()=>details(p),'open');
 const tags=el('div','tagline');tags.append(el('span',null,p.category.replace('-',' ')),el('i'),el('span','kind',kind(p)));
 const cover=art(p);if(ready(p))cover.append(el('span','ready','Ready'));
 open.append(cover,el('h3',null,named(p)),tags);c.append(open,save(p));return c;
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
   for(const id of popular.slice(0,cols*2)){const p=plugins.find(x=>x.id===id);if(p)shelf.append(entry(p))}
   main.append(intro(),hero(),line,shelf);return;
 }
 const words=$('q').value.toLowerCase().trim().split(/\s+/);
 const matches=plugins.filter(p=>(tab!=='saved'||saved.has(p.id))&&(category==='all'||category===p.category)&&(filter==='all'||kind(p)===filter||(filter==='ready'&&ready(p))||(filter==='feeds'&&feedRank(p)>0))&&words.every(w=>(p.title+' '+p.id+' '+p.summary+' '+p.category+' '+kind(p)+' '+p.source).toLowerCase().includes(w)));
 if(filter==='feeds')matches.sort((a,b)=>feedRank(b)-feedRank(a));
 const size=cols*2,count=Math.max(1,Math.ceil(matches.length/size));
 page=Math.min(count-1,page);
 line.append(el('h2',null,(tab==='saved'?'Saved':'Catalog')+' · '+matches.length));
 if(count>1)line.append(pager(page,count,i=>{page=i;render()}));
 const sub=el('div','subnav');
 for(const [type,label] of [['all','All'],['ready','Works on the shared screen'],['feeds','Live feeds'],['Mod pack','Mod packs'],['Layout','Layouts'],['Bar mod','Bars'],['Icon set','Icons']]){
   const b=action(label,()=>{filter=type;page=0;render()},'');b.setAttribute('aria-pressed',String(type===filter));sub.append(b)
 }
 const select=el('select');select.setAttribute('aria-label','Category');
 select.add(new Option('All categories','all'));
 for(const name of [...new Set(plugins.map(p=>p.category))].sort())select.add(new Option(name[0].toUpperCase()+name.slice(1),name));
 select.value=category;select.onchange=()=>{category=select.value;page=0;render()};sub.append(select);
 const gallery=el('div','library');
 for(const p of matches.slice(page*size,page*size+size))gallery.append(entry(p));
 if(!matches.length){const none=tab==='saved'&&!saved.size;gallery.append(notice(none?'paris':'helmet',none?'Bookmark a plugin to keep it here on this device.':'No plugins match these filters.','Browse all',()=>go('catalog')))}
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
 }catch(e){$('main').replaceChildren(notice('mask','Could not load the catalog. Check your connection.','Retry',load));console.error(e)}
}
lastRatio=devicePixelRatio;
load();

function sheet(title,guide=false){
 const d=el('dialog',guide?'detail guide':'detail'),head=el('div','head');
 d.setAttribute('aria-label',title);
 head.append(el('h2',null,title),action('Close',()=>d.close(),'circle','close',true));
 d.append(head);document.body.append(d);d.onclose=()=>d.remove();return d;
}
function instructions(){
 const d=sheet('How it will work',true);
 for(const [heading,body] of [
   ['Nothing to install yet','This is a preview of a trial being built in the open. Here is how it works in our tests.'],
   ['1  ·  Ask your agent','Say what you want on the screen. Your agent builds the workspace, with the model you choose.'],
   ['2  ·  Change it on the fly','Add a mod from Marketplace or take one away. One Undo takes a change back.'],
   ['3  ·  Make it yours','Drag and pinch on the phone, or ask your agent. Customize here shows what each mod can change.'],
   ['4  ·  Share to TV','Your phone is the remote. The TV has to accept screen sharing from your phone.'],
   ['Ready mods','Mods marked “Ready” work on the shared screen in our tests. The others were made for the Roku app and are being moved over.']
 ])d.append(el('h3',null,heading),el('p',null,body));
 d.showModal();
}
// Empty, no-match and error pages: one dot picture, one sentence, one way on.
function notice(picture,words,label,go){
 const box=el('div','nothing'),a=el('div','art');a.setAttribute('aria-hidden','true');dotArt(a,picture,'page');
 const p=el('p',null,words);box.append(a,p,action(label,go,'action main'));return box;
}
function details(p){
 const d=sheet(named(p)),scene=parse(p.source),view=el('div','view'),stage=el('section'),info=el('section');
 const types=new Set(scene.widgets.map(w=>w.type));
 const note=el('small',null,'Sample data in the Roku app’s look · Preview changes carry over to Customize.');
 const explain=el('div','explain');
 const routes={weather:'Weather',sunmoon:'Weather',markets:'Markets',headlines:'Service status',analog:'World clocks',clock:'World clocks',lcd:'World clocks',utc:'World clocks',worldclock:'World clocks',agenda:'Calendar',event:'Calendar',month:'Calendar',weekday:'Calendar',date:'Calendar',mission:'Mission control',flight:'The launch',tuner:'Radio tuner',cam:'The live video',spacestats:'Space analytics'};
 const examples={weather:'Review the forecast and open nearby live cameras.',sunmoon:'Review the forecast and daylight conditions.',markets:'Browse market groups and inspect the price chart.',agenda:'Review your day and manage events.',event:'Review upcoming appointments.',worldclock:'Compare local times across cities.',focus:'See the remaining time from across the room.',checklist:'Read your entire list. Ask the agent to check off a task.',launch:'Enlarge the countdown. Open Space for mission details.',tile:'Open this destination with the remote.'};
 // What OK does on the shared screen, from the phone app's own widgets.
 const here={focus:'Start or pause',seconds:'Start or pause',checklist:'Check off the task',score:'Add one point'};
 let active='';
 explain.setAttribute('aria-live','polite');
 function showAction(w,node){
   active=w.id;
   const value=Array.from(node.querySelectorAll(':scope > span:not(.k,.sky,.moon,.dotbar,.ghost),.zone-strip>span')).map(part=>part.textContent.trim()).filter(Boolean).join('   ·   ');

   if(ready(p)){explain.replaceChildren(el('div','reading',value),el('strong',null,'OK  →  '+here[w.type]));return}
   const target=w.type==='tile'?TARGETS[w.props.target]:routes[w.type]||(['track','nowcard','nowplaying'].includes(w.type)?'Music player during playback':'Full screen');
   explain.replaceChildren(el('div','reading',value),el('strong',null,'OK  →  '+target),el('div',null,examples[w.type]||'Use the remote to open this panel.'));
 }
 const selectable=scene.widgets.filter(w=>!['panel','pip'].includes(w.type)&&(!ready(p)||here[w.type]));
 if(selectable.length)explain.textContent=ready(p)?'Select a panel to see what OK does on the phone remote.':'Select a panel to see what OK opens in the Roku app.';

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
 info.append(el('div','eyebrow',p.category.replace('-',' ')+' / '+kind(p)),el('p',null,p.summary),el('p','state'+(ready(p)?' on':''),ready(p)?'Works on the shared screen in our tests. Nothing to install yet.':'Made for the Roku app. Not on the shared screen yet.'),buttons);
 if(scene.bar?.wallpaper){
   const swap=el('div','try'),label=el('label',null,'Wallpaper '),pick=el('select');
   for(const wall of wallpapers)pick.add(new Option(wall.replaceAll('-',' '),wall));
   pick.value=scene.bar.wallpaper;
   pick.onchange=()=>{scene.bar.wallpaper=pick.value;draw()};
   label.append(pick);swap.append(label);stage.append(swap);
 }
 const tips=[
 ['bulletin','Choose Customize to switch feeds. Scores refresh every minute. Headlines and F1 data refresh every 15 minutes.'],
 ['daystats','Time remaining uses local time. Weeks start on Monday.'],
 ['github','Open Widgets on the paired phone, select GitHub Inbox and tap Connect GitHub. Enter the token only on that screen. Keep it open to share counts.'],
 ['bluesky','Choose Customize to change the public handle. Posts and reposts refresh every five minutes.'],
 ['quakes','Times are UTC. USGS reports refresh every five minutes. Use local alert services for emergencies.'],
 ['cam','The camera still refreshes once a minute. Select it to play the stream.'],
 ['pip','Start a video separately and dock it. The video slot positions the playing stream.'],
 ['score','Scores are manual. Try “Add one point to Home.”'],
 ['agenda','Add meetings to the MOD//CAST calendar to populate the agenda.'],
 ['event','The next event comes from your MOD//CAST calendar.'],
 ['nowcard','Tune in to a station first to see the playing track.'],
 ['worldclock','Choose your cities in Customize. The clocks use each city’s local time.'],
 ['focus',ready(p)?'Press OK on the timer to start or pause it.':'The timer starts when it is added. Change its minutes to restart it.'],
 ['koi','Try a different fish count, or turn off the pond in Customize.'],
 ['pet','Give your pet a name in Customize. Ask your agent to feed it.'],
 ['plant','Name your plant in Customize. Ask your agent to water it.']
 ].filter(([type])=>types.has(type)).map(([,tip])=>tip);
 const prompt=p.category==='icons'?'Apply the '+p.title+' rail icons.':p.category==='bar'?'Add '+p.title+' to my current workspace.':'Create a workspace called '+p.title+' with the '+p.id+' mod and save it.';
 const words=el('p',null,prompt);
 const copy=action('Copy request',async()=>{
   try{await navigator.clipboard.writeText(prompt);copy.textContent='Copied'}
   catch{window.getSelection().selectAllChildren(words);copy.textContent='Copy selected text'}
 },'browse','copy');
 info.append(el('h3',null,'What you would ask your agent'),words,copy);
 for(const tip of tips.slice(0,2))info.append(el('p',null,tip));
 info.append(action('How it will work',instructions,'browse','help'));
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
