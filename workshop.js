// Edits are local. Only known components from the reviewed catalog can be inserted.
function customize(plugin) {
  const dlg = el('dialog'); dlg.id = 'bench'; dlg.setAttribute('aria-labelledby','bench-title');
  dlg.style.setProperty('--c', HUES[plugin.category] || '#7dff9a');
  const initial = parse(plugin.source);
  const draft = structuredClone(initial);
  const icons = plugin.source.startsWith('RAT 2\nModule Icons');
  let style = icons ? plugin.source.split('\n')[3].slice(6) : '';
  let title = plugin.title, selected = 0;
  const components = plugins.flatMap(p => parse(p.source).widgets.map(w => ({w, name:p.title+' / '+w.id})));
  const button = (name, action, cls='') => {
    const b = el('button','btn '+cls,name); b.type='button'; b.onclick=action; return b;
  };
  const head=el('div','titleline'), heading=el('h2',null,'Customize · '+plugin.title);
  heading.id='bench-title';
  head.append(heading,button('Close',()=>dlg.close()));
  const grid=el('div','benchgrid'), main=el('section'), fields=el('section','fields');
  const preview=el('div'), selector=el('div','acts selector'), status=el('p');
  status.setAttribute('role','status');
  const source=el('pre'), details=el('details'), actions=el('div','acts');
  details.append(el('summary',null,'Generated .rat'),source);
  const copy=button('Copy .rat',async()=>{
    try {await navigator.clipboard.writeText(source.textContent);status.textContent='Copied. Paste the file into the MOD//CAST agent.'}
    catch {details.open=true;window.getSelection().selectAllChildren(source);status.textContent='Copy the selected source.'}
  },'primary');
  const save=button('Download',()=>{
    const a=el('a');a.download=plugin.id+'-custom.rat';
    a.href=URL.createObjectURL(new Blob([source.textContent],{type:'text/plain;charset=utf-8'}));
    a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  });
  actions.append(copy,save,button('Reset',()=>{dlg.close();customize(plugin)}));
  main.append(preview,selector,status,actions,details,el('p',null,icons?'Ask the agent to apply the chosen rail style.':'Preview uses sample data. Paste the .rat into MOD//CAST and ask the agent to apply it to a new workspace. Your changes stay in this tab until you copy or download.'));
  grid.append(main,fields);dlg.append(head,grid);document.body.append(dlg);
  dlg.onclose=()=>dlg.remove();
  function field(label,value,set,options=null,wide=false) {
    const wrap=el('label',wide?'wide':'',label);
    const input=el(options?'select':label==='Text'?'textarea':'input');
    input.setAttribute('aria-label',label);
    if(options) for(const v of options)input.add(new Option(String(v),String(v)));
    if(input.tagName==='TEXTAREA')input.rows=5;
    input.value=value;
    input.oninput=()=>{set(input.value);draw()};
    wrap.append(input);fields.append(wrap);return input;
  }
  const range=(min,max)=>Array.from({length:max-min+1},(_,i)=>i+min);
  function controls() {
    fields.replaceChildren();selector.replaceChildren();
    field('Layout title',title,v=>title=v,null,true).maxLength=22;
    if(!icons){
      field('Workspace wallpaper',draft.bar?.wallpaper||'unchanged',v=>{
        if(v==='unchanged'){
          if(draft.bar){delete draft.bar.wallpaper;if(!Object.keys(draft.bar).length)draft.bar=null}
        }else{draft.bar??={};draft.bar.wallpaper=v}
      },['unchanged',...wallpapers],true);
    }
    if(icons){
      field('Rail style',style,v=>style=v,plugins.filter(p=>p.source.includes('Module Icons')).map(p=>p.source.split('\n')[3].slice(6)),true);
      return;
    }
    const ws=draft.widgets;
    const pick=i=>{selected=i;controls();draw()};
    ws.forEach((w,i)=>{
      const b=button(w.id,()=>pick(i));b.setAttribute('aria-pressed',String(selected===i));selector.append(b);
    });
    if(draft.bar){
      const b=button('Bar',()=>pick(-1));b.setAttribute('aria-pressed',String(selected===-1));selector.append(b);
    }
    if(selected===-1){
      const bar=draft.bar;
      for(const [k,vals] of [['dock',['top','left','right']],['size',['normal','compact','large']],...['brand','weather','feed','lamps','launch','clock'].map(k=>[k,['show','hide']])]){
        const bool=vals[0]==='show';
        field(k,bool?(bar[k]===false?'hide':'show'):bar[k]||vals[0],v=>bar[k]=bool?v==='show':v,vals);
      }
    } else if(ws.length) {
      const w=ws[selected], p=w.props;
      const replace=field('Swap component','Keep '+w.type,()=>{},['Keep '+w.type,...components.map(c=>c.name)],true);
      replace.onchange=()=>{
        if(!replace.selectedIndex)return;
        const other=components[replace.selectedIndex-1].w;
        w.type=other.type;w.props=structuredClone(other.props);pick(selected);
      };
      for(const [k,label,base,max] of [['x','Column',44,10],['y','Row',88,5],['w','Width',-8,10],['h','Height',-8,5]]){
        const pos=k==='x'||k==='y';
        field(label,(w[k]-base)/120+(pos?1:0),v=>w[k]=base+120*(+v-(pos?1:0)),range(1,max));
      }
      if('text' in p)field('Text',p.text,v=>p.text=v,null,true).maxLength=({checklist:240,score:24})[w.type]||80;
      if(['plant','pet'].includes(w.type))field('Name',p.name||'',v=>p.name=v,null,true).maxLength=16;
      if(w.type==='worldclock')field('Cities · up to four',p.cities||'LOCAL,NEW YORK,BERLIN,TOKYO',v=>p.cities=v.toUpperCase(),null,true).maxLength=80;
      if(w.type==='bulletin'){
        const choose=field('Feed',p.channel,v=>p.channel=v,Object.keys(bulletinSamples),true);
        for(const option of choose.options)option.textContent=bulletinSamples[option.value][0];
      }
      if(w.type==='bluesky')field('Public Bluesky handle',p.handle||'',v=>p.handle=v.trim().replace(/^@/,'').toLowerCase(),null,true).maxLength=65;
      if(w.type==='cam')field('City · blank for the nearest',p.city||'',v=>{if(v.trim())p.city=v.trim();else delete p.city},null,true).maxLength=24;
      if(w.type==='tile')field('Destination',p.target,v=>p.target=v,Object.keys(TARGETS),true);
      for(const [kind,k,label,lo,hi] of [['focus','minutes','Minutes',1,180],['score','value','Points',0,9999],['koi','fish','Fish',1,3]])if(w.type===kind){
        const input=field(label,p[k]??lo,v=>p[k]=v===''?null:+v);input.type='number';input.min=lo;input.max=hi;
      }
      if(['clock','lcd'].includes(w.type))field('Hours',p.format||'24',v=>p.format=v,['12','24']);
      if(['clock','analog','lcd'].includes(w.type))field('Seconds',p.seconds?'on':'off',v=>p.seconds=v==='on',['on','off']);
      if(w.type==='koi')field('Pond',p.pond===false?'off':'on',v=>p.pond=v==='on',['on','off']);
      if(!['tile','panel','koi','image','pet','plant','pip','mission','flight','tuner','cam','spacestats','bluesky','quakes','github','bulletin','daystats'].includes(w.type)){
        field('Ink',p.role||'ink',v=>p.role=v,['ink','text','muted']);
        if(!['worldclock','agenda','nowcard','lcd','analog'].includes(w.type))field('Font size',p.size||32,v=>p.size=+v,range(16,120));
      }
      field('Border',p.border||0,v=>p.border=+v,range(0,8));
      if(w.type!=='pip')field('Background',p.plate===false?'off':'on',v=>p.plate=v==='on',['on','off']);
      if(ws.length>1)fields.append(button('Remove',()=>{ws.splice(selected,1);pick(0)}));
    }
    if(ws.length<12){
      const add=field('Add from another layout','Choose a component',()=>{},['Choose a component',...components.map(c=>c.name)],true);
      add.onchange=()=>{
        if(!add.selectedIndex)return;
        const w=structuredClone(components[add.selectedIndex-1].w);
        let i=1;while(ws.some(x=>x.id===w.id))w.id=w.type+'-'+i++;
        ws.push(w);
        outer: for(let row=w.type==='tile'?0:1;row<5;row++)for(let col=0;col<10;col++){
          w.x=44+120*col;w.y=88+120*row;
          if(!problem())break outer;
        }
        pick(ws.length-1);
      };
    }
  }
  function problem(){
    if(!/^[A-Za-z0-9][A-Za-z0-9 -]{0,21}$/.test(title))return 'Start the title with a letter or digit. Use up to 22 letters, digits, spaces or dashes.';
    const ws=draft.widgets;
    if(ws.filter(w=>w.type==='pip').length>1)return 'Only one video can play at a time.';
    const side=({compact:109,large:154})[draft.bar?.size]||128;
    for(const w of ws){
      const p=w.props;
      if(w.x+w.w>1280||w.y+w.h>720)return w.id+' extends outside the screen.';
      if(w.y<208&&w.type!=='tile')return 'Leave row 1 for shortcuts.';
      if((draft.bar?.dock==='left'&&w.x<side)||(draft.bar?.dock==='right'&&w.x+w.w>1280-side))return w.id+' overlaps the bar.';
      if(['bluesky','quakes','github','bulletin','daystats'].includes(w.type)&&(w.w<472||w.h<232))return 'Use four columns and two rows or more for feeds.';
      if(w.type==='bulletin'&&!Object.hasOwn(bulletinSamples,p.channel))return 'Choose a feed.';
      if(w.type==='bluesky'&&!validPublicHandle(p.handle))return 'Enter a public handle such as bsky.app.';
      if(w.w<({agenda:232,nowcard:352,worldclock:232,pip:160,lcd:160,sunmoon:232,mission:352,flight:232,tuner:352,cam:232,spacestats:352}[w.type]||40)||(w.type==='flight'&&w.h<232))return 'Widen '+w.id+' to fit its content.';
      const conflict=ws.find(o=>o!==w&&w.type!=='panel'&&o.type!=='panel'&&w.x<o.x+o.w&&o.x<w.x+w.w&&w.y<o.y+o.h&&o.y<w.y+w.h);
      if(conflict)return w.id+' overlaps '+conflict.id+'. Move or resize one.';
      for(const key of ['text','name'])if(key in p&&(!p[key].trim()||p[key].includes('://')||/[\x00-\x09\x0b-\x1f\x7f]/.test(p[key])||(w.type!=='checklist'&&p[key].includes('\n'))))return 'Enter plain text without links for '+w.id+'.';
      for(const [k,min,max] of [['value',0,9999],['minutes',1,180],['fish',1,3]])if(k in p&&(!Number.isInteger(p[k])||p[k]<min||p[k]>max))return 'Use '+min+' to '+max+' for '+k+'.';
      if('city' in p&&!/^[A-Za-z][A-Za-z .'-]{0,23}$/.test(p.city))return 'Name one Live cams city, or leave it blank.';
      if('cities' in p){
        const names=p.cities.split(',').map(n=>n.trim().toUpperCase());
        if(names.length>4||names.some(n=>!cityList.includes(n)))return 'Choose up to four cities from '+cityList.join(', ')+'.';
      }
    }
    return '';
  }
  function draw(){
    const ws=draft.widgets;
    draft.dock=draft.bar?.dock||'top';
    const canvas=icons?iconScreen(plugin,style):screen(plugin,draft);
    canvas.querySelectorAll('.w').forEach((node,i)=>{
      node.classList.toggle('chosen',i===selected);
      node.onclick=()=>{selected=i;controls();draw()};
    });
    preview.replaceChildren(canvas,artCredit(draft.bar?.wallpaper));
    const lines=['RAT 2',icons?'Module Icons':'Module Scene','Title '+title];
    if(icons)lines.push('Style '+style);
    if(draft.bar)lines.push('Bar '+JSON.stringify(draft.bar));
    for(const w of ws)lines.push(['Add',w.id,w.type,w.x,w.y,w.w,w.h,JSON.stringify(w.props)].join(' '));
    const code=lines.join('\n')+'\n';
    const error=problem()||(code.length>3000||JSON.stringify(draft).length>2800?'Shorten this layout for TV storage.':'');
    status.textContent=error||(icons?'Rail icon pack':ws.length+' of 12 widgets · '+(ws.length>4||ws.some(w=>w.y===88)?'Use an empty workspace.':'Fits beside eight shortcuts.'));
    status.classList.toggle('error',!!error);
    save.disabled=copy.disabled=!!error;
    source.textContent=error?'Resolve the highlighted issue before exporting.':code;
  }
  controls();draw();dlg.showModal();
}
const cityList='LOCAL|UTC|BERLIN|TOKYO|SYDNEY|NEW YORK|CHICAGO|DENVER|PHOENIX|LOS ANGELES|ANCHORAGE|HONOLULU|MOSCOW|NEW DELHI|HANOI|BEIJING|SAO PAULO|RIO DE JANEIRO'.split('|');
