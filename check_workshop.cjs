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
    assert.equal(await page.locator('.shelf .entry').count(),5);
    await page.getByText('Preview',{exact:true}).click();
    await page.locator('.try button').first().click();
    assert.equal(await page.locator('.detail .koi img').count(),1);
    await page.locator('.detail .main').click();
    assert.match(await page.locator('#bench pre').textContent(),/"fish":1/);
    await page.keyboard.press('Escape');
    const sources=await page.evaluate(()=>plugins.map(p=>{
      details(p);
      document.querySelector('dialog[open] .main').click();
      const d=document.querySelector('dialog[open]');
      const source=d.querySelector('pre').textContent;
      d.close();
      return source;
    }));
    await page.locator('nav [data-tab=catalog]').click();
    await page.getByText('Mod packs',{exact:true}).click();
    assert.equal(await page.locator('.entry').count(),10);
    await page.getByLabel('Next page').click();
    assert.equal(await page.locator('.entry').count(),5);
    await page.keyboard.press('/');
    await page.keyboard.type('Match broadcast');
    await page.locator('.entry .open').first().click();
    await page.getByLabel('Increase Home').click();
    await page.locator('.detail .main').click();
    assert.match(await page.locator('#bench pre').textContent(),/"value":1/);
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
    assert.equal(await page.getByText('Download',{exact:true}).isDisabled(),true);
    await page.getByLabel('Column',{exact:true}).selectOption('1');
    await page.getByRole('button',{name:/^timer$/i}).click();
    await page.getByLabel('Minutes').fill('42');
    const download=page.waitForEvent('download');
    await page.getByText('Download',{exact:true}).click();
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
    assert.deepEqual(errors,[]);
    execFileSync('python3',['-c','import sys,json,catalog; [catalog.validate(s) for s in json.load(sys.stdin)]'],{input:JSON.stringify(sources)});
    console.log('PASS',plugins.length,'exports, collision guard, timer, download, component swap and mobile width');
  } finally {
    await browser.close();
    fs.rmSync(tmp,{recursive:true,force:true});
  }
})().catch(e=>{console.error(e);process.exitCode=1});
