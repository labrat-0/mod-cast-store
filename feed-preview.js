const bulletinSamples = {
  hn:['Hacker News', 'Show HN: A small computer built from spare parts', 'What I learned running my own mail server'],
  world:['BBC World', 'Coastal towns share plans for new ferry routes', 'A new rail link brings two cities closer'],
  tech:['BBC Technology', 'Students build a weather station from old phones', 'How museums preserve early computer games'],
  sports:['BBC Sport', 'Relay team sets a new meet record in the final', 'Late goal sends the cup holders through'],
  f1:['BBC Sport / Formula 1', 'Teams prepare for the first practice session', 'How a quick pit stop can change the race'],
  race:['F1 results / Jolpica', 'P1   Alex Green   25 pts', 'P2   Luca Stone   18 pts'],
  drivers:['F1 drivers / Jolpica', 'P1   Luca Stone   182 pts', 'P2   Alex Green   175 pts'],
  teams:['F1 teams / Jolpica', 'P1   Stone Racing   357 pts', 'P2   Atlas Motors   335 pts'],
  nfl:['NFL / ESPN', 'KC 21   at   BUF 17', 'DAL 14   at   NYG 20'],
  nhl:['NHL / ESPN', 'TOR 3   at   MTL 2', 'LA   at   SEA'],
  mlb:['MLB / ESPN', 'NYY 4   at   BOS 2', 'SD   at   SF'],
  nba:['NBA / ESPN', 'BOS 88   at   MIA 81', 'DEN   at   PHX']
};
function bulletinExample(channel) {
  const [title,...lines] = bulletinSamples[channel];
  const times = {
    race:['Sample Grand Prix  /  Finished','Sample Grand Prix  /  Finished'],
    drivers:['Round 9  /  Wins 4','Round 9  /  Wins 3'],
    teams:['Round 9  /  Wins 7','Round 9  /  Wins 2'],
    nfl:['IN PLAY  /  8:42 - 3rd','Final'],
    nhl:['Final OT','9:30 PM EST'],
    mlb:['IN PLAY  /  Top 7th','7:10 PM EST'],
    nba:['IN PLAY  /  3:42 - 4th', '8:00 PM EST']
  };
  return {title,rows:lines.map((line,i)=>[(times[channel]||['12:42 UTC','11:23 UTC'])[i],line])};
}
// Store-only preview. Provider replies are never copied into the .rat or saved.
function validPublicHandle(handle) {
  return typeof handle==='string' && handle.length<=64 && /^([a-z0-9]([a-z0-9-]*[a-z0-9])?[.])+[a-z][a-z0-9-]*[a-z0-9]$/i.test(handle);
}
const feedSamples = {
  bluesky: [
    ['@garden.example', 'The community garden has seedlings to share this weekend.'],
    ['@library.example', 'The reading room stays open until eight tonight.'],
    ['@museum.example', 'Free admission on Sunday. The new exhibit opens at noon.'],
    ['@market.example', 'Find the farmers market on the square.'],
    ['@observatory.example', 'Clear skies tonight. The telescope session starts at dusk.']
  ],
  quakes: [
    ['19:15 UTC', 'M 3.2 - 18 km W of Petrolia, California'],
    ['18:27 UTC', 'M 4.8 - South Pacific Ocean'],
    ['17:50 UTC', 'M 2.7 - 11 km N of Pahala, Hawaii'],
    ['16:13 UTC', 'M 3.1 - Gulf of Alaska'],
    ['14:30 UTC', 'M 4.1 - Mid-Atlantic Ridge']
  ]
};

function feedRows(data, sky) {
  const items = sky ? data?.feed : data?.features;
  if (!Array.isArray(items)) throw Error();
  const rows = [];
  for (const item of items.slice(0,32)) {
    const post = item?.post, event = item?.properties;
    const words = sky ? post?.record?.text : event?.title;
    if (typeof words !== 'string' || !words.trim()) continue;
    let meta;
    if (sky) {
      const by = post?.author?.handle, time = post?.record?.createdAt;
      if (typeof by !== 'string' || typeof time !== 'string') continue;
      meta = time.slice(0,10) + '  @' + by.slice(0,64);
    } else {
      if (!Number.isSafeInteger(event.time) || !Number.isFinite(new Date(event.time).getTime())) continue;
      meta = new Date(event.time).toISOString().slice(5,16).replace('T',' ') + ' UTC';
    }
    rows.push([meta, words.slice(0,400).replace(/\s+/g,' ').trim()]);
    if (rows.length === 6) break;
  }
  if (items.length && !rows.length) throw Error();
  return rows;
}

