// Measuring a route between airfields: distance, flight time and true course of every leg, and the total.
// Loads after app.js and uses its map, texts and el(). Nothing is sent or stored except the cruise speed
// (localStorage, this device only); the route lives in this page until it is closed.

// --- the maths: no page, no map ---
const RouteMath=(()=>{
  const R=6371.0088, KM=1.852, MIN_KT=30, MAX_KT=300, rad=Math.PI/180;
  // great circle (haversine) and the initial true course, 1 to 360 degrees
  function leg(a,b){
    const p=a.lat*rad, q=b.lat*rad, l=(b.lon-a.lon)*rad;
    const h=Math.sin((q-p)/2)**2+Math.cos(p)*Math.cos(q)*Math.sin(l/2)**2, km=2*R*Math.asin(Math.min(1,Math.sqrt(h)));
    const c=Math.atan2(Math.sin(l)*Math.cos(q),Math.cos(p)*Math.sin(q)-Math.sin(p)*Math.cos(q)*Math.cos(l))/rad;
    return {km,nm:km/KM,course:Math.round((c+360)%360)||360};
  }
  // points of the great circle about every 50 km, a short leg is a straight line
  function line(a,b){
    const d=leg(a,b).km/R, n=Math.max(1,Math.ceil(d*R/50)), out=[[a.lat,a.lon]];
    const v=x=>{ const p=x.lat*rad, l=x.lon*rad; return [Math.cos(p)*Math.cos(l),Math.cos(p)*Math.sin(l),Math.sin(p)]; }, A=v(a), B=v(b);
    for(let i=1;i<n;i++){
      const s=Math.sin(d*(1-i/n))/Math.sin(d), e=Math.sin(d*i/n)/Math.sin(d), [x,y,z]=A.map((w,k)=>s*w+e*B[k]);
      out.push([Math.atan2(z,Math.hypot(x,y))/rad,Math.atan2(y,x)/rad]);
    }
    out.push([b.lat,b.lon]);
    return out;
  }
  const limits=unit=>unit==='kmh'?[Math.round(MIN_KT*KM),Math.round(MAX_KT*KM)]:[MIN_KT,MAX_KT];
  // what was typed, as a number in the given unit; null when it is no speed or outside the limits
  function parseSpeed(text,unit){
    const s=String(text).trim(); if(!/^\d{1,3}([.,]\d)?$/.test(s)) return null;
    const v=Number(s.replace(',','.')), [lo,hi]=limits(unit);
    return v>=lo&&v<=hi?v:null;
  }
  function convert(v,from,to){
    if(from===to) return v;
    const [lo,hi]=limits(to); return Math.min(hi,Math.max(lo,Math.round(to==='kmh'?v*KM:v/KM)));
  }
  const knots=s=>s.u==='kmh'?s.v/KM:s.v;
  const tenth=x=>Math.round(x*10)/10;
  // The totals add up the values as shown, so the legs always sum to them exactly.
  function plan(points,speed){
    const kt=knots(speed), legs=[], total={nm:0,km:0,min:0};
    for(let i=1;i<points.length;i++){
      const l=leg(points[i-1],points[i]), x={from:points[i-1],to:points[i],nm:tenth(l.nm),km:tenth(l.km),min:Math.max(1,Math.round(l.nm/kt*60)),course:l.course};
      legs.push(x); total.nm+=x.nm; total.km+=x.km; total.min+=x.min;
    }
    total.nm=tenth(total.nm); total.km=tenth(total.km);
    return {legs,total};
  }
  const time=min=>(min>=60?Math.floor(min/60)+' h ':'')+min%60+' min';
  return {leg,line,limits,parseSpeed,convert,plan,time};
})();

const SPEEDKEY='cruise-speed', SPEED_DEFAULT={v:100,u:'kt'};
function readSpeed(){
  try{
    const s=JSON.parse(localStorage.getItem(SPEEDKEY)||'null');
    if(s&&(s.u==='kt'||s.u==='kmh')&&RouteMath.parseSpeed(s.v,s.u)!==null) return {v:Number(s.v),u:s.u};
  }catch(e){}
  return {...SPEED_DEFAULT};
}

