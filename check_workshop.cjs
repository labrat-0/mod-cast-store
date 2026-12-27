// From this directory run node check_workshop.cjs with Playwright on NODE_PATH.
// Use an isolated offline copy. No paired device, internet or user data required.
const {chromium} = require('playwright');
const {execFileSync} = require('node:child_process');
const {pathToFileURL} = require('node:url');
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const assert = require('node:assert/strict');

(async()=>{
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(),'mod-cast-'));
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium'});
  try {
    const file = path.join(tmp,'workshop.html');
    execFileSync('python3',['offline.py',file]);
    const page = await browser.newPage({viewport:{width:1280,height:850},offline:true});
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.setDefaultTimeout(10000);
    await page.goto(pathToFileURL(file).href);
    const plugins=JSON.parse(fs.readFileSync('catalog.json')).plugins;
    await page.waitForSelector('.hero');
    assert.equal(await page.locator('.shelf .entry').count(),10);
    await page.waitForFunction(()=>document.querySelectorAll('canvas[data-painted]').length>=10);
    const art=await page.evaluate(()=>plugins.filter(p=>!PICTURES[subject(p)]&&!PLATES[subject(p)]).map(p=>p.id));
    assert.deepEqual(art,[]);
    // Dots stay one canvas pixel to one device pixel.
    assert.deepEqual(await page.evaluate(()=>[...document.querySelectorAll('canvas[data-painted]')].filter(c=>Math.abs(c.getBoundingClientRect().width*devicePixelRatio-c.width)>.05).length),0);
    assert.equal(await page.locator('.inks').count(),0);
    // Banner motion can be paused, and the choice is kept.
    await page.getByRole('button',{name:'Pause banner motion'}).click();
    assert.equal(await page.evaluate(()=>localStorage.getItem('mod.still')),'1');
    await page.reload();
    await page.getByRole('button',{name:'Play banner motion'}).waitFor();
    await page.evaluate(()=>details(plugins.find(p=>p.id==='pack-dusk')));
    await page.locator('.detail .event').click();
    assert.match(await page.locator('.explain').innerText(),/Calendar/);
    assert.match(await page.locator('.reading').innerText(),/Project review/);
    await page.getByText('Enlarge preview',{exact:true}).click();
    await page.getByText('Show details',{exact:true}).click();
    await page.locator('.try select').selectOption('spacex-6');
    await page.locator('.detail .main').click();
    assert.match(await page.locator('#bench pre').textContent(),/"wallpaper":"spacex-6"/);
    await page.getByLabel('Workspace wallpaper').selectOption('aurora');
    assert.match(await page.locator('#bench pre').textContent(),/"wallpaper":"aurora"/);
    await page.keyboard.press('Escape');
    assert.match(await page.locator('.lab').innerText(),/nothing to install yet/);
    assert.ok(await page.locator('.intro img').evaluate(async i=>{i.loading='eager';await i.decode();return i.naturalWidth>0}));
    await page.evaluate(()=>details(plugins.find(p=>p.id==='focus')));
    await page.locator('.detail .w.focus').click();
    assert.match(await page.locator('.explain').innerText(),/Start or pause/);
    await page.keyboard.press('Escape');
    // Home leads with mods that work today.
    assert.deepEqual(await page.evaluate(()=>[...features,...popular].filter(id=>!READY.has(id))),[]);
    await page.getByLabel('Show Match scoreboard').click();
    await page.locator('.hero .main').click();
    await page.keyboard.press('Escape');
    await page.evaluate(()=>details(plugins.find(p=>p.id==='pack-night')));
    await page.locator('.try button').first().click();
    assert.equal(await page.locator('.detail .koi img').count(),1);
    await page.locator('.detail .main').click();
    assert.match(await page.locator('#bench pre').textContent(),/"fish":1/);
    await page.keyboard.press('Escape');
    await page.evaluate(()=>details(plugins.find(p=>p.id==='feed-hn')));
    assert.match(await page.locator('.feed-card').innerText(),/Hacker News/);
    await page.getByText('Big-screen layout',{exact:true}).click();
    await page.getByText('Show card',{exact:true}).click();
    await page.locator('.detail .main').click();
    await page.getByLabel('Feed',{exact:true}).selectOption('race');
    assert.match(await page.locator('#bench pre').textContent(),/"channel":"race"/);
    await page.keyboard.press('Escape');
    const overflow=await page.evaluate(async()=>{
      const issues=[];
      for(const p of plugins.filter(p=>parse(p.source).bar?.wallpaper)){
        details(p);
        const dialog=document.querySelector('dialog[open]');
        dialog.classList.add('wide-view');
        await document.fonts.ready;
        for(const n of dialog.querySelectorAll('.w,.tvbar,.tvbar .part')){
          if(n.scrollWidth>n.clientWidth+1||n.scrollHeight>n.clientHeight+1)issues.push(p.id+' '+n.className);
        }
        dialog.close();
      }
      return issues;
    });
    assert.deepEqual(overflow,[]);
    const sources=await page.evaluate(()=>plugins.map(p=>{
      details(p);
      document.querySelector('dialog[open] .main').click();
      const d=document.querySelector('dialog[open]');
      const source=d.querySelector('pre').textContent;
      d.close();
      return source;
    }));
    await page.locator('nav [data-tab=catalog]').click();
    // The mods marked for the shared screen are the ones the README lists.
    const listed=fs.readFileSync('README.md','utf8').split('## Ready now')[1].split('\n## ')[0].match(/plugins\/[a-z0-9-]+(?=\.rat)/g).map(s=>s.slice(8)).sort();
    assert.deepEqual(await page.evaluate(()=>plugins.filter(ready).map(p=>p.id).sort()),listed);
    assert.equal(await page.evaluate(()=>READY.size),listed.length);
    await page.getByRole('button',{name:'Works on the shared screen',exact:true}).click();
    assert.match(await page.locator('.line h2').innerText(),new RegExp('· '+listed.length+'$'));
    assert.equal(await page.locator('.entry .ready').count(),await page.locator('.entry').count());
    await page.getByText('Live feeds',{exact:true}).click();
    assert.match(await page.locator('.library').innerText(),/Game Day/i);
    await page.fill('#q','NFL scoreboard');
    assert.equal(await page.locator('.entry').count(),1);
    assert.match(await page.locator('.feed-poster').textContent(),/NFL/);
    await page.fill('#q','');
    await page.getByText('Mod packs',{exact:true}).click();
    assert.equal(await page.locator('.entry').count(),10);
    await page.getByLabel('Next page').click();
    assert.equal(await page.locator('.entry').count(),10);
    await page.getByLabel('Next page').click();
    assert.equal(await page.locator('.entry').count(),plugins.filter(p=>p.id.startsWith('pack-')).length-20);
    await page.keyboard.press('/');
    await page.keyboard.type('Match broadcast');
    await page.locator('.entry .open').first().click();
    await page.getByLabel('Increase Home').click();
    await page.locator('.detail .main').click();
    assert.match(await page.locator('#bench pre').textContent(),/"value":1/);
    await page.keyboard.press('Escape');
    await page.getByText('All',{exact:true}).click();
    await page.fill('#q','Bluesky Feed');
    await page.locator('.entry .open').first().click();
    await page.locator('.detail .main').click();
    const handle=page.getByLabel('Public Bluesky handle');
    await handle.fill('https://example.test');
    assert.equal(await page.getByText('Download .rat',{exact:true}).isDisabled(),true);
    await handle.fill('@Example.Bsky.Social');
    assert.match(await page.locator('#bench pre').textContent(),/"handle":"example.bsky.social"/);
    assert.equal(await page.getByText('Download .rat',{exact:true}).isEnabled(),true);
    const feedDownload=page.waitForEvent('download');
    await page.getByText('Download .rat',{exact:true}).click();
    const feedSource=fs.readFileSync(await (await feedDownload).path(),'utf8');
    assert.match(feedSource,/"handle":"example.bsky.social"/);
    sources.push(feedSource);
    await page.keyboard.press('Escape');
    await page.fill('#q','Workplace');
    await page.locator('.entry .open').first().click();
    await page.locator('.try input').first().check();
    await page.getByText('15 min',{exact:true}).click();
    await page.locator('.detail .main').click();
    assert.match(await page.locator('#bench pre').textContent(),/\[x\] Pick one/);
    assert.match(await page.locator('#bench pre').textContent(),/"minutes":15/);
    await page.getByLabel('Column',{exact:true}).selectOption('2');
    assert.match(await page.locator('#bench .error').innerText(),/overlaps/);
    assert.equal(await page.getByText('Download .rat',{exact:true}).isDisabled(),true);
    await page.getByLabel('Column',{exact:true}).selectOption('1');
    await page.getByRole('button',{name:/^timer$/i}).click();
    await page.getByLabel('Minutes').fill('42');
    const download=page.waitForEvent('download');
    await page.getByText('Download .rat',{exact:true}).click();
    const custom=fs.readFileSync(await (await download).path(),'utf8');
    assert.match(custom,/"minutes":42/);
    sources.push(custom);
    await page.getByLabel('Swap component').selectOption({label:'Match scoreboard / home'});
    assert.match(await page.locator('#bench pre').textContent(),/Add timer score /);
    sources.push(await page.locator('#bench pre').textContent());
    await page.setViewportSize({width:360,height:740});
    assert.equal(await page.locator('#bench').evaluate(el=>el.scrollWidth-el.clientWidth),0);
    await page.keyboard.press('Escape');
    await page.locator('nav [data-tab=home]').click();
    // Step round to the first feature, the one a reload shows.
    while(await page.locator('.hero .dot').first().getAttribute('aria-current')!=='true')await page.getByLabel('Next feature').click();
    await page.locator('.hero .save').click();
    await page.reload();
    await page.waitForSelector('.hero');
    assert.equal(await page.locator('.hero .save').getAttribute('aria-pressed'),'true');
    await page.locator('nav [data-tab=saved]').click();
    assert.equal(await page.locator('.entry').count(),1);
    await page.locator('.entry .open').click();
    assert.equal(await page.locator('.detail').evaluate(el=>el.scrollWidth-el.clientWidth),0);
    await page.keyboard.press('Escape');
    await page.locator('#install').click();
    await page.waitForSelector('dialog.guide');
    await page.keyboard.press('Escape');
    await page.locator('nav [data-tab=catalog]').click();
    for(const width of [320,390,768,1024,1280]){
      await page.setViewportSize({width,height:800});
      await page.waitForTimeout(100);
      assert.equal(await page.evaluate(()=>document.body.scrollWidth),width);
    }
    // Serve the real storefront locally through Playwright. Intercept all provider calls.
    const online=await browser.newPage({viewport:{width:360,height:800}});
    online.setDefaultTimeout(5000);
    online.on('pageerror',e=>errors.push(e.message));
    const requests=[];
    await online.route('**/*',route=>{
      const url=new URL(route.request().url());
      if(url.hostname==='preview.test'){
        const file=path.join(__dirname,url.pathname==='/'?'index.html':url.pathname);
        return fs.existsSync(file)?route.fulfill({path:file}):route.abort();
      }
      requests.push(url.hostname);
      const json=url.hostname==='public.api.bsky.app' ?
        {feed:[{post:{record:{text:'private test phrase',createdAt:'2026-12-22'},author:{handle:'example.test'}}}]} :
        {features:[{properties:{time:10000,title:'M 3.0 - Sample district'}}]};
      return route.fulfill({json,headers:{'Access-Control-Allow-Origin':'*'}});
    });
    await online.goto('https://preview.test/');
    await online.waitForSelector('.hero');
    const open=id=>online.evaluate(id=>details(plugins.find(p=>p.id===id)),id);
    await open('github-inbox');
    await online.getByText('Show disconnected').click();
    assert.match(await online.locator('.feed-card').innerText(),/Connect GitHub/);
    await online.keyboard.press('Escape');
    await open('public-posts');
    await online.getByLabel('Preview public handle').fill('@example.test');
    assert.deepEqual(requests,[]);
    await online.getByRole('button',{name:'Load latest'}).click();
    await online.getByText('private test phrase').waitFor();
    await online.locator('.detail .main').click();
    const exported=await online.locator('#bench pre').textContent();
    assert.match(exported,/"handle":"example.test"/);
    assert.doesNotMatch(exported,/private test phrase/);
    await online.keyboard.press('Escape');
    await open('earthquakes');
    await online.getByRole('button',{name:'Load latest'}).click();
    await online.getByText('M 3.0 - Sample district').waitFor();
    assert.deepEqual(requests,['public.api.bsky.app','earthquake.usgs.gov']);
    assert.ok(await online.locator('dialog[open]').evaluate(d=>d.scrollWidth<=d.clientWidth));
    await online.close();
    // Without WebGL the banner still shows its picture.
    const plain=await browser.newPage({viewport:{width:1280,height:850}});
    await plain.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(kind,...rest){return kind==='webgl2'?null:get.call(this,kind,...rest)}});
    await plain.goto(pathToFileURL(file).href);
    await plain.waitForSelector('.heroArt canvas[data-painted]');
    assert.ok(await plain.evaluate(()=>{const c=document.querySelector('.heroArt canvas');return c.getContext('2d').getImageData(0,0,c.width,c.height).data.some((v,i)=>i%4<3&&v>60)}));
    await plain.close();
    assert.deepEqual(errors,[]);
    execFileSync('python3',['-c','import sys,json,catalog; [catalog.validate(s) for s in json.load(sys.stdin)]'],{input:JSON.stringify(sources)});
    console.log('PASS',plugins.length,'exports, collision guard, timer, download, component swap and mobile width');
  } finally {
    await browser.close();
    fs.rmSync(tmp,{recursive:true,force:true});
  }
})().catch(e=>{console.error(e);process.exitCode=1});