// Keep layout mode available for positioning. Show a readable card by default.
function feedPreview(dialog, stage, widget, redraw) {
  const sky = widget.type === 'bluesky', github = widget.type === 'github';
  const card = el('div','feed-card'), area = el('div','feed-demo');
  const bar = el('div','feed-label'), status = el('div','feed-status');
  status.setAttribute('role','status');
  const source = el('strong'), badge = el('span');
  bar.append(source,badge);
  const list = el('div','feed-items');
  card.append(bar,list);
  const controls = el('form','feed-controls'), input = el('input');
  let pending;
  function show(rows, label) {
    list.replaceChildren();
    source.textContent = sky ? '@'+widget.props.handle : 'USGS  /  M2.5+  /  PAST DAY';
    badge.textContent = label;
    if (!rows.length) list.append(el('div',null,'No recent items'));
    for (const [stamp, words] of rows) {
      const item = el('div');
      item.append(el('small',null,stamp),el('div',null,words));
      list.append(item);
    }
  }
  function showInbox(connected) {
    source.textContent = 'GITHUB INBOX';
    badge.textContent = 'Sample';
    list.replaceChildren(el('b',null, connected ? '12 unread' : 'Connect GitHub'));
    list.append(el('small',null, connected ? 'Checked 24s ago' : 'Select this card in Widgets on your paired phone.'));
    const totals = el('div','inbox-counts');
    ['Reviews','Mentions','Assigned','Other'].forEach((name,i)=>{
      const column=el('div');
      column.append(el('strong',null,connected ? [4,2,1,5][i] : '-'),el('small',null,name));
      totals.append(column);
    });
    list.append(totals);
  }
  const layout = action('Big-screen layout',()=>{
    area.hidden = !area.hidden;
    stage.hidden=!area.hidden;
    layout.textContent = area.hidden ? 'Show card' : 'Big-screen layout';
    if (area.hidden) redraw();
  },'browse');
  const tabs = el('div','feed-tabs');
  tabs.append(el('strong',null,'Widget preview'), layout);
  stage.hidden=true;
  area.append(card,controls,status);
  const wrap=el('section','feed-wrap');
  stage.replaceWith(wrap);
  wrap.append(tabs,area,stage);
  if (widget.type==='bulletin') {
    const channel=widget.props.channel;
    const example=bulletinExample(channel);
    show(example.rows,'Sample');
    source.textContent=example.title;
    status.textContent=['nba','nfl','nhl','mlb'].includes(channel) ? 'In the Roku app, the TV checks ESPN every minute. Scores may be delayed.' :
      'In the Roku app, the TV checks for updates every 15 minutes and turns the page every 12 seconds.';
    return;
  }
  if (github) {
    let linked=true;
    showInbox(linked);
    const toggle = action('Show disconnected',()=>{
      linked=!linked;
      showInbox(linked);
      toggle.textContent = linked ? 'Show disconnected' : 'Show connected';
    },'browse');
    toggle.type='button';
    controls.append(toggle);
    status.textContent='Sample counts only. Account connection happens on the phone.';
    return;
  }
  const sample = () => show(feedSamples[widget.type], 'Sample');
  sample();
  if (location.protocol === 'file:') {
    status.textContent='Offline preview with sample data. Use Customize to edit the layout.';
    return;
  }
  const load = el('button','browse','Load latest');
  load.type='submit';
  if (sky) {
    input.setAttribute('aria-label','Preview public handle');
    input.value=widget.props.handle;
    input.autocomplete='off';
    input.spellcheck=false;
    input.maxLength=65;
    controls.append(input);
  }
  controls.append(load);
  const hint = sky ? 'Load latest sends this public handle to Bluesky. A successful lookup carries over to Customize.' :
    'Load latest requests a snapshot from USGS. Times are UTC.';
  status.textContent=hint;
  dialog.addEventListener('close',()=>pending?.abort(),{once:true});
  controls.onsubmit=async e=>{
    e.preventDefault();
    if (pending) return;
    const handle=input.value.trim().replace(/^@/,'').toLowerCase();
    if (sky && !validPublicHandle(handle)) {
      status.textContent='Use a public handle such as bsky.app.';
      input.focus();
      return;
    }
    const url=sky ? 'https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed?actor='+encodeURIComponent(handle)+'&filter=posts_no_replies&limit=8' :
      'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson';
    pending=new AbortController();
    const timer=setTimeout(()=>pending.abort(),10000);
    load.disabled=input.disabled=true;
    status.textContent='Checking for updates…';
    try {
      const response=await fetch(url,{signal:pending.signal,credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',cache:'no-store'});
      if (!response.ok) throw Error();
      const rows=feedRows(await response.json(),sky);
      if (!dialog.open || pending.signal.aborted) return;
      if (sky) {
        widget.props.handle=handle;
        input.value=handle;
      }
      show(rows,'Fetched '+new Date().toISOString().slice(11,16)+' UTC');
      status.textContent=sky ? 'Customize will use @'+handle+'. Only the public handle goes into the layout.' :
        'One-time snapshot from USGS. In the Roku app this refreshes every five minutes.';
      if (area.hidden) redraw();
    } catch {
      status.textContent='Could not load the feed. The preview and saved layout are unchanged.';
    } finally {
      clearTimeout(timer);
      pending=null;
      load.disabled=input.disabled=false;
    }
  };
}