window.Route=(()=>{
  let speed=readSpeed(), active=false, points=[], layer=null;
  const root=document.getElementById('routesheet'), body=root.querySelector('.csbody'), meta=root.querySelector('.csmeta');
  const bar=document.getElementById('routebar'), barText=bar.querySelector('.rbtext'), barEnd=bar.querySelector('button');
  const undoBtn=root.querySelector('.rtundo'), foldBtn=root.querySelector('.rtfold'), closeBtn=root.querySelector('.csx');
  const num=n=>n.toLocaleString(lang==='cs'?'cs-CZ':'en-GB',{minimumFractionDigits:1,maximumFractionDigits:1});

  // a number never parts from its unit at the end of a line
  const dist=x=>num(x.nm)+'\u00a0NM ('+num(x.km)+'\u00a0km)', time=min=>RouteMath.time(min).replace(/ /g,'\u00a0');

  // --- cruise speed: the same control in the panel and in the menu, one value ---
  const controls=[];
  function setSpeed(s){
    speed=s; try{ localStorage.setItem(SPEEDKEY,JSON.stringify(s)); }catch(e){}
    controls.forEach(c=>c.show()); draw();
  }
  function speedControl(id){
    const box=el('div','spd'), label=el('label','spdl'), inp=el('input','spdi'), units=el('span','spdu'), err=el('p','spderr');
    inp.id=id; inp.name=id; inp.type='text'; inp.inputMode='decimal'; inp.maxLength=5; inp.autocomplete='off';
    label.htmlFor=id; err.id=id+'-err'; err.setAttribute('role','alert'); inp.setAttribute('aria-describedby',err.id); units.setAttribute('role','group');
    const fail=on=>{ err.textContent=on?t('speedBad'):''; inp.setAttribute('aria-invalid',String(on)); };
    // every valid value counts at once; what is not valid is told when the typing is over, and never stored
    inp.addEventListener('input',()=>{ const v=RouteMath.parseSpeed(inp.value,speed.u); if(v===null) return; fail(false); setSpeed({v,u:speed.u}); });
    inp.addEventListener('change',()=>fail(RouteMath.parseSpeed(inp.value,speed.u)===null));
    const unitBtns=[['kt','kt'],['kmh','km/h']].map(([u,name])=>{
      const b=el('button','',name); b.type='button';
      b.addEventListener('click',()=>{ fail(false); inp.value=''; setSpeed({v:RouteMath.convert(speed.v,speed.u,u),u}); });
      units.append(b); return [u,b];
    });
    box.append(label,inp,units,err);
    const show=()=>{
      // the field being typed in keeps its text ("100," must not turn into "100")
      if(RouteMath.parseSpeed(inp.value,speed.u)!==speed.v){ inp.value=String(speed.v).replace('.',lang==='cs'?',':'.'); fail(false); }
      unitBtns.forEach(([u,b])=>b.setAttribute('aria-pressed',String(u===speed.u)));
    };
    const relabel=()=>{ label.textContent=t('speed'); units.setAttribute('aria-label',t('speedUnit')); if(err.textContent) fail(true); show(); };
    controls.push({show,relabel}); relabel();
    return box;
  }

  // --- the panel: a sheet on phones (it folds to a strip with the total), a floating window on wide screens ---
  const legsBox=el('div','rtlegs'), msg=el('p','rtmsg'), courseNote=el('p','rtnote'), warn=el('p','rtnote rtwarn');
  msg.setAttribute('role','status');
  body.append(speedControl('route-speed'),msg,legsBox,courseNote,warn);
  const panel=Sheets.make(root,{window:true,mini:true,bodyClass:'routeopen',
    focusBack:()=>map?map.getContainer():null,
    // Esc in a field (the search, the speed) must not throw the route away
    skipEsc:e=>!!(e.target&&e.target.matches&&e.target.matches('input,select,textarea')),
    onState:()=>foldLabel(),
    // another sheet (the country picker) only takes the place for a while, see resume
    onClose:handover=>{ if(!handover) finish(); }});
  function foldLabel(){
    const mini=panel.state==='mini', k=mini?'routeUnfold':'routeFold';
    foldBtn.textContent=mini?'▴':'▾'; foldBtn.title=t(k); foldBtn.setAttribute('aria-label',t(k)); foldBtn.setAttribute('aria-expanded',String(!mini));
  }
  foldBtn.addEventListener('click',()=>panel.setState(panel.state==='mini'?'half':'mini'));
  undoBtn.addEventListener('click',()=>{ if(!points.length) return; const p=points.pop(); say(t('routeRemoved')(p.name)); draw(); });
  barEnd.addEventListener('click',()=>end());
  function say(text){ msg.textContent=text; }

  function draw(){
    if(!active) return;
    const {legs,total}=RouteMath.plan(points,speed);
    barText.textContent=t(points.length?'routeMode':'routeModeFirst');
    meta.textContent=t('routeTotal')+': '+dist(total)+' · '+time(total.min);
    legsBox.replaceChildren();
    if(points.length===1) legsBox.append(el('p','rtstart',t('routeStart')+': '+points[0].name));
    legs.forEach(l=>{
      const row=el('div','rtleg');
      row.append(el('div','rtname',l.from.name+' → '+l.to.name),
        el('div','rtval',dist(l)+' · '+time(l.min)+' · '+t('routeCourse')+' '+String(l.course).padStart(3,'0')+'°'));
      legsBox.append(row);
    });
    undoBtn.disabled=!points.length;
    if(panel.state==='mini') panel.fit(); // the total may take one more line in the folded strip
    drawMap();
  }
  function drawMap(){
    if(!map) return;
    if(layer) layer.remove();
    layer=L.layerGroup().addTo(map);
    const path=points.slice(1).flatMap((p,i)=>RouteMath.line(points[i],p).slice(i?1:0));
    if(path.length) for(const [weight,color] of [[7,'#fff'],[3,'#1B2740']]) L.polyline(path,{weight,color,opacity:1,interactive:false}).addTo(layer);
    // one label per place, a round trip shows "1·4"; taps go through it to the airfield's own marker
    const at=new Map(); points.forEach((p,i)=>at.set(p.code,{p,n:[...(at.get(p.code)||{n:[]}).n,i+1]}));
    for(const {p,n} of at.values()) L.marker([p.lat,p.lon],{interactive:false,keyboard:false,zIndexOffset:10000,
      icon:L.divIcon({className:'rtpt',iconSize:[0,0],html:'<span>'+n.join('·')+'</span>'})}).addTo(layer);
  }
  // the whole route in the part of the map that the panel leaves free
  function fit(){
    if(!map||!points.length) return;
    const m=map.getContainer().getBoundingClientRect(), s=root.getBoundingClientRect(), sheetMode=sheetMQ.matches;
    const bottom=sheetMode?Math.max(0,m.bottom-(window.innerHeight-panel.height())):0, left=!sheetMode&&m.width>s.width+300?s.right-m.left:0;
    map.fitBounds(points.map(p=>[p.lat,p.lon]),{paddingTopLeft:[left+40,40],paddingBottomRight:[40,Math.min(bottom,m.height-120)+40],maxZoom:10,animate:false});
  }

  // --- the route ---
  // Places are copied: the route does not change when a country is deselected. `move` = not tapped on the map.
  function add(a,move){
    const last=points[points.length-1];
    if(last&&last.code===a.code){ say(t('routeSame')); return; }
    points.push({code:a.code,name:a.name,lat:a.lat,lon:a.lon});
    say(t('routeAdded')(a.name)); draw(); if(move) fit();
  }
  function start(a,opener){
    if(!map) return;
    if(addMode) addBtn.click(); // placing a new strip and measuring both wait for a tap
    if(!active){ active=true; points=[]; routeAdd=add; bar.hidden=false; }
    msg.textContent='';
    map.closePopup();
    panel.show(opener); relabel(); measureHeader();
    if(a) add(a);
  }
  // the ruler on the map: an empty route, or the panel of the open one
  function open(opener){ if(active&&panel.isOpen()) panel.setState('half'); else start(null,opener); }
  function finish(){
    active=false; points=[]; routeAdd=null; bar.hidden=true; msg.textContent='';
    if(layer){ layer.remove(); layer=null; }
    measureHeader();
  }
  function end(){ if(!active) return; if(panel.isOpen()) panel.close(); else finish(); }
  // After the country picker closes the route comes back. The delay lets its own history.back() land first.
  function resume(){ if(active) setTimeout(()=>{ if(active&&!Sheets.current()){ panel.show(null); draw(); } },300); }
  // rotating a phone or resizing the window across the breakpoint: the other kind of panel, the same route
  sheetMQ.addEventListener('change',()=>{ if(active&&panel.isOpen()){ panel.close(false,true); resume(); } });

  function relabel(){
    msg.textContent=''; // it is in the previous language
    controls.forEach(c=>c.relabel());
    undoBtn.textContent=t('routeUndo'); undoBtn.title=t('routeUndoTitle'); undoBtn.setAttribute('aria-label',t('routeUndoTitle'));
    closeBtn.setAttribute('aria-label',t('routeClose')); closeBtn.title=t('routeClose'); barEnd.textContent=t('routeEnd');
    courseNote.textContent=t('routeCourseNote'); warn.textContent=t('routeWarn');
    foldLabel(); draw();
  }
  const slot=document.getElementById('menuspeed'); slot.append(speedControl('menu-speed'));
  slot.addEventListener('click',e=>e.stopPropagation()); // the unit buttons must not close the menu
  relabel();
  return {start,open,end,resume,relabel,say,active:()=>active};
})();
