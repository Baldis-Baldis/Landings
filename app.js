const T={
 cs:{title:'Kde jsem přistál',of:'z',onMap:'na mapě',countTitle:(n,t)=>`${n} přistání z ${t} letišť na mapě`,elsewhere:n=>`+${n} jinde`,elsewhereTitle:n=>`${n} přistání u letišť, která teď nejsou na mapě. Otevřít výběr zemí.`,mineAlways:'Vždy zobrazit moje letiště',mineHead:'Moje letiště v dalších zemích',ccLandings:n=>`${n} přistání`,all:'Vše',icaoOnly:'Jen ICAO letiště',slzOnly:'Jen SLZ plochy',customOnly:'Jen vlastní plochy',doneOnly:'Přistál jsem',todoOnly:'Ještě ne',icao:'ICAO letiště',slz:'SLZ / UL plocha',custom:'Vlastní / neveřejná',landed:'Přistál jsem',export:'Záloha do souboru (export)',import:'Načíst zálohu ze souboru (import)',search:'Hledat název nebo kód (LKPR, Kunovice…)',here:'Přistál jsem tady',note:'Poznámka',saved:'Uloženo',imported:'Import hotov',importedAccount:a=>`Převedeno: přistání ${a.landings}, příznaky ${a.flags}, fotky ${a.photos}, plochy ${a.strips}`,bad:'Neplatný soubor',addTitle:'Přidat vlastní plochu',addHint:'Klepnutím na mapu umísti novou plochu, pak ji doplň.',addName:'Název plochy:',addNoName:'Přidání zrušeno – chybí název.',del:'Smazat plochu',delConfirm:'Opravdu smazat tuto vlastní plochu?',newStripDefault:'Nová plocha',shortPh:'Zkratka (např. VLAS)',descPh:'Každý údaj na nový řádek, např.\nDráha: 09/27, 600 m, tráva\nFrekvence: 123,500 MHz\nKontakt: …',cinfo:'Informace o ploše',cedit:'✎ Upravit plochu',cdone:'Hotovo',photoAdd:'+ Přidat fotku',aiTitle:'Dráhy a frekvence',runways:'Dráhy',freqs:'Frekvence',lit:'osvětlená',aiNote:'Jen pro informaci – zdroj OurAirports, může být neúplné nebo zastaralé. Vždy ověř v AIP / VFR příručce.',surf:{asp:'asfalt',con:'beton',grs:'tráva',grv:'štěrk',paved:'zpevněná'},mapOnly:'Jen mapa – schovat seznam',showList:'Zobrazit seznam',countries:'Země',ccTitle:'Zobrazené země',acctGuest:'Data máš jen v tomto zařízení. S účtem je uvidíš na všech zařízeních a můžeš hodnotit letiště.',syncNow:'Teď',menu:'Menu',closedNote:d=>'Zrušeno, už není ve zdroji'+(d?' (od '+d+')':''),closedTag:'zrušeno',closedHead:'Zrušená letiště',otherCountries:'Další země',searchMore:'Další výsledky – upřesněte hledání',searchOffline:'Bez připojení – hledám jen ve vybraných zemích',showAll:c=>'Zobrazit všechna letiště: '+c,credit:w=>'seznam letišť: VFR příručka ŘLP ČR (WEF '+w+') · údaje: OurAirports',photoPrev:'Předchozí',photoNext:'Další',ccGroup:'Seskupovat letiště',ccMany:'Mnoho letišť – mapa může být pomalejší',ccSearch:'Hledat zemi…',ccMine:'Moje a vybrané',ccNone:'Žádná země neodpovídá',ccClear:'Zrušit vše',ccDone:'Hotovo',ccClose:'Zavřít',ccNear:c=>`Sousedé (${c})`,ccRegionAll:'Vybrat vše',ccRegionNone:'Zrušit',ccBig:(n,mb)=>`Vybrané země mají ${n} letišť a stáhne se ${mb} MB dat. Pokračovat?`,ccNbOf:'Sousedé',ccAddAll:'Přidat vše',homeHint:'Vyberte svou domovskou zemi',photoHint:'Přibližte dvěma prsty, dvojité klepnutí vrátí',locate:'Moje poloha',goHome:'Zobrazit domovskou zemi',locWait:'Zjišťuji polohu…',locDenied:'Přístup k poloze je zakázán. Povolíte ho v nastavení prohlížeče.',locNone:'Polohu se nepodařilo zjistit.',locSlow:'Zjištění polohy trvá příliš dlouho.',homePick:'Vybrat',homeSet:'Nastavit jako domovskou zemi',homeIs:'Domovská země',homePanelHint:'Domovskou zemi nastavíte domečkem ⌂ u země.',ccRegions:{central:'Střední Evropa',west:'Západní Evropa',south:'Jižní Evropa',north:'Severní Evropa',east:'Balkán a východ'},ccHint:'Výchozí výběr je domovská země. Česká letiště jsou podle VFR příručky ŘLP ČR, ostatní z databáze OurAirports – u malých ploch můžou být neúplná.',loading:'Načítám letiště…',loadFail:'Zahraniční letiště se nepodařilo načíst',termsMenu:'Podmínky použití',termsShort:'Podmínky',aboutShort:'O aplikaci',aboutMenu:'O aplikaci',privacyShort:'Soukromí',privacyMenu:'Ochrana osobních údajů',feedback:'Napsat nám',admin:'Správa',fbHint:'Návrh, chyba nebo pochvala. Odpověď z aplikace nepřijde, pokud ji chcete, napište na support@mylandings.net.',fbSend:'Odeslat',fbClose:'Zavřít',fbThanks:'Díky, vzkaz je odeslaný.',fbLimit:'Dnes už bylo vzkazů dost, zkuste to zítra.',commReport:'Nahlásit',commReportSend:'Odeslat hlášení',commReportDetails:'Podrobnosti (nepovinné)',commReported:'Nahlášeno, děkujeme.',commAlready:'Už jste to nahlásili.',reason_spam:'Spam',reason_offensive:'Urážlivé',reason_illegal:'Nezákonné',reason_privacy:'Soukromí',reason_copyright:'Autorská práva',reason_other:'Jiné',community:'Od pilotů',commLoading:'Načítám…',commFail:'Nepodařilo se. Zkuste to znovu.',commLimit:'Limit je vyčerpaný, nebo chybí přezdívka.',commUnknown:'Pilot',commYou:'Ty',commHidden:'skryto správcem',commDelete:'Smazat',noRatings:'Zatím bez hodnocení',nRatings:n=>`${n} hodnocení`,starsOf:v=>`${v} z 5 hvězdiček`,rateBtn:'Ohodnotit',editBtn:'Upravit',rateLanded:d=>`Přistál jsi tu ${d}. Ohodnoť to pro ostatní.`,rateLandedNoDate:'Přistál jsi tu. Ohodnoť to pro ostatní.',yourRating:'Tvoje hodnocení',rateNeedLanding:'Hodnotit můžeš po zapsání přistání.',rateNeedAccount:'Hodnotit může přihlášený pilot se zapsaným přistáním.',factsHead:'Vybavení (posledních 24 měsíců)',photosHead:'Fotky pilotů',reviewsHead:'Hodnocení',landedOn:d=>`přistání ${d}`,moreReviews:n=>`Zobrazit dalších ${n}`,pilotsFoot:'Hodnotit může jen pilot, který tu má zapsané přistání. Názory pilotů, ne oficiální údaje, nepoužívat k plánování letu.',reviewDelConfirm:'Smazat hodnocení? Fotky zůstanou v deníku, sdílení se nezmění.',fact_rest:'Restaurace',fact_wc:'WC',fact_fuel:'Palivo',fact_bus:'MHD',fact_bike:'Půjčení kol',fact_stay:'Ubytování',fact_night:'Parkování přes noc',fact_fee:'Poplatek',factConfirmed:(f,n)=>`${f}, ${n===1?'potvrdil 1 pilot':n>=2&&n<=4?`potvrdili ${n} piloti`:`potvrdilo ${n} pilotů`}`,rvfNew:'Ohodnotit letiště',rvfEdit:'Upravit hodnocení',rvfHow:'Jak se ti tu líbilo? *',rvfWords:['Nedoporučuji','Slabé','Dá se','Dobré','Výborné, doporučuji'],rvfWhat:'Co tu je',rvfWhatHint:'Označ, co platilo při tvé návštěvě. Podrobnosti napiš do komentáře.',rvfWhatNote:'Restaurace do 15 min pěšky · MHD do 10 min pěšky · ubytování poblíž · poplatek za přistání · druh paliva do komentáře',rvfComment:'Komentář (nepovinný)',rvfCommentPh:'Povrch, provoz, tipy…',rvfPhotos:'Fotky',rvfShare:'sdílet',rvfUpload:'+ Nahrát novou',rvfWarn:'Uvidí to všichni, i nepřihlášení, spolu s tvou přezdívkou. Upravit nebo smazat můžeš kdykoli.',rvfPublish:'Zveřejnit hodnocení',rvfSave:'Uložit změny',rvfCancel:'Zrušit',rvfDelete:'Smazat hodnocení',rvfBusy:'Ukládám…',rvfNick:'Hodnotit můžeš s přezdívkou. Nastav si ji, vyplněné hodnocení zůstane.',rvfNickBtn:'Nastavit přezdívku',rvfOffline:'Nepodařilo se spojit se serverem (offline?). Hodnocení zůstává vyplněné, zkus to znovu.',rvfNoLanding:'Přistání se ještě nedostalo na server. Hodnocení zůstává vyplněné, zkus to za chvíli znovu.',rvfSharePartial:'Hodnocení je uložené, ale sdílení některých fotek se nepovedlo. Zkus to znovu.',rvfFail:'Hodnocení se nepodařilo uložit. Zůstává vyplněné, zkus to znovu.',photoLimit:'Dosažen limit fotek pro toto letiště',fav:'Oblíbené',want:'Chci navštívit',favOnly:'★ Oblíbené',wantOnly:'◎ Chci navštívit',removePhoto:'Odebrat fotku',diary:'Můj deník',shareOn:'Sdíleno',shareOff:'Jen já',shareDo:'Sdílet fotku s piloty',shareUndo:'Zrušit sdílení fotky',shareConfirm:'Fotku uvidí všichni, i nepřihlášení, s tvou přezdívkou.',shareNoLanding:'Sdílet můžeš po zapsání přistání.',shareNoAccount:'Sdílet můžeš s účtem a přezdívkou.',shareCustom:'Fotky vlastních ploch zůstávají soukromé.',photoDelConfirm:'Smazat fotku z deníku?',photoDelShared:'Smazat fotku? Zmizí z deníku i z Od pilotů.',picUploading:'nahrávám…',storageFull:'Úložiště je plné – zkus menší fotku nebo smaž starší záznamy',syncing:'Synchronizuji…',synced:'Synchronizováno',syncErr:'Sync selhal – zkus ⟳',enet:'Nelze se spojit se serverem (offline?)',ephoto:'Fotku se nepodařilo nahrát, zkusím to znovu',readOnly:'Uloženo jen v tomto zařízení',leaveUnsent:'Některé změny se ještě neodeslaly a odhlášením se z tohoto zařízení smažou. Přesto se odhlásit?',leavePhotos:'Některé fotky se ještě nenahrály a odhlášením se z tohoto zařízení smažou. Přesto se odhlásit?',syncTitle:'Synchronizovat teď',dateFmt:d=>{const[y,m,x]=d.split('-');return`${+x}. ${+m}. ${y}`},src:'Seznam českých letišť a ploch podle VFR příručky ŘLP ČR (stav k {date}). Souřadnice, dráhy, frekvence a zahraniční letiště: OurAirports. Pouze informativní údaje – nepoužívat k navigaci ani plánování letu. Vlastní plochy si přidáváš sám.'},
 en:{title:"Where I've landed",of:'of',onMap:'on the map',countTitle:(n,t)=>`${n} ${n===1?'landing':'landings'} of ${t} airfields on the map`,elsewhere:n=>`+${n} elsewhere`,elsewhereTitle:n=>`${n} ${n===1?'landing':'landings'} at airfields that are not on the map now. Open the country picker.`,mineAlways:'Always show my airfields',mineHead:'My airfields in other countries',ccLandings:n=>n===1?'1 landing':`${n} landings`,all:'All',icaoOnly:'ICAO airports only',slzOnly:'Ultralight airstrips only',customOnly:'Custom airstrips only',doneOnly:'Landed',todoOnly:'Not yet',icao:'ICAO airport',slz:'Ultralight airstrip',custom:'Custom / private',landed:'Landed',export:'Back up to a file (export)',import:'Restore from a file (import)',search:'Search name or code (LKPR, Kunovice…)',here:'I landed here',note:'Note',saved:'Saved',imported:'Import done',importedAccount:a=>`Added: landings ${a.landings}, flags ${a.flags}, photos ${a.photos}, airstrips ${a.strips}`,bad:'Invalid file',addTitle:'Add a custom airstrip',addHint:'Tap the map to place the new airstrip, then fill it in.',addName:'Airstrip name:',addNoName:'Cancelled – no name given.',del:'Delete airstrip',delConfirm:'Delete this custom airstrip?',newStripDefault:'New airstrip',shortPh:'Short code (e.g. VLAS)',descPh:'One item per line, e.g.\nRunway: 09/27, 600 m, grass\nFrequency: 123.500 MHz\nContact: …',cinfo:'Airstrip information',cedit:'✎ Edit airstrip',cdone:'Done',photoAdd:'+ Add photo',aiTitle:'Runways & frequencies',runways:'Runways',freqs:'Frequencies',lit:'lighted',aiNote:'For information only – source OurAirports, may be incomplete or outdated. Always check the AIP / VFR manual.',surf:{asp:'asphalt',con:'concrete',grs:'grass',grv:'gravel',paved:'paved'},mapOnly:'Map only – hide the list',showList:'Show the list',countries:'Countries',ccTitle:'Countries',acctGuest:'Your data are on this device only. With an account you see them on all your devices and can rate airfields.',syncNow:'Now',menu:'Menu',closedNote:d=>'Closed, no longer in the source'+(d?' (since '+d+')':''),closedTag:'closed',closedHead:'Closed airfields',otherCountries:'Other countries',searchMore:'More results – refine your search',searchOffline:'Offline – searching only the selected countries',showAll:c=>'Show all airfields: '+c,credit:w=>'airfield list: ANS CR VFR Manual (WEF '+w+') · data: OurAirports',photoPrev:'Previous',photoNext:'Next',ccGroup:'Group airfields',ccMany:'Many airfields – the map may be slower',ccSearch:'Search country…',ccMine:'Mine and selected',ccNone:'No country matches',ccClear:'Clear all',ccDone:'Done',ccClose:'Close',ccNear:c=>`Neighbours (${c})`,ccRegionAll:'Select all',ccRegionNone:'Clear',ccBig:(n,mb)=>`The selected countries have ${n} airfields and ${mb} MB of data to download. Continue?`,ccNbOf:'Neighbours',ccAddAll:'Add all',homeHint:'Choose your home country',photoHint:'Zoom with two fingers, double tap to go back',locate:'My location',goHome:'Show home country',locWait:'Finding your location…',locDenied:'Location access is blocked. You can allow it in your browser settings.',locNone:'Could not find your location.',locSlow:'Finding your location took too long.',homePick:'Choose',homeSet:'Set as home country',homeIs:'Home country',homePanelHint:'Set your home country with the house ⌂ next to it.',ccRegions:{central:'Central Europe',west:'Western Europe',south:'Southern Europe',north:'Northern Europe',east:'Balkans and east'},ccHint:'Your home country is the default selection. Czech airfields follow the ANS CR VFR Manual, others come from the OurAirports database – small airfields may be incomplete.',loading:'Loading airfields…',loadFail:'Could not load foreign airfields',termsMenu:'Terms of use',termsShort:'Terms',aboutShort:'About',aboutMenu:'About MyLandings',privacyShort:'Privacy',privacyMenu:'Privacy',feedback:'Write to us',admin:'Admin',fbHint:'An idea, a bug or praise. The app cannot reply, write to support@mylandings.net if you want an answer.',fbSend:'Send',fbClose:'Close',fbThanks:'Thanks, the message is sent.',fbLimit:'Enough messages for today, please try tomorrow.',commReport:'Report',commReportSend:'Send report',commReportDetails:'Details (optional)',commReported:'Reported, thank you.',commAlready:'You already reported this.',reason_spam:'Spam',reason_offensive:'Offensive',reason_illegal:'Illegal',reason_privacy:'Privacy',reason_copyright:'Copyright',reason_other:'Other',community:'From pilots',commLoading:'Loading…',commFail:'That failed. Please try again.',commLimit:'Limit reached, or the nickname is missing.',commUnknown:'Pilot',commYou:'You',commHidden:'hidden by the admin',commDelete:'Delete',noRatings:'No ratings yet',nRatings:n=>n===1?'1 rating':`${n} ratings`,starsOf:v=>`${v} of 5 stars`,rateBtn:'Rate',editBtn:'Edit',rateLanded:d=>`You landed here on ${d}. Rate it for others.`,rateLandedNoDate:'You landed here. Rate it for others.',yourRating:'Your rating',rateNeedLanding:'You can rate after logging a landing.',rateNeedAccount:'Signed-in pilots with a logged landing can rate.',factsHead:'Facilities (last 24 months)',photosHead:"Pilots' photos",reviewsHead:'Reviews',landedOn:d=>`landed ${d}`,moreReviews:n=>`Show ${n} more`,pilotsFoot:"Only a pilot with a logged landing here can rate. Pilots' opinions, not official data, not for flight planning.",reviewDelConfirm:'Delete your rating? Your photos stay in your log, shared as they are.',fact_rest:'Restaurant',fact_wc:'Toilets',fact_fuel:'Fuel',fact_bus:'Public transport',fact_bike:'Bike rental',fact_stay:'Accommodation',fact_night:'Overnight parking',fact_fee:'Landing fee',factConfirmed:(f,n)=>`${f}, confirmed by ${n} ${n===1?'pilot':'pilots'}`,rvfNew:'Rate the airfield',rvfEdit:'Edit your rating',rvfHow:'How did you like it? *',rvfWords:['Not recommended','Poor','OK','Good','Excellent, recommended'],rvfWhat:"What's here",rvfWhatHint:'Mark what was true on your visit. Put details in the comment.',rvfWhatNote:'Restaurant within a 15 min walk · public transport within a 10 min walk · accommodation nearby · fee for landing · fuel type in the comment',rvfComment:'Comment (optional)',rvfCommentPh:'Surface, traffic, tips…',rvfPhotos:'Photos',rvfShare:'share',rvfUpload:'+ Upload new',rvfWarn:'Everyone will see it, guests included, with your nickname. You can edit or delete it any time.',rvfPublish:'Publish rating',rvfSave:'Save changes',rvfCancel:'Cancel',rvfDelete:'Delete rating',rvfBusy:'Saving…',rvfNick:'You need a nickname to rate. Set it, your rating stays filled in.',rvfNickBtn:'Set nickname',rvfOffline:'Could not reach the server (offline?). Your rating stays filled in, please try again.',rvfNoLanding:'Your landing has not reached the server yet. Your rating stays filled in, try again in a moment.',rvfSharePartial:'The rating is saved, but sharing some photos failed. Please try again.',rvfFail:'Could not save the rating. It stays filled in, please try again.',photoLimit:'Photo limit reached for this airfield',fav:'Favourite',want:'Want to visit',favOnly:'★ Favourites',wantOnly:'◎ Want to visit',removePhoto:'Remove photo',diary:'My log',shareOn:'Shared',shareOff:'Only me',shareDo:'Share photo with pilots',shareUndo:'Stop sharing photo',shareConfirm:'Everyone, guests included, will see the photo with your nickname.',shareNoLanding:'You can share after logging a landing.',shareNoAccount:'You can share with an account and a nickname.',shareCustom:'Photos of custom airstrips stay private.',photoDelConfirm:'Delete the photo from your log?',photoDelShared:'Delete the photo? It leaves your log and From pilots.',picUploading:'uploading…',storageFull:'Storage full – try a smaller photo or delete older entries',syncing:'Syncing…',synced:'Synced',syncErr:'Sync failed – tap ⟳',enet:'Cannot reach the server (offline?)',ephoto:'Could not upload a photo, will retry',readOnly:'Saved on this device only',leaveUnsent:'Some changes were not sent yet and signing out removes them from this device. Sign out anyway?',leavePhotos:'Some photos were not uploaded yet and signing out removes them from this device. Sign out anyway?',syncTitle:'Sync now',dateFmt:d=>{const[y,m,x]=d.split('-');return`${y}-${m}-${x}`},src:'List of Czech aerodromes and ultralight airstrips based on the ANS CR VFR Manual (as of {date}). Coordinates, runways, frequencies and foreign aerodromes: OurAirports. For information only – not for navigation or flight planning. Custom airstrips are added by you.'}
};
// measuring a route (route.js)
Object.assign(T.cs,{measure:'📏 Měřit odtud',routeTool:'Měřit trasu',route:'Trasa',routeMode:'Režim měření – klepni na další letiště',routeModeFirst:'Režim měření – klepni na první letiště',routeEnd:'Ukončit',routeClose:'Zavřít trasu',routeUndo:'Zpět',routeUndoTitle:'Odebrat poslední bod',routeFold:'Zmenšit panel',routeUnfold:'Zvětšit panel',routeTotal:'Celkem',routeStart:'Začátek',routeCourse:'kurz',routeCourseNote:'Kurz je zeměpisný (bez deklinace).',routeWarn:'Orientační údaj – bez větru, vzdušných prostorů a terénu. Nepoužívat k navigaci.',routeAdded:n=>'Přidáno: '+n,routeRemoved:n=>'Odebráno: '+n,routeSame:'Toto letiště už je poslední bod trasy.',routeNoStrip:'Novou plochu přidáte po ukončení měření.',speed:'Cestovní rychlost',speedUnit:'Jednotka rychlosti',speedBad:'Zadejte rychlost 30–300 kt (56–556 km/h).'});
Object.assign(T.en,{measure:'📏 Measure from here',routeTool:'Measure a route',route:'Route',routeMode:'Measuring – tap the next airfield',routeModeFirst:'Measuring – tap the first airfield',routeEnd:'End',routeClose:'Close route',routeUndo:'Undo',routeUndoTitle:'Remove the last point',routeFold:'Fold the panel',routeUnfold:'Unfold the panel',routeTotal:'Total',routeStart:'Start',routeCourse:'course',routeCourseNote:'The course is true (no magnetic variation).',routeWarn:'For orientation only – no wind, airspace or terrain. Not for navigation.',routeAdded:n=>'Added: '+n,routeRemoved:n=>'Removed: '+n,routeSame:'This airfield is already the last point.',routeNoStrip:'You can add a new airstrip once you end measuring.',speed:'Cruise speed',speedUnit:'Speed unit',speedBad:'Enter a speed of 30–300 kt (56–556 km/h).'});
let lang=localStorage.getItem('lang')||(navigator.language.startsWith('cs')?'cs':'en');
// effective date of the VFR manual the Czech list follows; shown in the menu and the map credit
const VFR_DATE='2026-09-03';
function vfrDate(style){
  const [y,m,d]=VFR_DATE.split('-').map(Number), mon=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'][m-1];
  return style==='cs'?d+'. '+m+'. '+y:style==='en'?d+' '+mon[0]+mon.slice(1).toLowerCase()+' '+y:String(d).padStart(2,'0')+' '+mon+' '+String(y).slice(2);
}
const t=k=>{ const v=T[lang][k]; return typeof v==='string'?v.replace('{date}',vfrDate(lang)):v; };
function applyLang(){
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.t));
  document.getElementById('q').placeholder=t('search');
  navLabels();
  document.querySelector('#ccsheet .ccq').placeholder=t('ccSearch'); document.querySelector('#ccsheet .ccx').setAttribute('aria-label',t('ccClose')); document.querySelector('#cardsheet .csx').setAttribute('aria-label',t('ccClose'));
  document.getElementById('addbtn').title=t('addTitle');
  const lb=document.getElementById('lightbox'); lb.querySelector('.lbclose').setAttribute('aria-label',t('ccClose'));
  lb.querySelector('.lbprev').setAttribute('aria-label',t('photoPrev')); lb.querySelector('.lbnext').setAttribute('aria-label',t('photoNext'));
  document.querySelector('#homehint .hhx').setAttribute('aria-label',t('ccClose'));
  setCredit();
  // without the account module the button still opens the panel (backup, links)
  if(!window.renderAuth){ const ab=document.getElementById('acctbtn'); document.getElementById('acctname').textContent=t('menu'); ab.ariaLabel=t('menu'); }
  document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.l===lang));
  const sb=document.getElementById('syncbtn'); sb.title=t('syncTitle'); if(lastSyncOk||!account) document.getElementById('syncst').textContent=syncLabel();
  render(); if(typeof renderCC==='function') renderCC(); if(typeof renderAuth==='function') renderAuth();
  if(window.Route) Route.relabel();
  const mb=document.getElementById('maponlybtn'); if(mb){ const on=document.getElementById('app').classList.contains('maponly'); mb.title=mb.ariaLabel=t(on?'showList':'mapOnly'); }
}
document.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>{lang=b.dataset.l;localStorage.setItem('lang',lang);applyLang();if(map)map.closePopup();if(cardSheet.isOpen()&&sheetA)fillSheet(sheetA);});

// Keys of the guest mode. A signed-in account gets its own copies, see useAccount.
const STATE_KEYS={KEY:'visited-cz-airfields',CKEY:'custom-airfields',PKEY:'airfield-photos',FKEY:'airfield-flags',TKEY:'sync-tombstones'};
let {KEY,CKEY,PKEY,FKEY,TKEY}=STATE_KEYS;
let visited={};
try{visited=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
let custom={};
try{custom=JSON.parse(localStorage.getItem(CKEY)||'{}')}catch(e){}
// tombstones: 'v:CODE' / 'c:CODE' -> time of deletion, kept from the old GitHub sync and harmless
let photos={};
try{photos=JSON.parse(localStorage.getItem(PKEY)||'{}')}catch(e){}
let flags={};
try{flags=JSON.parse(localStorage.getItem(FKEY)||'{}')}catch(e){}
let tomb={};
try{tomb=JSON.parse(localStorage.getItem(TKEY)||'{}')}catch(e){}
function kind(a){ return a.custom?'custom':(a.slz?'slz':'icao'); }
// --- countries: one file per country (data/countries/XX.json, list in countries.js), loaded when picked ---
// CCS is the whitelist: only its codes ever reach a URL or the page
const CCS=Object.keys(COUNTRIES).filter(c=>COUNTRIES[c].live), CCKEY='countries', HOMEKEY='home-country', HINTKEY='home-hint', ASSUMEDKEY='home-assumed';
// country with most own landings, told by the codes alone (custom strips are left out)
function topLandedCountry(){
  const n={}; let best='';
  for(const code of Object.keys(visited)){ if(!visited[code]||custom[code]) continue; const c=countryOfCode(code); if(CCS.includes(c)) n[c]=(n[c]||0)+1; }
  for(const c of CCS) if(n[c]&&(!best||n[c]>n[best])) best=c;
  return best;
}
// home country: the user's own choice, else what the stored selection, own landings or the browser language tell.
// If nothing tells, Czechia is shown for now and a hint asks; only a real choice is stored. A selection saved
// while the home country was only assumed is marked, so it never passes for a choice (selections saved by older
// versions are not marked: Czechia, their first entry, was the home country then).
let home='', homeKnown=true, storedSel=null, assumed=false;
try{ const h=localStorage.getItem(HOMEKEY); if(CCS.includes(h)) home=h; assumed=localStorage.getItem(ASSUMEDKEY)==='1'; }catch(e){}
try{ const x=JSON.parse(localStorage.getItem(CCKEY)||'null'); if(Array.isArray(x)){ storedSel=CCS.filter(c=>x.includes(c)); if(!home&&!assumed&&CCS.includes(x[0])) home=x[0]; } }catch(e){}
if(!home) home=topLandedCountry();
if(!home) home=guessHome(navigator.languages&&navigator.languages.length?[...navigator.languages]:[navigator.language||''],CCS);
if(!home){ home=CCS.includes('CZ')?'CZ':CCS[0]; homeKnown=false; }
let selCC=storedSel&&storedSel.length?storedSel:[home];
const ccData={}, ccLoading={};
// A closed airfield (gone from the source for 3 months, see data/registry.json) stays on the map and in the list
// only for whoever has own data on it: a landing (with its note), a flag or a photo.
function hasOwnData(a){ return !!(visited[a.code]||flags[a.code]||photos[a.code]||myReviews[a.code]); }
// the account's own reviews by airfield code (one each), for the card strip and closed airfields; a guest has none
let myReviews={};
// Own airfields (a landing, a favourite or "want to visit") are always on the map, also from countries that are not
// selected: only these airfields of such a country, the selection does not change. The switch is in the country
// panel; only "off" is stored, for this device.
const MYKEY='my-always';
let alwaysMine=true; try{ alwaysMine=localStorage.getItem(MYKEY)!=='0'; }catch(e){}
function isMine(a){ const fl=flags[a.code]; return !!(visited[a.code]||(fl&&(fl.fav||fl.want))); }
function shownMine(){ return alwaysMine?Object.keys(ccData).filter(c=>!selCC.includes(c)).sort().flatMap(c=>ccData[c]).filter(isMine):[]; }
function shownForeign(){ return selCC.filter(c=>ccData[c]).flatMap(c=>ccData[c]).filter(a=>!a.closed||hasOwnData(a)); }
// "closed, gone from the source since 3/2027"; a strip closed by hand in CZ.json may carry no date
function closedNote(a){ const m=typeof a.closed==='string'&&/^(\d{4})-(\d{2})/.exec(a.closed); return t('closedNote')(m?Number(m[2])+'/'+m[1]:''); }
// own airfields from other countries come last: they are a group of their own in the list
function allData(){ return shownForeign().concat(Object.values(custom),shownMine()); }
function refreshTotal(){ document.getElementById('tot').textContent=allData().length; }
refreshTotal();
function saveTomb(){ localStorage.setItem(TKEY,JSON.stringify(tomb)); }
function savePhotos(code){
  if(code){ if(photos[code]){ photos[code].ts=Date.now(); delete tomb['p:'+code]; } else tomb['p:'+code]=Date.now(); saveTomb(); }
  try{ localStorage.setItem(PKEY,JSON.stringify(photos)); }catch(e){ status(t('storageFull')); }
  schedulePush();
}
function saveFlags(code){
  if(code){ if(flags[code]){ flags[code].ts=Date.now(); delete tomb['f:'+code]; } else tomb['f:'+code]=Date.now(); saveTomb(); }
  localStorage.setItem(FKEY,JSON.stringify(flags)); schedulePush();
}
function toggleFlag(a,k){
  const f={...(flags[a.code]||{})}; if(f[k]) delete f[k]; else f[k]=true; delete f.ts;
  if(f.fav||f.want) flags[a.code]=f; else delete flags[a.code];
  saveFlags(a.code);
  if(k==='fav'&&f.fav&&!visited[a.code]){ set(a,{date:today(),note:''}); return; } // favourite = I have been there
  style(a); if(clustered(a)) refreshClusters(); render();
}
const MAXPH=3;
// photos: list of {url,path}; custom strips keep it on the strip (a.pics), airfields in photos[code].pics
function legacyPics(o){ return o?(o.pics||(o.photo?[{url:o.photo,...(o.photoPath?{path:o.photoPath}:{})}]:[])):[]; }
function getPics(a){ return legacyPics(a.custom?a:photos[a.code]); }
function setPics(a,list){
  if(a.custom){ a.pics=list; delete a.photo; delete a.photoPath; saveCustom(a); }
  else { if(list.length) photos[a.code]={pics:list}; else delete photos[a.code]; savePhotos(a.code); }
}
function normalizePics(){
  let ch=false;
  Object.values(custom).forEach(a=>{ if(a.photo!==undefined||a.photoPath!==undefined){ a.pics=legacyPics(a); delete a.photo; delete a.photoPath; ch=true; } });
  Object.keys(photos).forEach(c=>{ const o=photos[c]; if(!o.pics){ const l=legacyPics(o); if(l.length) photos[c]={pics:l,ts:o.ts||Date.now()}; else delete photos[c]; ch=true; } });
  return ch;
}
normalizePics();
function save(){ localStorage.setItem(KEY,JSON.stringify(visited)); saveTomb(); status(t('saved')); schedulePush(); }
function saveCustom(a){
  if(a){ a.ts=Date.now(); delete tomb['c:'+a.code]; saveTomb(); }
  try{ localStorage.setItem(CKEY,JSON.stringify(custom)); }catch(e){ status(t('storageFull')); }
  schedulePush();
}
function status(x){const s=document.getElementById('st');s.textContent=x;setTimeout(()=>{if(s.textContent===x)s.textContent=''},2500)}
function esc(s){ return String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
// Drawing onto a canvas and encoding again leaves all EXIF behind, including the location.
const PHOTO_SIDE=1600, THUMB_SIDE=400, PHOTO_BYTES=250*1024, THUMB_BYTES=30*1024;
function loadImage(src){
  return new Promise((resolve,reject)=>{
    const img=new Image();
    img.crossOrigin='anonymous'; // keeps the canvas readable should a photo ever come from another host
    img.onload=()=>resolve(img); img.onerror=()=>reject(new Error('img'));
    img.src=src;
  });
}
async function encodeJpeg(img,side,maxBytes){
  const scale=Math.min(1,side/Math.max(img.width,img.height));
  const c=document.createElement('canvas'); c.width=Math.round(img.width*scale); c.height=Math.round(img.height*scale);
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  let blob=null;
  for(const q of [0.82,0.72,0.62,0.5,0.4]){
    blob=await new Promise(done=>c.toBlob(done,'image/jpeg',q));
    if(!blob) throw new Error('img');
    if(blob.size<=maxBytes) break;
  }
  return blob;
}
async function photoFiles(src){
  const img=await loadImage(src);
  return {full:await encodeJpeg(img,PHOTO_SIDE,PHOTO_BYTES),thumb:await encodeJpeg(img,THUMB_SIDE,THUMB_BYTES)};
}
function compressImage(file,maxW=900,quality=0.72){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onerror=()=>reject(reader.error);
    reader.onload=()=>{
      const img=new Image();
      img.onerror=()=>reject(new Error('img'));
      img.onload=()=>{
        const scale=Math.min(1,maxW/img.width);
        const w=Math.round(img.width*scale), h=Math.round(img.height*scale);
        const c=document.createElement('canvas'); c.width=w;c.height=h;
        c.getContext('2d').drawImage(img,0,0,w,h);
        resolve(c.toDataURL('image/jpeg',quality));
      };
      img.src=reader.result;
    };
    reader.readAsDataURL(file);
  });
}
// keep the card as a builder function, so it is always rebuilt in the current language.
// Rebuild only after the current tap has finished: replacing the tapped button mid-click
// makes Leaflet treat it as a click on the map and close the card.
// the card that is open now, in the sheet or in the desktop popup, redrawn the usual way
function refreshOpenCard(){
  if(cardSheet.isOpen()&&sheetA){ refreshCard(sheetA); return; }
  const m=Object.values(markers).find(x=>x.isPopupOpen&&x.isPopupOpen()); if(!m) return;
  const a=findShown(m._code); if(a) refreshCard(a);
}
// While the rating form is open in a card, a sync or an upload must not rebuild it under the user's fingers:
// only the form itself (force) redraws it.
function refreshCard(a,force){ if(reviewFormFor===a.code&&!force) return; setTimeout(()=>{ if(cardSheet.isOpen()&&sheetA&&sheetA.code===a.code) fillSheet(a); else { const m=markers[a.code]; if(m){ m.setPopupContent(()=>popup(a)); fitPopup(m.getPopup()); } } },0); }

// a new nickname (auth.js) changes what the open card offers: sharing photos, rating
window.onNicknameChange=()=>refreshOpenCard();

// The GitHub sync is gone. A token left by an old version is removed, it must not stay in the browser.
try{ localStorage.removeItem('gh-token'); }catch(e){}

// --- Sync: a signed-in account syncs with the server, a guest keeps data on this device only ---
let syncBusy=false, syncAgain=false, pushTimer=null, lastSyncOk=0;
// the airfield whose card shows the rating form instead of the card (review.js), or null
let reviewFormFor=null;
let account=null, accountEpoch=0, accountBase=null, accountPhotos={}, photoLinks={}, stateGen=0;
function canon(o){ if(Array.isArray(o)) return '['+o.map(canon).join(',')+']'; if(o&&typeof o==='object') return '{'+Object.keys(o).sort().map(k=>JSON.stringify(k)+':'+canon(o[k])).join(',')+'}'; return JSON.stringify(o); }
function applyState(s){
  visited=s.visited; tomb=s.tomb; photos=s.photos||{}; flags=s.flags||{};
  // update custom strips in place so open popups keep working
  Object.keys(custom).forEach(code=>{ if(!s.custom[code]){ if(cardSheet.isOpen()&&sheetA&&sheetA.code===code) cardSheet.close(); delete custom[code]; if(map&&markers[code]){ map.removeLayer(markers[code]); delete markers[code]; } } });
  Object.entries(s.custom).forEach(([code,a])=>{
    if(custom[code]){
      if(canon(custom[code])!==canon(a)){
        const o=custom[code]; Object.keys(o).forEach(k=>delete o[k]); Object.assign(o,a);
        if(markers[code]){ markers[code].setLatLng([o.lat,o.lon]); if(!isCardOpen(o)) refreshCard(o); }
      }
    } else { custom[code]=a; if(map) addMarker(a); }
  });
  localStorage.setItem(KEY,JSON.stringify(visited)); saveTomb();
  normalizePics();
  localStorage.setItem(FKEY,JSON.stringify(flags));
  try{ localStorage.setItem(PKEY,JSON.stringify(photos)); }catch(e){}
  try{ localStorage.setItem(CKEY,JSON.stringify(custom)); }catch(e){}
  allData().forEach(style),refreshClusters(); refreshTotal(); render();
}
function setSync(state,txt){
  const b=document.getElementById('syncbtn'); if(!b) return;
  b.className='sync '+state; document.getElementById('syncst').textContent=txt||''; b.title=txt||'';
}
function syncLabel(){
  if(!account) return t('readOnly');
  const d=new Date(lastSyncOk); return t('synced')+' '+d.toLocaleTimeString(lang==='cs'?'cs-CZ':'en-GB',{hour:'2-digit',minute:'2-digit'});
}
function schedulePush(){ stateGen++; if(!account) return; clearTimeout(pushTimer); pushTimer=setTimeout(syncNow,1500); }
// strict: wait for a sync already running, run one more and throw its failure (publishing a review needs it)
async function syncNow(strict){
  if(!/^https?:/.test(location.protocol)){ if(strict) throw new TypeError('offline'); return; }
  if(strict&&!account) throw new Error('not signed in');
  if(!account){ setSync('',syncLabel()); return; } // a guest has local data only and downloads nothing
  if(syncBusy){ if(!strict){ syncAgain=true; return; } while(syncBusy) await new Promise(r=>setTimeout(r,100)); }
  syncBusy=true; clearTimeout(pushTimer); setSync('busy',t('syncing'));
  const epoch=accountEpoch;
  let failure=null;
  try{
    await syncAccount(epoch);
    if(epoch===accountEpoch){ lastSyncOk=Date.now(); setSync('ok',syncLabel()); }
  }catch(e){
    failure=e;
    console.warn('sync',e);
    const m=String(e&&e.message||e), code=(m.match(/\d{3}/)||[''])[0];
    let msg=m.startsWith('photo')?t('ephoto'):(e instanceof TypeError)?t('enet'):t('syncErr');
    setSync('err',msg+' ['+m+']');
  }
  syncBusy=false;
  if(syncAgain){ syncAgain=false; syncNow(); }
  if(strict&&failure) throw failure;
}

// --- Account sync: send what differs from the last confirmed state, then take the server's state ---
const newId=()=>crypto.randomUUID();
const accountKey=name=>'u:'+account.id+':'+name;
function saveBase(){ try{ localStorage.setItem(accountKey('sync-base'),JSON.stringify(accountBase)); localStorage.setItem(accountKey('sync-photos'),JSON.stringify(accountPhotos)); }catch(e){} }
const LINK_MS=3600000, LINK_MARGIN=600000;
async function freshPhotoLinks(rows){
  const now=Date.now(), need=rows.map(r=>r.id).filter(id=>!(photoLinks[id]&&photoLinks[id].until>now+LINK_MARGIN));
  if(need.length){
    const got=await window.backend.photoLinks(need);
    for(const id of need) photoLinks[id]={...got[id],until:now+LINK_MS};
  }
  return Object.fromEntries(rows.map(r=>[r.id,{url:photoLinks[r.id].url,thumb:photoLinks[r.id].thumb}]));
}
// The same source gives the same id, and it differs per account because photo ids are global.
async function stableId(text){
  const b=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(account.id+':'+text))).slice(0,16);
  b[6]=(b[6]&15)|64; b[8]=(b[8]&63)|128;
  const h=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');
  return [h.slice(0,8),h.slice(8,12),h.slice(12,16),h.slice(16,20),h.slice(20)].join('-');
}
async function importToAccount(data){
  const {state,added}=await window.syncCore.mergeImport(data,{visited,custom,flags,photos},stableId);
  applyState({...state,tomb});
  schedulePush();
  return added;
}
// Removed here since the last sync. Runs before the rows go: a strip cannot leave while its files exist.
async function removeGonePhotos(){
  const here=window.syncCore.photoIds({custom,photos});
  for(const id of Object.keys(accountPhotos)){
    if(here[id]) continue;
    await window.backend.removePhoto(id);
    delete accountPhotos[id]; saveBase();
  }
}
// One failed photo must not stop the rest of the sync, so failures are only counted.
async function uploadWaitingPhotos(epoch){
  let failed=0;
  for(const {pic,airfield_code,custom_airfield_id} of window.syncCore.pendingPhotos({custom,photos})){
    try{
      pic.pid=pic.pid||newId(); // kept across attempts, so a retry finds its row and files
      const files=await photoFiles(pic.url);
      await window.backend.uploadPhoto({id:pic.pid,airfield_code,custom_airfield_id,...files});
      if(epoch!==accountEpoch) return failed;
      pic.id=pic.pid; accountPhotos[pic.id]=true; saveBase();
      refreshOpenCard(); // the photo now has its state button
    }catch(e){ console.warn('photo',e); failed++; }
  }
  return failed;
}
async function syncAccount(epoch){
  const core=window.syncCore;
  for(let round=0;round<3;round++){
    const gen=stateGen;
    const next=core.toRows({visited,custom,flags},accountBase,newId);
    try{ localStorage.setItem(CKEY,JSON.stringify(custom)); }catch(e){} // new strips got their id
    await removeGonePhotos();
    if(epoch!==accountEpoch) return;
    const changes=core.diff(accountBase,next);
    if(!core.isEmpty(changes)){
      await window.backend.pushAccount(changes);
      if(epoch!==accountEpoch) return;
      accountBase=next; saveBase();
    }
    const failedPhotos=await uploadWaitingPhotos(epoch);
    if(epoch!==accountEpoch) return;
    const server=await window.backend.pullAccount();
    const links=await freshPhotoLinks(server.photos);
    const reviews=await window.backend.myReviews();
    if(epoch!==accountEpoch) return;
    setMyReviews(reviews);
    if(epoch!==accountEpoch) return;
    if(gen!==stateGen) continue; // edited during the sync: send that first
    const s=core.fromRows(server,{visited,custom,flags,photos},newId,links);
    const cur={visited,custom:JSON.parse(JSON.stringify(custom)),flags,photos};
    if(canon({visited:s.visited,custom:s.custom,flags:s.flags,photos:s.photos})!==canon(cur)) applyState({visited:s.visited,custom:s.custom,photos:s.photos,flags:s.flags,tomb});
    accountBase=s.base; accountPhotos=s.photoIds; saveBase();
    refreshOpenCard();
    if(failedPhotos) throw new Error('photo upload');
    return;
  }
  syncAgain=true;
}
// The own reviews as the server has them, kept on this device too (u:<id>:reviews, gone at sign-out) so the
// card strip works offline. A closed airfield with a review stays on the map like one with a landing.
function setMyReviews(list){
  const next={}; for(const r of list||[]) if(r&&r.airfield_code) next[r.airfield_code]=r;
  if(canon(next)===canon(myReviews)) return;
  const was=myReviews; myReviews=next;
  try{ localStorage.setItem(accountKey('reviews'),JSON.stringify(myReviews)); }catch(e){}
  if(Object.keys({...was,...next}).some(code=>!was[code]!==!next[code])){ syncForeignMarkers(); render(); }
}
// after the own review was saved or deleted: the server's copy, then the open card again
async function reviewsChanged(a){
  if(window.community) window.community.forget(a.code);
  try{ if(account) setMyReviews(await window.backend.myReviews()); }catch(e){ console.warn('reviews',e); }
  refreshCard(a);
}
function readState(){
  const read=k=>{ try{ return JSON.parse(localStorage.getItem(k)||'{}'); }catch(e){ return {}; } };
  return {visited:read(KEY),custom:read(CKEY),photos:read(PKEY),flags:read(FKEY),tomb:read(TKEY)};
}
// Called by auth.js. An account starts from its own copy, the guest data stays untouched.
window.useAccount=user=>{
  if((user&&user.id)===(account&&account.id)) return;
  if(window.Route) Route.end(); // a route may hold private strips of the account
  account=user; accountEpoch++; lastSyncOk=0; clearTimeout(pushTimer);
  ({KEY,CKEY,PKEY,FKEY,TKEY}=STATE_KEYS);
  accountBase=null; accountPhotos={}; photoLinks={}; myReviews={};
  if(user){
    KEY=accountKey(KEY); CKEY=accountKey(CKEY); PKEY=accountKey(PKEY); FKEY=accountKey(FKEY); TKEY=accountKey(TKEY);
    try{ accountBase=JSON.parse(localStorage.getItem(accountKey('sync-base'))||'null'); accountPhotos=JSON.parse(localStorage.getItem(accountKey('sync-photos'))||'{}'); }catch(e){}
    try{ myReviews=JSON.parse(localStorage.getItem(accountKey('reviews'))||'{}')||{}; }catch(e){}
  }
  applyState(readState());
  showAccountMenu();
  syncNow();
};
// Signing out removes the account's copy from this device, so ask if that would lose anything.
window.leaveAccount=async signOut=>{
  await syncNow();
  const core=window.syncCore;
  const unsent=!core.isEmpty(core.diff(accountBase,core.toRows({visited,custom,flags},accountBase,newId)));
  const waiting=core.pendingPhotos({custom,photos}).length>0;
  if((unsent||waiting)&&!confirm(t(unsent?'leaveUnsent':'leavePhotos'))) return false;
  const prefix='u:'+account.id+':';
  await signOut();
  Object.keys(localStorage).filter(k=>k.startsWith(prefix)).forEach(k=>localStorage.removeItem(k));
  return true;
};

let map=null; const markers={};
let routeAdd=null; // set while a route is measured (route.js): a chosen airfield becomes its next point, no card opens
function navLabels(){
  for(const [id,k] of [['locbtn','locate'],['homebtn','goHome'],['routebtn','routeTool']]){ const b=document.getElementById(id); if(b){ b.title=t(k); b.setAttribute('aria-label',t(k)); } }
}
// My location: one reading, only after a tap. No watching; the position is used to move the map and is
// neither stored nor sent anywhere (it lives in this page until it is closed).
let locLayer=null;
function locateMe(){
  if(!map) return;
  if(!navigator.geolocation){ status(t('locNone')); return; }
  status(t('locWait'));
  navigator.geolocation.getCurrentPosition(p=>{
    const ll=[p.coords.latitude,p.coords.longitude], acc=Math.min(p.coords.accuracy||0,5000);
    if(locLayer) locLayer.remove();
    locLayer=L.layerGroup([
      L.circle(ll,{radius:acc,weight:1,color:'#2C64B5',fillColor:'#2C64B5',fillOpacity:.1,interactive:false}),
      L.circleMarker(ll,{radius:7,weight:3,color:'#fff',fillColor:'#2C64B5',fillOpacity:1,interactive:false})
    ]).addTo(map);
    map.setView(ll,Math.max(map.getZoom(),11)); status('');
  },e=>{ status(t(e&&e.code===1?'locDenied':e&&e.code===3?'locSlow':'locNone')); },{enableHighAccuracy:false,timeout:10000,maximumAge:60000});
}
// Home: the whole home country in view (its file is loaded first if needed)
async function goHome(){
  if(!map) return;
  if(!ccData[home]){ try{ await loadCountry(home); }catch(e){ status(t('loadFail')); return; } }
  const pts=(ccData[home]||[]).map(a=>[a.lat,a.lon]);
  if(pts.length) map.fitBounds(pts,{padding:[30,30]});
}
// map credit in the current language; © OpenStreetMap links to its copyright page (required by OSM) in both
const OSM_COPYRIGHT='https://www.openstreetmap.org/copyright';
let shownCredit='';
// a new tab for the link, without access back to the app
function osmLink(){ const a=document.createElement('a'); a.href=OSM_COPYRIGHT; a.target='_blank'; a.rel='noopener noreferrer'; a.textContent='© OpenStreetMap'; return a; }
// on the map (Leaflet's attribution control takes HTML) and under the phone card sheet; called again on a language switch
function setCredit(){
  const rest=' · '+t('credit')(vfrDate('wef'));
  if(map&&map.attributionControl){
    if(shownCredit) map.attributionControl.removeAttribution(shownCredit);
    shownCredit=osmLink().outerHTML+esc(rest); map.attributionControl.addAttribution(shownCredit);
  }
  document.querySelector('#cardsheet .csattr').replaceChildren('Leaflet | ',osmLink(),rest);
}
// target inside the want pin (white 9, blue 6.6, white 4.4, blue 2.2 in a 30x40 box, scaled to 24x34)
const WANT_TARGET='<circle cx="12" cy="11" r="7.2" fill="#fff"/><circle cx="12" cy="11" r="5.28" fill="#213F8F"/><circle cx="12" cy="11" r="3.52" fill="#fff"/><circle cx="12" cy="11" r="1.76" fill="#213F8F"/>';
// small want pin for the card button and the list
// the small icons of the sharing label on a photo (padlock = only me, globe = shared)
const SHARE_OFF_ICON='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
const SHARE_ON_ICON='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>';
const WANT_ICON=`<svg class="wantic" viewBox="0 0 24 34" aria-hidden="true"><path transform="translate(1,0)" d="M11 1C5.5 1 1 5.4 1 10.9 1 18.2 11 29 11 29s10-10.8 10-18.1C21 5.4 16.5 1 11 1z" fill="url(#pinWant)" stroke="#fff" stroke-width="1.4"/>${WANT_TARGET}</svg>`;
// Grouping (clusters) can be switched off in the country panel: then the airfields of the shown countries
// are drawn one by one in a plain layer group. Only "off" is stored, the default is on.
const GROUPKEY='cluster-off', MANY_FLAT=1500;
let grouping=true; try{ grouping=localStorage.getItem(GROUPKEY)!=='1'; }catch(e){}
let cluster=null, flat=null;
let peek=null; // the temporary marker of an airfield from a country that is not shown, see openElsewhere
try{
  map=L.map('map').setView([49.8,15.5],7);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18}).addTo(map);
  setCredit();
  allData().forEach(addMarker);
  map.on('click',e=>{ if(addMode) placeCustom(e.latlng.lat,e.latlng.lng); else if(cardSheet.isOpen()) cardSheet.close(); });
  // button in the map: hide the list panel to browse the map full screen
  const MapOnly=L.Control.extend({options:{position:'topright'},onAdd(){
    const d=L.DomUtil.create('div','leaflet-bar'); const b=L.DomUtil.create('button','mapbtn',d); b.type='button'; b.id='maponlybtn';
    L.DomEvent.disableClickPropagation(d); b.onclick=()=>setMapOnly(!document.getElementById('app').classList.contains('maponly'));
    return d; }});
  new MapOnly().addTo(map);
  // under + and −: my location (only when asked) and back to the home country, in Leaflet's own bar style
  const NavBar=L.Control.extend({options:{position:'topleft'},onAdd(){
    const d=L.DomUtil.create('div','leaflet-bar navbar');
    for(const [id,sym,go] of [['locbtn','◎',locateMe],['homebtn','⌂',goHome],['routebtn','📏',()=>{ if(window.Route) Route.open(document.getElementById('routebtn')); }]]){
      const b=L.DomUtil.create('a','navbtn',d); b.id=id; b.href='#'; b.setAttribute('role','button'); b.textContent=sym;
      L.DomEvent.on(b,'click',e=>{ L.DomEvent.preventDefault(e); go(); });
    }
    L.DomEvent.disableClickPropagation(d);
    return d; }});
  new NavBar().addTo(map); navLabels();
  // the country button lives inside the map container: clicks and wheel must not reach the map
  for(const id of ['ccbar','homehint']){ const e=document.getElementById(id); L.DomEvent.disableClickPropagation(e); L.DomEvent.disableScrollPropagation(e); }
  map.on('popupopen',()=>map.getContainer().classList.add('popopen'));
  map.on('popupclose',()=>map.getContainer().classList.remove('popopen'));
  map.on('popupclose',()=>scheduleMine()); // an airfield kept only for its open card may go now
  // fit again once the card has its final size (photos, buttons)
  map.on('popupopen',e=>setTimeout(()=>fitPopup(e.popup),80));
}catch(e){ document.getElementById('map').innerHTML='<p style="padding:16px;color:#5B657A">Mapu se nepodařilo načíst / Map failed to load.</p>'; }
function clusterLayer(){
  if(cluster) return cluster;
  cluster=(L.markerClusterGroup?L.markerClusterGroup({disableClusteringAtZoom:10,maxClusterRadius:45,showCoverageOnHover:false,chunkedLoading:true,
    iconCreateFunction:c=>{
      // the bubble takes the colour of the most important own airfield inside: favourite, landed, want to visit;
      // the badge counts own airfields
      const n=c.getChildCount(), ks=c.getAllChildMarkers().map(m=>pinKind({code:m._code})).filter(Boolean);
      const k=ks.includes('gold')?' fav':ks.includes('green')?' has':ks.includes('want')?' want':'';
      const sz=n<10?30:n<100?36:44;
      return L.divIcon({html:`<div class="clu${k}" style="width:${sz}px;height:${sz}px">${n}${ks.length?`<span class="clb">${ks.length}</span>`:''}</div>`,className:'',iconSize:[sz,sz]}); }})
    :L.layerGroup()).addTo(map);
  return cluster;
}
function flatLayer(){ if(!flat) flat=L.layerGroup().addTo(map); return flat; }
// the layer that holds the airfields of the shown countries in the current mode
function ccLayer(){ return grouping?clusterLayer():flatLayer(); }
function addAll(g,ms){ if(g.addLayers) g.addLayers(ms); else ms.forEach(m=>g.addLayer(m)); }
function removeAll(g,ms){ if(g.removeLayers) g.removeLayers(ms); else ms.forEach(m=>g.removeLayer(m)); }
// Switching moves every shown marker into the other layer at once. An open desktop card is opened again on
// the same marker (Leaflet closes a popup when its marker leaves the map); the phone sheet does not depend on it.
function setGrouping(on){
  if(on===grouping) return;
  try{ if(on) localStorage.removeItem(GROUPKEY); else localStorage.setItem(GROUPKEY,'1'); }catch(e){}
  const from=grouping?cluster:flat; grouping=on;
  if(map){
    const open=Object.values(markers).find(m=>m.isPopupOpen&&m.isPopupOpen());
    const ms=from?from.getLayers():[];
    if(from) from.clearLayers();
    if(ms.length) addAll(ccLayer(),ms);
    const a=open&&findShown(open._code);
    if(a&&!useSheet()) setTimeout(()=>{
      if(open._map) popupOn(open,a);
      else if(grouping&&cluster&&cluster.zoomToShowLayer&&cluster.hasLayer(open)) cluster.zoomToShowLayer(open,()=>popupOn(open,a));
    },0);
  }
  renderGroupNote();
}
// the note under the switch: many single airfields can make the map slow
function renderGroupNote(){
  const s=document.getElementById('ccsheet');
  s.querySelector('.ccgroupcb').checked=grouping;
  s.querySelector('.ccmany').hidden=grouping||!flat||flat.getLayers().length<=MANY_FLAT;
}
const ICON_EXPAND='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>';
const ICON_LIST='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>';
// keep the wide (tablet/PC) layout exact: the panels fill the height under the header
function measureHeader(){ document.documentElement.style.setProperty('--hh',document.querySelector('header').offsetHeight+document.getElementById('routebar').offsetHeight+'px'); if(map) map.invalidateSize(); }
window.addEventListener('resize',measureHeader); window.addEventListener('orientationchange',()=>setTimeout(measureHeader,300));
function setMapOnly(on,quiet){
  const app=document.getElementById('app'); app.classList.toggle('maponly',on);
  const b=document.getElementById('maponlybtn');
  if(b){ b.innerHTML=on?ICON_LIST:ICON_EXPAND; b.title=b.ariaLabel=t(on?'showList':'mapOnly'); }
  if(!quiet) try{ localStorage.setItem('maponly',on?'1':''); }catch(e){}
  if(map) setTimeout(()=>map.invalidateSize(),50);
}
// --- runways & frequencies (in data/countries/XX.json, refreshed monthly by a GitHub Action) ---
const airInfo=Object.create(null); let aiOpen=false;
try{ aiOpen=localStorage.getItem('ai-open')==='1'; }catch(e){}
function infoHtml(a){
  const x=airInfo[a.code]; if(!x) return '';
  const fmt=n=>n==null?'?':n.toLocaleString(lang==='cs'?'cs-CZ':'en-GB');
  const rw=(x.r||[]), fq=(x.f||[]);
  const sum=[rw.map(r=>r[0]).filter(Boolean).join(', '), fq.length?fq[0][2]:''].filter(Boolean).join(' · ');
  let h=`<details class="ai"${aiOpen?' open':''}><summary>${t('aiTitle')} <small>${esc(sum)}</small></summary><div class="aib">`;
  if(rw.length) h+=`<h4>${t('runways')}</h4>`+rw.map(r=>`<div><b>${esc(r[0]||'—')}</b><span>${r[1]?fmt(r[1])+(r[2]?' × '+fmt(r[2]):'')+' m':''}${r[3]?(r[1]?', ':'')+esc(t('surf')[r[3]]||r[3]):''}${r[4]?', '+t('lit'):''}</span></div>`).join('');
  if(fq.length) h+=`<h4>${t('freqs')}</h4>`+fq.map(f=>`<div><span class="mhz">${esc(f[2])}</span><span>${esc(f[0])}${f[1]&&f[1].toUpperCase()!==f[0]?` <span class="d">${esc(f[1])}</span>`:''}</span></div>`).join('');
  return h+`<p>${t('aiNote')}</p></div></details>`;
}
// --- a custom strip's own description, shown like the runways box of an airfield ---
let editCustom=null, customFocus=''; // code of the strip whose fields are open; what gets focus after the switch
// Lines "Key: value" become two columns, other lines paragraphs. A line like "https://…" stays a paragraph.
// The summary lists the values of runway and frequency lines.
function customInfo(desc){
  const items=[], sum=[];
  for(const raw of String(desc||'').split(/\r?\n/)){
    const line=raw.trim(); if(!line) continue;
    const m=/^([^:]{1,30}):\s*(.*)$/.exec(line);
    if(m&&m[1].trim()&&m[2].trim()&&!m[2].startsWith('//')){
      const k=m[1].trim(), v=m[2].trim(); items.push({k,v});
      if(/drah|frekv|freq|runway|rwy/.test(fold(k))) sum.push(v);
    } else items.push({p:line});
  }
  return {items,sum:sum.join(' · ')};
}
// built with textContent only: the description is the user's own text
function customInfoBox(a){
  const {items,sum}=customInfo(a.desc); if(!items.length) return null;
  const el=(tag,cls,text)=>{ const e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e; };
  const det=el('details','ai ci'); det.open=true;
  const s=el('summary',null,t('cinfo'));
  if(sum) s.appendChild(el('small',null,sum));
  const body=el('div','aib');
  for(const it of items){
    if(it.p!=null){ body.appendChild(el('p',null,it.p)); continue; }
    const row=el('div'); row.append(el('b',null,it.k),el('span',null,it.v)); body.appendChild(row);
  }
  det.append(s,body);
  return det;
}
// landed airfields get a small green pin, the others a ring
// pins: gold = favourite (been there), green = landed, dark blue with a target = want to visit
function pinIcon(kindPin){
  const fill=kindPin==='gold'?'pinGold':kindPin==='want'?'pinWant':'pinG';
  const inner=kindPin==='want'?WANT_TARGET:'<path transform="translate(12 11) rotate(-45) scale(.42)" d="M0-12c1.3 0 2 1.2 2 2.6V-4l9 5.4v2.4L2 1.2V6l2.8 2.2V10L0 8.6-4.8 10V8.2L-2 6V1.2l-9 2.6V1.4l9-5.4v-5.4C-2-10.8-1.3-12 0-12z" fill="#fff"/>';
  return L.divIcon({className:'pin',iconSize:[22,30],iconAnchor:[11,26],popupAnchor:[0,-24],
    html:`<svg width="22" height="30" viewBox="0 0 24 34"><ellipse cx="12" cy="31.5" rx="5" ry="1.9" fill="rgba(0,0,0,.28)"/><path transform="translate(1,0)" d="M11 1C5.5 1 1 5.4 1 10.9 1 18.2 11 29 11 29s10-10.8 10-18.1C21 5.4 16.5 1 11 1z" fill="url(#${fill})" stroke="#fff" stroke-width="1.4"/>${inner}</svg>`});
}
// a favourite means "I have been there" – it always gets the (gold) pin
function pinKind(a){ const fl=flags[a.code]||{}; return fl.fav?'gold':visited[a.code]?'green':fl.want?'want':''; }
function wantsPin(a){ return !!pinKind(a); }
function newMarker(a){
  const landed=wantsPin(a);
  const m=landed?L.marker([a.lat,a.lon],{icon:pinIcon(pinKind(a)),keyboard:false,riseOnHover:true})
                :L.circleMarker([a.lat,a.lon],{radius:kind(a)==='icao'?7:5,weight:2,bubblingMouseEvents:false});
  m._code=a.code; m._hidden=false; m._pin=landed; m._pk=pinKind(a);
  m.on('click',()=>openCard(a));
  return m;
}
// Room the desktop card must leave free at the top of the map: the country button with its chips (+ 8 px).
function popupTopRoom(){
  if(!map) return 10;
  const mr=map.getContainer().getBoundingClientRect(), bar=document.getElementById('ccbar').getBoundingClientRect();
  return bar.height?Math.max(10,Math.round(bar.bottom-mr.top)+8):10;
}
// Keep the whole desktop card in view and below the controls. Called after every change of its content
// (opening, runways and frequencies, photos, From pilots); a card taller than the map scrolls inside.
// Never pp.update() here: the card is bound as a function, and update() calls it again, which rebuilds the
// whole card (open runways close again, new photos load and fit once more, the scroll jumps). Only the layout
// (size, scrolling, position) is recomputed, with Leaflet's own steps; vendor/leaflet is pinned at 1.9.4.
function fitPopup(pp){
  if(!map||!pp||!pp.isOpen||!pp.isOpen()) return;
  try{ pp._updateLayout(); pp._updatePosition(); }catch(e){}
  const c=pp.getElement(); if(!c) return;
  const mr=map.getContainer().getBoundingClientRect(), pr=c.getBoundingClientRect();
  const top=mr.top+popupTopRoom(), left=mr.left+10, right=mr.right-10, bottom=mr.bottom-10;
  let dx=0, dy=0;
  if(pr.top<top) dy=pr.top-top; else if(pr.bottom>bottom) dy=Math.min(pr.bottom-bottom,pr.top-top);
  if(pr.left<left) dx=pr.left-left; else if(pr.right>right) dx=pr.right-right;
  if(dx||dy) map.panBy([Math.round(dx),Math.round(dy)],{animate:false});
}
// The popup is bound on first use. Its own click toggle is taken off: every opening goes through openCard.
function popupOn(m,a){
  if(!m.getPopup()){
    const room=popupTopRoom();
    m.bindPopup(()=>popup(a),{maxHeight:Math.max(200,document.getElementById('map').clientHeight-room-60),autoPanPaddingTopLeft:[10,room],autoPanPaddingBottomRight:[10,10]});
    m.off('click',m._openPopup,m);
  }
  m.openPopup();
}
// every country, the home country included, goes into clusters that split up at the same zoom;
// custom strips have no country and stay single
function clustered(a){ return !!a.cc; }
function addMarker(a,batch){
  const m=newMarker(a);
  if(clustered(a)){ if(batch) batch.push(m); else ccLayer().addLayer(m); } else m.addTo(map);
  m._mine=!!a.cc&&!selCC.includes(a.cc);
  markers[a.code]=m; style(a);
}
function swapMarker(a){
  const old=markers[a.code]; if(!old) return;
  const wasOpen=!!(old.isPopupOpen&&old.isPopupOpen()), hidden=old._hidden;
  const m=newMarker(a); m._hidden=hidden; m._mine=old._mine; markers[a.code]=m;
  // the temporary marker stays a single marker on the map, its card stays open
  if(peek&&peek.m===old){ peek.m=m; peek.swap=true; if(old._map) map.removeLayer(old); peek.swap=false; watchPeek(m); m.addTo(map); }
  else if(clustered(a)){ const c=ccLayer(); if(c.hasLayer(old)) c.removeLayer(old); if(!hidden) c.addLayer(m); }
  else { if(old._map) map.removeLayer(old); if(!hidden) m.addTo(map); }
  if(wasOpen&&!hidden) setTimeout(()=>{ if(m._map) popupOn(m,a); },0);
}
// --- an airfield of a country that is not shown, found by the search: one temporary marker with its card ---
// The selection of countries does not change and no other airfield of that country appears. The marker goes when
// its card closes, with the next search, when another card opens or when the country is added. If it became an own
// airfield meanwhile, its permanent marker takes over at that moment, so the open card is never interrupted.
function watchPeek(m){ m.on('popupclose',()=>{ if(peek&&peek.m===m&&!peek.swap) clearPeek(); }); }
function clearPeek(){
  if(!peek) return;
  const p=peek; peek=null;
  if(cardSheet.isOpen()&&sheetA&&sheetA.code===p.a.code) cardSheet.close();
  if(markers[p.a.code]===p.m) delete markers[p.a.code];
  if(p.m._map) map.removeLayer(p.m);
  // shown on its own now (its country was added, or it just became an own airfield): the real marker takes over
  if(map&&wantMarker(p.a)&&!markers[p.a.code]){ addMarker(p.a); applyMapFilter([p.a],f.value); }
}
// the shown airfield with this code, the temporary one, or one kept only until its card closes
function findShown(code){
  return allData().find(x=>x.code===code)||(peek&&peek.a.code===code?peek.a:null)
    ||(markers[code]&&markers[code]._mine?Object.values(ccData).flat().find(x=>x.code===code):null)||null;
}
async function openElsewhere(cc,code){
  if(!map||!CCS.includes(cc)) return;
  try{ await loadCountry(cc); }catch(e){ status(t('loadFail')); if(routeAdd) Route.say(t('loadFail')); return; }
  const a=(ccData[cc]||[]).find(x=>x.code===code); if(!a) return;
  if(routeAdd){ routeAdd(a,true); return; }
  // a shown airfield opens as usual; a closed one without own data has no marker, it gets the temporary one
  if(markers[a.code]&&!(peek&&peek.a.code===a.code)){ showOnMap(a); return; }
  clearPeek();
  if(markers[a.code]){ showOnMap(a); return; } // never a second marker for one code
  const m=newMarker(a); markers[a.code]=m; peek={a,m,swap:false}; watchPeek(m); m.addTo(map); style(a);
  map.setView([a.lat,a.lon],12,{animate:false});
  openCard(a,document.activeElement);
}
// "Show all airfields: <country>" in the card of the temporary airfield adds its country to the selection
async function showAllOf(a){
  if(!CCS.includes(a.cc)) return;
  clearPeek();
  selCC=CCS.filter(x=>selCC.includes(x)||x===a.cc); ccOffer='';
  await applyCountries();
  const b=(ccData[a.cc]||[]).find(x=>x.code===a.code); if(b) showOnMap(b);
}
function showOnMap(a){
  if(routeAdd){ routeAdd(a,true); return; }
  const m=markers[a.code]; if(!map||!m) return;
  const opener=document.activeElement;
  if(grouping&&cluster&&cluster.hasLayer&&cluster.hasLayer(m)){
    // above zoom 10 clusters split up; wait until the marker is really on the map, then open it
    map.setView([a.lat,a.lon],12,{animate:false});
    let n=0; const tryOpen=()=>{ if(m._map) openCard(a,opener); else if(n++<40) setTimeout(tryOpen,50); }; tryOpen();
  }
  else { map.setView([a.lat,a.lon],12,{animate:!useSheet()}); openCard(a,opener); }
}
// --- the airfield card: a popup on the map on wide screens, a sheet sliding up from below on phones ---
// Every opening goes through openCard. The sheet itself (heights, drag, history, Esc, focus) is in sheet.js.
const sheet=document.getElementById('cardsheet'), sheetBody=sheet.querySelector('.csbody');
let sheetA=null;
const cardSheet=Sheets.make(sheet,{bodyClass:'cardopen',
  focusBack:()=>map?map.getContainer():null,
  onHidden:()=>{ if(!cardSheet.isOpen()){ sheetBody.textContent=''; sheetA=null; reviewFormFor=null; editCustom=null; clearPeek(); scheduleMine(); } },
  onSettle:st=>{ if(st==='half'&&sheetA) setTimeout(()=>panAboveSheet(sheetA),230); }});
function useSheet(){ return sheetMQ.matches; }
function isCardOpen(a){ if(cardSheet.isOpen()&&sheetA&&sheetA.code===a.code) return true; const m=markers[a.code]; return !!(m&&m.isPopupOpen&&m.isPopupOpen()); }
function openCard(a,opener){
  if(peek&&peek.a.code!==a.code) clearPeek();
  if(routeAdd){ routeAdd(a); return; }
  if(reviewFormFor&&reviewFormFor!==a.code) reviewFormFor=null; // another card: the form's draft stays on the device
  if(editCustom&&editCustom!==a.code) editCustom=null; // another card ends editing a strip (every field is saved on change)
  const m=markers[a.code];
  if(!useSheet()){ if(m&&m._map) popupOn(m,a); return; }
  if(map) map.closePopup();
  openSheet(a,opener);
}
function cardMeta(a){
  if(a.custom) return [a.short,t('custom')].filter(Boolean).join(' · ');
  return [a.code,a.icao?'ICAO: '+a.icao:'',a.town,a.elev?a.elev+' ft':'',a.cc&&a.cc!==home&&COUNTRIES[a.cc]?ccName(a.cc):''].filter(Boolean).join(' · ');
}
function fillSheet(a){
  const top=sheetBody.scrollTop;
  sheet.querySelector('#cstitle').textContent=a.name;
  sheet.querySelector('.csmeta').textContent=cardMeta(a);
  sheetBody.textContent=''; sheetBody.appendChild(popup(a));
  sheetBody.scrollTop=top;
}
// keep the airfield visible in the strip of map above the sheet
function panAboveSheet(a){
  if(!map) return;
  const mr=map.getContainer().getBoundingClientRect(), top=window.innerHeight-sheet.getBoundingClientRect().height;
  const visBottom=Math.min(mr.bottom,top); if(visBottom-mr.top<60) return;
  const p=map.latLngToContainerPoint([a.lat,a.lon]);
  map.panBy([p.x-mr.width/2,p.y-(visBottom-mr.top)/2],{animate:true});
}
function openSheet(a,opener){
  const again=cardSheet.isOpen();
  sheetA=a; fillSheet(a); if(again) sheetBody.scrollTop=0;
  cardSheet.show(opener);
  setTimeout(()=>panAboveSheet(a),230);
}
// crossing the breakpoint (rotating the phone) moves an open card between the sheet and the popup
sheetMQ.addEventListener('change',()=>{
  if(useSheet()){ if(!map) return; const m=Object.values(markers).find(x=>x.isPopupOpen&&x.isPopupOpen()); if(!m) return; const a=findShown(m._code); if(peek&&peek.m===m) peek.swap=true; map.closePopup(); if(peek) peek.swap=false; if(a) openSheet(a,null); }
  else if(cardSheet.isOpen()&&sheetA){ const a=sheetA; cardSheet.close(); const m=markers[a.code]; if(m&&m._map) popupOn(m,a); }
});
function dropMarker(code){
  if(peek&&peek.a.code===code){ clearPeek(); return; }
  const m=markers[code]; if(!m) return;
  const g=[cluster,flat].find(g=>g&&g.hasLayer&&g.hasLayer(m));
  if(g) g.removeLayer(m); else if(m._map) map.removeLayer(m);
  delete markers[code];
}
// after the home country changes, markers move between the map and the clusters
function dropCountryMarkers(){ for(const c of Object.keys(ccData)) ccData[c].forEach(a=>dropMarker(a.code)); }
// A marker belongs on the map: its country is selected (a closed airfield only for whoever has own data on it, like
// in the list), or it is an own airfield of another country.
function wantMarker(a){ return selCC.includes(a.cc)?(!a.closed||hasOwnData(a)):alwaysMine&&isMine(a); }
// Returns true when a marker was added or removed.
function syncForeignMarkers(){
  if(!map) return false;
  const add=[]; let changed=false;
  for(const c of Object.keys(ccData)){
    const sel=selCC.includes(c);
    ccData[c].forEach(a=>{
      // the temporary marker belongs to no country: it leaves with its card, and clearPeek puts the real one if due
      if(peek&&peek.a.code===a.code) return;
      const want=wantMarker(a), m=markers[a.code];
      if(want&&!m){ addMarker(a,add); changed=true; }
      else if(want) m._mine=!sel;
      // an own airfield that lost its last mark (or the switch went off) stays until its card closes
      else if(m&&!(m._mine&&!sel&&isCardOpen(a))){ dropMarker(a.code); changed=true; }
    });
  }
  if(add.length) addAll(ccLayer(),add);
  renderGroupNote();
  return changed;
}
// --- own airfields from countries that are not selected ---
// Every render() schedules a check, so any change counts: a mark, a sync, an import, another account, the switch.
// The delay matters: when the last mark goes, the marker changes and the desktop card closes for a moment and opens
// again (swapMarker). The check runs after that and sees the card open.
let mineTimer=0, mineRetry=0, mineBusy=false, mineAgain=false, applying=0;
const mineFailed=new Set(); // countries that failed to load ('index' = the list of exceptions)
function scheduleMine(){ clearTimeout(mineTimer); mineTimer=setTimeout(syncMine,50); }
function syncMine(){
  if(applying) return; // the selected countries come first, their render() schedules this again
  placeMine();
  loadMine();
}
function placeMine(){ if(syncForeignMarkers()){ applyMapFilter(allData(),f.value); refreshClusters(); } }
// own codes that no loaded country file has
function missingMine(){
  const own=new Set(Object.keys(visited).concat(Object.keys(flags)).filter(code=>!custom[code]&&isMine({code})));
  if(own.size) for(const c of Object.keys(ccData)) for(const a of ccData[c]) own.delete(a.code);
  return [...own];
}
// Downloads only the countries with own airfields. The country comes from the code; a few codes are exceptions and
// need index.json first (CZ-0052 lies in Slovakia). Whoever has airfields only in the selected countries downloads
// nothing. Failed files wait for a retry, so typing in the search offline does not ask for them again and again.
async function loadMine(){
  if(!alwaysMine) return;
  if(mineBusy){ mineAgain=true; return; }
  const missing=missingMine(); if(!missing.length) return;
  mineBusy=true;
  let tried=false, loaded=false;
  try{
    if(!ccIndex&&!mineFailed.has('index')){ tried=true; try{ await loadCCIndex(); }catch(e){ mineFailed.add('index'); } }
    if(ccIndex){
      const need=[...new Set(missing.map(code=>countryOfCode(code,ccIndex.exceptions)))].filter(c=>CCS.includes(c)&&!selCC.includes(c)&&!ccData[c]&&!mineFailed.has(c));
      if(need.length){
        tried=true;
        (await Promise.allSettled(need.map(loadCountry))).forEach((r,i)=>{ if(r.status==='rejected') mineFailed.add(need[i]); else loaded=true; });
      }
    }
  }finally{ mineBusy=false; }
  if(mineFailed.size){ clearTimeout(mineRetry); mineRetry=setTimeout(()=>{ if(navigator.onLine!==false) retryMine(); },30000); }
  // the marks may have changed during the download (another account): everything is taken from the current ones
  if(loaded){ if(!applying) placeMine(); render(); } else if(tried) countLabels(allData());
  if(mineAgain){ mineAgain=false; scheduleMine(); }
}
function retryMine(){ if(!mineFailed.size) return; mineFailed.clear(); scheduleMine(); }
// still on its way to the map, so the header does not count it as missing yet
function minePending(code){
  if(!alwaysMine) return false;
  if(!ccIndex) return !mineFailed.has('index');
  const c=countryOfCode(code,ccIndex.exceptions);
  return CCS.includes(c)&&!selCC.includes(c)&&!ccData[c]&&!mineFailed.has(c);
}
function setAlwaysMine(on){
  if(on===alwaysMine) return;
  alwaysMine=on; mineFailed.clear();
  try{ if(on) localStorage.removeItem(MYKEY); else localStorage.setItem(MYKEY,'0'); }catch(e){}
  placeMine(); render();
}
// one file per country: its airfields and their runways and frequencies
function loadCountry(c){
  if(!CCS.includes(c)) return Promise.reject(new Error('unknown country'));
  if(!ccLoading[c]) ccLoading[c]=fetch('data/countries/'+c+'.json').then(r=>{ if(!r.ok) throw new Error(r.status); return r.json(); })
    .then(j=>{
      ccData[c]=(Array.isArray(j.airports)?j.airports:[]).filter(a=>a&&a.cc===c&&typeof a.code==='string');
      if(j.info&&typeof j.info==='object') Object.assign(airInfo,j.info);
    }).catch(e=>{ delete ccLoading[c]; throw e; });
  return ccLoading[c];
}
let ccIndex=null, ccIndexLoading=null;
function loadCCIndex(){
  if(!ccIndexLoading) ccIndexLoading=fetch('data/countries/index.json').then(r=>{ if(!r.ok) throw new Error(r.status); return r.json(); })
    .then(j=>{ ccIndex={countries:j.countries||{},exceptions:j.exceptions||{}}; }).catch(e=>{ ccIndexLoading=null; throw e; });
  return ccIndexLoading;
}
async function applyCountries(){
  try{ localStorage.setItem(CCKEY,JSON.stringify(selCC)); if(!homeKnown) localStorage.setItem(ASSUMEDKEY,'1'); }catch(e){}
  const need=selCC.filter(c=>!ccData[c]);
  if(need.length){
    status(t('loading'));
    applying++;
    const res=await Promise.allSettled(need.map(loadCountry));
    applying--;
    status(res.some(r=>r.status==='rejected')?t('loadFail'):'');
  }
  syncForeignMarkers(); allData().forEach(style); refreshClusters(); refreshTotal(); render(); renderCC(); renderHomeHint();
}
// --- country picker: button with chips on the map, panel (bottom sheet on phones, floating window on desktop) ---
const ccBtn=document.getElementById('ccbtn'), ccChips=document.getElementById('ccchips'), ccSheet=document.getElementById('ccsheet'), ccBack=document.getElementById('ccback');
// the same sheet as the card on phones, a floating window on wide screens; a tap outside closes it
const ccPanel=Sheets.make(ccSheet,{window:true,bodyClass:'ccopen',focusBack:()=>ccBtn,onOpen:()=>{ ccBack.hidden=false; },onClose:()=>{ ccBack.hidden=true; if(window.Route) Route.resume(); }});
const ccList=ccSheet.querySelector('.cclist'), ccQ=ccSheet.querySelector('.ccq'), ccPicks=ccSheet.querySelector('.ccpicks');
let ccTop=[], ccOffer='';
const ccOpen=new Set(); // regions left open while the panel redraws
const ccName=c=>COUNTRIES[c][lang==='cs'?'cs':'en'];
const fold=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
// landings per country; codes tell their country (or are listed in the index), custom strips are left out
function landingsByCountry(){
  const out={};
  for(const code of Object.keys(visited)){
    if(!visited[code]||custom[code]) continue;
    const c=countryOfCode(code,ccIndex&&ccIndex.exceptions);
    if(c) out[c]=(out[c]||0)+1;
  }
  return out;
}
function el(tag,cls,text){ const e=document.createElement(tag); if(cls) e.className=cls; if(text!=null) e.textContent=text; return e; }
function addCountries(list){ selCC=CCS.filter(x=>selCC.includes(x)||list.includes(x)); applyCountries(); }
// a region can mean a lot of data: above 1 MB not downloaded yet, ask first (sizes come from index.json)
const BIG_DOWNLOAD=1024*1024;
function downloadSize(list){
  let n=0, bytes=0;
  for(const c of list){ if(ccData[c]||!ccIndex||!ccIndex.countries[c]) continue; n+=ccIndex.countries[c].n||0; bytes+=ccIndex.countries[c].bytes||0; }
  return {n,bytes};
}
async function selectRegion(list){
  if(!ccIndex){ try{ await loadCCIndex(); }catch(e){} }
  const {n,bytes}=downloadSize(list);
  if(bytes>BIG_DOWNLOAD&&!confirm(t('ccBig')(n.toLocaleString(lang==='cs'?'cs-CZ':'en-GB'),(bytes/1048576).toFixed(1)))) return;
  addCountries(list);
}
// clearing a region keeps at least one country: the home country when nothing else is left
function clearRegion(list){ selCC=CCS.filter(x=>selCC.includes(x)&&!list.includes(x)); if(!selCC.length) selCC=[home]; ccOffer=''; applyCountries(); }
function setHome(c){
  if(!CCS.includes(c)) return;
  home=c; homeKnown=true; try{ localStorage.setItem(HOMEKEY,c); localStorage.removeItem(ASSUMEDKEY); }catch(e){}
  dropCountryMarkers();
  if(!selCC.includes(c)) selCC=CCS.filter(x=>selCC.includes(x)||x===c);
  applyCountries();
}
// row: checkbox, code, name, own landings, airfield count, house to make it the home country.
// The last selected country cannot be switched off.
function ccRow(c,mine){
  const f=document.createDocumentFragment(), row=el('div','ccrow'+(c===home&&homeKnown?' home':'')), lab=el('label','cclab');
  const i=el('input'); i.type='checkbox'; i.name='cc'; i.value=c; i.checked=selCC.includes(c); i.disabled=i.checked&&selCC.length===1;
  i.onchange=()=>{ const on=i.checked; selCC=CCS.filter(x=>x===c?on:selCC.includes(x)); if(!selCC.length) selCC=[c]; ccOffer=on?c:''; applyCountries(); };
  lab.append(i,el('span','cccode',c),el('span','ccname',ccName(c)));
  if(mine[c]){ const m=el('span','ccmine','✓ '+mine[c]); m.title=t('ccLandings')(mine[c]); m.setAttribute('aria-label',m.title); m.setAttribute('role','img'); lab.append(m); }
  const n=ccIndex&&ccIndex.countries[c]?ccIndex.countries[c].n:'';
  lab.append(el('span','ccn',n===''?'':String(n)));
  const h=el('button','cchome','⌂'); h.type='button';
  h.title=t(c===home&&homeKnown?'homeIs':'homeSet'); h.setAttribute('aria-label',h.title+': '+ccName(c)); h.setAttribute('aria-pressed',String(c===home&&homeKnown));
  h.onclick=()=>setHome(c);
  row.append(lab,h); f.append(row);
  // just switched on: offer its neighbours that are not shown yet
  if(ccOffer===c){
    const nb=(COUNTRY_NEIGHBOURS[c]||[]).filter(x=>CCS.includes(x)&&!selCC.includes(x));
    if(nb.length){
      const d=el('div','ccoffer'); d.append(el('span',null,t('ccNbOf')+' ('+ccName(c)+'):'));
      nb.forEach(x=>{ const b=el('button','ccadd','+ '+x); b.type='button'; b.title=ccName(x); b.onclick=()=>addCountries([x]); d.append(b); });
      if(nb.length>1){ const all=el('button','ccadd all',t('ccAddAll')); all.type='button'; all.onclick=()=>addCountries(nb); d.append(all); }
      f.append(d);
    }
  }
  return f;
}
function renderCCList(){
  const mine=landingsByCountry(), q=fold(ccQ.value.trim());
  ccList.textContent='';
  if(q){
    const hits=CCS.filter(c=>fold(c+' '+COUNTRIES[c].cs+' '+COUNTRIES[c].en).includes(q));
    if(!hits.length) ccList.append(el('p','ccnone',t('ccNone')));
    hits.forEach(c=>ccList.append(ccRow(c,mine)));
    return;
  }
  if(ccTop.length){ ccList.append(el('h4','ccsec',t('ccMine'))); ccTop.forEach(c=>ccList.append(ccRow(c,mine))); }
  // neighbours of the home country first, all of them (also the ones already shown above); a country may then
  // appear twice, every row reads the same selection, so the checkboxes always agree
  const near=nearCountries();
  if(near.length) ccList.append(ccGroup('near',t('ccNear')(ccName(home)),near,near,mine));
  for(const r of COUNTRY_REGIONS){
    const cs=CCS.filter(c=>COUNTRIES[c].r===r&&!ccTop.includes(c)); if(!cs.length) continue;
    ccList.append(ccGroup(r,t('ccRegions')[r],cs,CCS.filter(c=>COUNTRIES[c].r===r),mine));
  }
}
// land neighbours of the home country that have data
function nearCountries(){ return (COUNTRY_NEIGHBOURS[home]||[]).filter(c=>CCS.includes(c)); }
// a group with select all / clear for every country in it (all), showing the rows in shown
function ccGroup(key,title,shown,all,mine){
  const d=el('details','ccgrp'+(key==='near'?' near':'')), s=el('summary',null,title+' ');
  d.dataset.group=key;
  d.open=ccOpen.has(key); d.addEventListener('toggle',()=>{ if(d.open) ccOpen.add(key); else ccOpen.delete(key); });
  s.append(el('small',null,String(shown.length)));
  // the buttons live in the summary, so they must not open or close the group
  const acts=el('span','ccracts'), ra=el('button','ccract',t('ccRegionAll')), rn=el('button','ccract',t('ccRegionNone')); ra.type=rn.type='button';
  ra.onclick=e=>{ e.preventDefault(); e.stopPropagation(); selectRegion(all); };
  rn.onclick=e=>{ e.preventDefault(); e.stopPropagation(); clearRegion(all); };
  acts.append(ra,rn); s.append(acts);
  d.append(s); shown.forEach(c=>d.append(ccRow(c,mine)));
  return d;
}
function renderCCPicks(){
  ccPicks.textContent='';
  const none=el('button','ccpick clear',t('ccClear')); none.type='button';
  none.onclick=()=>{ selCC=[home]; ccOffer=''; applyCountries(); };
  ccPicks.append(none);
}
function renderCC(){
  ccBtn.textContent='🌍 '+t('countries')+' ▾'; ccBtn.title=t('countries')+': '+selCC.join(', ');
  ccChips.textContent='';
  selCC.slice(0,4).forEach(c=>ccChips.append(el('span','ccchip'+(c===home&&homeKnown?' home':''),c)));
  if(selCC.length>4) ccChips.append(el('span','ccchip more','+'+(selCC.length-4)));
  if(ccPanel.isOpen()){ ccSheet.querySelector('.cchomehint').hidden=homeKnown; renderCCPicks(); renderCCList(); }
}
// a quiet hint on the map while the home country is only assumed; closing it is remembered
const homeHint=document.getElementById('homehint');
function renderHomeHint(){
  let closed=false; try{ closed=localStorage.getItem(HINTKEY)==='closed'; }catch(e){}
  homeHint.hidden=homeKnown||closed;
}
homeHint.querySelector('.hhpick').onclick=()=>openCC();
homeHint.querySelector('.hhx').onclick=()=>{ try{ localStorage.setItem(HINTKEY,'closed'); }catch(e){} homeHint.hidden=true; };
// countries with a favourite or want-to-visit flag (also from a search outside the shown countries)
function flaggedCountries(){
  const out=new Set();
  for(const code of Object.keys(flags)){ if(custom[code]) continue; const c=countryOfCode(code,ccIndex&&ccIndex.exceptions); if(c) out.add(c); }
  return out;
}
// "Mine & selected": the home country, the selection and every country with own landings or flags
function mineTop(){ const mine=landingsByCountry(), fl=flaggedCountries(); return CCS.filter(c=>c===home||selCC.includes(c)||mine[c]||fl.has(c)); }
function openCC(){
  ccTop=mineTop(); ccOffer=''; ccOpen.clear(); ccOpen.add('near');
  ccQ.value=''; ccPanel.show(document.activeElement);
  renderCC();
  if(!ccIndex) loadCCIndex().then(()=>{ if(ccPanel.isOpen()){ ccTop=mineTop(); renderCCList(); } }).catch(()=>{});
}
function closeCC(){ ccPanel.close(); }
ccBtn.onclick=openCC; ccChips.onclick=openCC;
// "+N elsewhere" in the header count opens the same picker
document.getElementById('cntelse').onclick=()=>openCC();
const ccGroupCb=ccSheet.querySelector('.ccgroupcb');
ccGroupCb.checked=grouping; ccGroupCb.onchange=()=>setGrouping(ccGroupCb.checked);
const ccMyCb=ccSheet.querySelector('.ccmycb');
ccMyCb.checked=alwaysMine; ccMyCb.onchange=()=>setAlwaysMine(ccMyCb.checked);
ccQ.oninput=renderCCList;
// typing a country: the sheet takes the full height, so the keyboard cannot hide the list
ccQ.addEventListener('focus',()=>ccPanel.expand());
ccBack.onclick=closeCC;
ccSheet.querySelector('.ccdone').onclick=closeCC;
function style(a){
  let m=markers[a.code]; if(!m) return;
  const v=visited[a.code], colors={icao:'#C4177C',slz:'#2C64B5',custom:'#8A5A2B'};
  const fl=flags[a.code]||{};
  if(m._pin!==wantsPin(a)){ swapMarker(a); m=markers[a.code]; }
  if(m._pin){ const k=pinKind(a); if(m._pk!==k){ m._pk=k; m.setIcon(pinIcon(k)); } return; }
  m.setStyle({color:colors[kind(a)],fillColor:'#fff',fillOpacity:.9,weight:2});
}
// cluster bubbles turn green when they contain a landed airfield – recompute after changes
function refreshClusters(){ if(grouping&&cluster&&cluster.refreshClusters) cluster.refreshClusters(); }
const today=()=>new Date().toISOString().slice(0,10);
function popup(a){
  const v=visited[a.code]||{}, isCustom=!!a.custom;
  // a custom strip shows like an airfield; its fields are there only after "Edit airstrip"
  const editing=isCustom&&editCustom===a.code;
  const d=document.createElement('div');d.className='pop'+(isCustom?' custom':'')+(editing?' cedit':'');
  if(reviewFormFor===a.code&&!isCustom&&account&&window.reviewForm){ d.appendChild(buildReviewForm(a)); watchCardSize(d,a); return d; }
  let html='';
  if(editing) html+=`<input type="text" name="cname" class="cname" value="${esc(a.name)}" placeholder="${esc(t('addName'))}"><input type="text" name="cshort" class="cshort" maxlength="8" value="${esc(a.short||'')}" placeholder="${esc(t('shortPh'))}">`;
  else if(isCustom) html+='<b></b><div class="m"></div>'; // filled with textContent below
  else html+=`<b>${esc(a.name)}</b><div class="m">${esc(a.code)}${a.icao?' · ICAO: '+esc(a.icao):''}${a.town?' · '+esc(a.town):''}${a.elev?' · '+esc(String(a.elev))+' ft':''}${a.cc&&a.cc!==home&&COUNTRIES[a.cc]?' · '+ccName(a.cc):''}</div>`;
  if(!isCustom&&a.closed) html+=`<div class="closednote">${esc(closedNote(a))}</div>`;
  const fl=flags[a.code]||{};
  html+=`<div class="flags"><button type="button" class="flag fav${fl.fav?' on':''}">${fl.fav?'★':'☆'} ${t('fav')}</button><button type="button" class="flag want${fl.want?' on':''}">${WANT_ICON} ${t('want')}</button></div>`;
  if(!isCustom) html+=infoHtml(a);
  if(editing) html+=`<textarea name="cdesc" class="cdesc" placeholder="${esc(t('descPh'))}">${esc(a.desc||'')}</textarea>`;
  const pics=getPics(a);
  // My log: the landing with its note (always private) and the user's photos of this place.
  html+=`<section class="diary"><h3>${esc(t('diary'))}</h3>`;
  html+=`<label><input type="checkbox" name="landed" class="landed-cb" ${v.date!==undefined?'checked':''}> ${t('here')}</label>
  <input type="date" name="landed-date" class="landed-date" value="${esc(v.date||'')}"><input type="text" name="landed-note" class="landed-note" placeholder="${esc(t('note'))}" value="${esc(v.note||'')}">`;
  // Every photo carries a small label, bottom left: "Only me" / "Shared". It is a real button with a 44 px target.
  // A photo still uploading says so. Where sharing is not possible (guest, no nickname, no landing, custom strip)
  // the label stays "Only me" and a tap tells why; the database refuses those shares too. Stopping a share is
  // always possible.
  const why=shareBlock(a);
  const picState=(p,i)=>{
    if(account&&!p.id) return `<span class="picstate up" role="status">${esc(t('picUploading'))}</span>`;
    const on=!!p.pub, off=!on&&!!why, lbl=off?t(why):t(on?'shareUndo':'shareDo');
    return `<button type="button" class="share${on?' on':''}${off?' off':''}" data-i="${i}" aria-pressed="${on}"${off?' aria-disabled="true"':''} title="${esc(lbl)}" aria-label="${esc(lbl)}"><span>${on?SHARE_ON_ICON:SHARE_OFF_ICON}${esc(t(on?'shareOn':'shareOff'))}</span></button>`;
  };
  if(pics.length) html+=`<div class="gal">${pics.map((p,i)=>`<div${p.pub?' class="shared"':''}><img src="${esc(p.thumb||p.url)}" data-i="${i}" alt="">${picState(p,i)}<button type="button" class="rmpic" data-i="${i}" title="${esc(t('removePhoto'))}" aria-label="${esc(t('removePhoto'))}">×</button></div>`).join('')}</div>`;
  // a button in the app's style; the file input stays inside it, invisible but focusable, for keyboard and screen readers.
  // The limit shows only once it is reached.
  html+= pics.length<MAXPH ? `<label class="addphoto">${t('photoAdd')}<input type="file" name="cphoto" accept="image/*" multiple class="cphoto"></label>`
                           : `<div class="photolimit">${t('photoLimit')}</div>`;
  html+=`</section>`;
  d.innerHTML=html;
  const fit=watchCardSize(d,a);
  if(!isCustom){
    const sec=window.community.section(a.code,{t,lang:()=>lang,fmtDate:fmtDay,fmtMonth:m=>{ const [y,mo]=String(m).split('-'); return Number(mo)+'/'+y; },
      signedIn:()=>!!account, nickname:()=>window.authNickname?window.authNickname():null,
      landedOn:()=>visited[a.code]?(visited[a.code].date||''):null, myReview:()=>myReviews[a.code]||null,
      onResize:fit, openPhoto:openLightbox,
      onRate:()=>openReviewForm(a),
      onChanged:()=>reviewsChanged(a)});
    // The section swaps elements while handling a click. Leaflet then finds no card above the removed
    // element, takes it for a click on the map and closes the card, so the click must stop here.
    sec.addEventListener('click',e=>e.stopPropagation());
    d.appendChild(sec);
  }
  // an airfield found in a country that is not shown: one tap adds the whole country
  if(!isCustom&&CCS.includes(a.cc)&&!selCC.includes(a.cc)){
    const all=document.createElement('button'); all.type='button'; all.className='showall'; all.textContent=t('showAll')(ccName(a.cc));
    all.onclick=e=>{ e.stopPropagation(); showAllOf(a); };
    d.insertBefore(all,d.querySelector('.flags'));
  }
  if(!isCustom&&!airInfo[a.code]&&CCS.includes(a.cc)&&!ccLoading[a.cc]) loadCountry(a.cc).then(()=>{ if(airInfo[a.code]&&isCardOpen(a)) refreshCard(a); }).catch(()=>{});
  const det=d.querySelector('details.ai');
  if(det) det.addEventListener('toggle',()=>{
    if(det.open===aiOpen) return; // the browser also fires 'toggle' when a card is built already open
    aiOpen=det.open; try{ localStorage.setItem('ai-open',aiOpen?'1':''); }catch(e){}
  });
  if(!editing){
    const ms=document.createElement('button'); ms.type='button'; ms.className='btn sec measure'; ms.textContent=t('measure');
    ms.onclick=e=>{ e.stopPropagation(); Route.start(a); };
    d.insertBefore(ms,d.querySelector('.diary'));
  }
  const cb=d.querySelector('.landed-cb'), dt=d.querySelector('.landed-date'), nt=d.querySelector('.landed-note');
  // a landing changes what the card offers (sharing photos, rating), so the card is redrawn
  cb.onchange=()=>{ if(cb.checked){ if(!dt.value) dt.value=today(); set(a,{date:dt.value,note:nt.value}); } else set(a,null); refreshCard(a); };
  dt.onchange=nt.onchange=()=>{ if(cb.checked) set(a,{date:dt.value,note:nt.value}); };
  if(isCustom&&!editing){
    d.querySelector('b').textContent=a.name; d.querySelector('.m').textContent=cardMeta(a);
    const diary=d.querySelector('.diary'), box=customInfoBox(a);
    if(box) d.insertBefore(box,diary);
    const ed=document.createElement('button'); ed.type='button'; ed.className='btn sec cedbtn'; ed.textContent=t('cedit');
    ed.onclick=e=>{ e.stopPropagation(); editCustom=a.code; customFocus='.cname'; refreshCard(a); };
    d.insertBefore(ed,diary);
  }
  if(editing){
    const nameInp=d.querySelector('.cname'), shortInp=d.querySelector('.cshort'), descInp=d.querySelector('.cdesc');
    const keep=()=>{ a.name=nameInp.value.trim()||t('newStripDefault'); a.short=shortInp.value.trim().toUpperCase(); a.desc=descInp.value; saveCustom(a); };
    nameInp.onchange=shortInp.onchange=()=>{ keep(); render(); };
    descInp.onchange=keep;
    const bar=document.createElement('div'); bar.className='cedit-bar';
    const done=document.createElement('button'); done.type='button'; done.className='btn cdone'; done.textContent=t('cdone');
    done.onclick=e=>{ e.stopPropagation(); keep(); editCustom=null; customFocus='.cedbtn'; refreshCard(a); render(); };
    const del=document.createElement('button'); del.type='button'; del.className='del'; del.textContent=t('del');
    del.onclick=()=>{ if(confirm(t('delConfirm'))) deleteCustom(a); };
    bar.append(done,del); d.insertBefore(bar,d.querySelector('.diary'));
  }
  // after a switch between showing and editing the focus goes to the new control (keyboard and screen readers);
  // the fields get it only on wide screens, on a phone it would open the keyboard unasked
  if(isCustom&&customFocus){
    const sel=customFocus; customFocus='';
    if(sel!=='.cname'||!useSheet()) setTimeout(()=>{ const el=d.querySelector(sel); if(el&&el.isConnected) el.focus({preventScroll:true}); },0);
  }
  d.querySelector('.flag.fav').onclick=()=>{ toggleFlag(a,'fav'); refreshCard(a); };
  d.querySelector('.flag.want').onclick=()=>{ toggleFlag(a,'want'); refreshCard(a); };
  const fileInp=d.querySelector('.cphoto');
  if(fileInp) fileInp.onchange=async()=>{
    const files=[...fileInp.files].slice(0,MAXPH-getPics(a).length); if(!files.length) return;
    for(const f of files){
      try{
        const durl=await compressImage(f,account?1600:undefined,account?0.8:undefined);
        const pic={url:durl};
        const cur=getPics(a); if(cur.length>=MAXPH) break;
        setPics(a,[...cur,pic]);
      }catch(err){ status(t('bad')); }
    }
    refreshCard(a); render();
  };
  d.querySelectorAll('.gal img').forEach(img=>{ img.onclick=()=>openLightbox(getPics(a).map(p=>p.url),+img.dataset.i); });
  d.querySelectorAll('.share').forEach(b=>b.onclick=async e=>{
    e.stopPropagation();
    const p=getPics(a)[+b.dataset.i]; if(!p) return;
    const why=!p.pub&&shareBlock(a); if(why){ chipTip(b,t(why)); return; }
    if(!p.id) return;
    if(!p.pub&&!confirm(t('shareConfirm'))) return;
    b.disabled=true;
    try{ await setPhotoShared(a,p.id,!p.pub); }
    catch(err){ console.warn('share',err); b.disabled=false; chipTip(b,t(err&&err.code==='P0001'?'commLimit':'commFail')); return; }
    refreshCard(a);
  });
  // deleting asks first; a shared photo also leaves From pilots
  d.querySelectorAll('.rmpic').forEach(b=>b.onclick=()=>{
    const cur=getPics(a), i=+b.dataset.i, gone=cur[i]; if(!gone) return;
    if(!confirm(t(gone.pub?'photoDelShared':'photoDelConfirm'))) return;
    setPics(a,cur.filter((_,j)=>j!==i));
    refreshCard(a); render();
  });
  return d;
}
// fit only when the card really changes size (runways, photos, From pilots, the form), once per frame; scrolling
// inside the card changes no size, so it never moves the map. Fitting does not change the card's size: no loop.
function watchCardSize(d,a){
  let fitW=0, fitH=0, fitQueued=false, sizeWatch=null;
  const fit=()=>{
    if(fitQueued) return; fitQueued=true;
    requestAnimationFrame(()=>{
      fitQueued=false;
      if(!d.isConnected){ if(sizeWatch) sizeWatch.disconnect(); return; }
      const w=d.offsetWidth, h=d.offsetHeight; if(w===fitW&&h===fitH) return; fitW=w; fitH=h;
      fitPopup(markers[a.code]&&markers[a.code].getPopup());
    });
  };
  sizeWatch=typeof ResizeObserver==='function'?new ResizeObserver(fit):null;
  if(sizeWatch) sizeWatch.observe(d);
  return fit;
}
// a date (YYYY-MM-DD…) as the language writes it; the result goes into text only (textContent)
function fmtDay(d){ return t('dateFmt')(String(d).slice(0,10)); }
// --- the rating form: shown in place of the card, one panel at a time (review.js) ---
const draftKey=code=>accountKey('review-draft:'+code); // gone at sign-out and account deletion with the account's keys
function openReviewForm(a){
  if(!account||a.custom) return;
  if(!visited[a.code]){ status(t('rateNeedLanding')); return; }
  reviewFormFor=a.code; refreshCard(a,true);
}
function closeReviewForm(a,changed){
  if(reviewFormFor!==a.code) return;
  reviewFormFor=null;
  if(changed) reviewsChanged(a); else refreshCard(a,true);
}
// every photo of the log gets its id now (pid), so the form can remember which ones to share
function picsWithKeys(a){
  const cur=getPics(a); if(!cur.some(p=>!p.id&&!p.pid)) return cur;
  const next=cur.map(p=>p.id||p.pid?p:{...p,pid:newId()}); setPics(a,next); return next;
}
function buildReviewForm(a){
  const code=a.code, mine=myReviews[code]||null;
  return window.reviewForm.build({
    t, name:a.name, code, landedOn:visited[code]&&visited[code].date?fmtDay(visited[code].date):'', review:mine,
    nickname:()=>window.authNickname?window.authNickname():null, askNickname:()=>{ if(window.askNickname) window.askNickname(); },
    pics:()=>picsWithKeys(a), maxPics:MAXPH, icon:k=>window.community.icon(k),
    addPhotos:async files=>{
      const keys=[];
      for(const f of files.slice(0,MAXPH-getPics(a).length)){
        try{
          const pic={url:await compressImage(f,1600,0.8),pid:newId()};
          const cur=getPics(a); if(cur.length>=MAXPH) break;
          setPics(a,[...cur,pic]); keys.push(pic.pid);
        }catch(err){ status(t('bad')); }
      }
      render(); return keys;
    },
    draft:()=>{ try{ return JSON.parse(localStorage.getItem(draftKey(code))||'null'); }catch(e){ return null; } },
    saveDraft:v=>{ try{ localStorage.setItem(draftKey(code),JSON.stringify(v)); }catch(e){} },
    clearDraft:()=>{ try{ localStorage.removeItem(draftKey(code)); }catch(e){} },
    publish:v=>window.reviewForm.publish(v,{
      sync:()=>syncNow(true), landed:()=>!!visited[code],
      save:r=>window.backend.saveReview({airfield_code:code,...r}),
      pics:()=>getPics(a), setShared:(id,on)=>setPhotoShared(a,id,on),
    }),
    remove:()=>window.backend.deleteReview(mine.id),
    close:changed=>closeReviewForm(a,changed),
    onResize:()=>{ const m=markers[code]; if(m&&m.getPopup()) fitPopup(m.getPopup()); },
  });
}
// A small bubble above a photo's sharing label, with an arrow, instead of the status line at the bottom that is easy
// to miss. It stays inside My log (never wider than the card), is read out politely and goes after a few seconds or
// with the next tap anywhere else.
let chipTipOff=null;
function chipTip(btn,text){
  const box=btn.closest('.diary'); if(!box){ status(text); return; }
  if(chipTipOff) chipTipOff();
  const tip=document.createElement('div'), msg=document.createElement('span'), arrow=document.createElement('span');
  tip.className='chiptip'; tip.setAttribute('role','status'); tip.setAttribute('aria-live','polite'); arrow.className='chiptiparrow';
  tip.append(msg,arrow); box.appendChild(tip);
  let timer=0;
  const off=()=>{ clearTimeout(timer); document.removeEventListener('pointerdown',down,true); tip.remove(); if(chipTipOff===off) chipTipOff=null; };
  const down=e=>{ if(!tip.contains(e.target)) off(); };
  chipTipOff=off;
  requestAnimationFrame(()=>{
    msg.textContent=text; // set after the live region is in the page, so screen readers announce it
    const br=box.getBoundingClientRect(), cr=(btn.querySelector('span')||btn).getBoundingClientRect();
    tip.style.maxWidth=Math.max(120,Math.min(260,br.width-8))+'px';
    const w=tip.offsetWidth, h=tip.offsetHeight, cx=cr.left+cr.width/2-br.left;
    const left=Math.max(0,Math.min(br.width-w,cx-w/2));
    tip.style.left=left+'px'; tip.style.top=(cr.top-br.top-h-8)+'px';
    arrow.style.left=Math.max(8,Math.min(w-20,cx-left-6))+'px';
    setTimeout(()=>document.addEventListener('pointerdown',down,true),0);
    timer=setTimeout(off,4000);
  });
}
// Why a photo of this place cannot be shared now (a key of T), or '' when it can. The database checks the same:
// an account with a nickname, a landing at this airfield, never a custom strip.
function shareBlock(a){
  if(a.custom) return 'shareCustom';
  if(!account||!(window.authNickname&&window.authNickname())) return 'shareNoAccount';
  if(!visited[a.code]) return 'shareNoLanding';
  return '';
}
// Switches sharing of one uploaded photo on the server first, then in the log (shared state is never queued).
async function setPhotoShared(a,id,on){
  await window.backend.setPhotoPublic(id,on);
  setPics(a,getPics(a).map(x=>{ if(x.id!==id) return x; const {pub,...rest}=x; return on?{...rest,pub:true}:rest; }));
}
// photos open in the viewer (viewer.js): its own zoom, the page itself never zooms
function openLightbox(list,i=0){ PhotoViewer.open(list,i); }
function set(a,val){
  if(val){ val.ts=Date.now(); visited[a.code]=val; delete tomb['v:'+a.code]; }
  else {
    delete visited[a.code]; tomb['v:'+a.code]=Date.now();
    const fl=flags[a.code]; if(fl&&fl.fav){ const f={...fl}; delete f.fav; delete f.ts; if(f.want) flags[a.code]=f; else delete flags[a.code]; saveFlags(a.code); }
  }
  style(a); if(clustered(a)) refreshClusters(); render(); save();
}

let addMode=false;
const addBtn=document.getElementById('addbtn'), addHint=document.getElementById('addhint');
addBtn.onclick=()=>{
  if(routeAdd){ status(t('routeNoStrip')); Route.say(t('routeNoStrip')); return; }
  addMode=!addMode;
  addBtn.classList.toggle('on',addMode);
  addHint.style.display=addMode?'block':'none';
  document.getElementById('map').classList.toggle('addmode',addMode);
};
function placeCustom(lat,lon){
  const code='C'+Date.now().toString(36).toUpperCase();
  const a={code,name:t('newStripDefault'),lat:Math.round(lat*100000)/100000,lon:Math.round(lon*100000)/100000,elev:'',town:'',custom:true,desc:'',pics:[]};
  custom[code]=a; saveCustom(a); refreshTotal();
  if(!['all','custom','todo'].includes(f.value)) f.value='all'; // a new strip must stay visible on the map
  editCustom=code; // a new strip opens with its fields
  if(map){ addMarker(a); map.setView([lat,lon],13); openCard(a); }
  addMode=false; addBtn.classList.remove('on'); addHint.style.display='none';
  document.getElementById('map').classList.remove('addmode');
  render();
}
function deleteCustom(a){
  const now=Date.now();
  delete custom[a.code]; tomb['c:'+a.code]=now;
  if(visited[a.code]){ delete visited[a.code]; tomb['v:'+a.code]=now; }
  if(flags[a.code]){ delete flags[a.code]; tomb['f:'+a.code]=now; localStorage.setItem(FKEY,JSON.stringify(flags)); }
  saveCustom(); save();
  if(cardSheet.isOpen()&&sheetA&&sheetA.code===a.code) cardSheet.close();
  if(map&&markers[a.code]){ map.removeLayer(markers[a.code]); delete markers[a.code]; }
  refreshTotal(); render();
}

const list=document.getElementById('list'), q=document.getElementById('q'), f=document.getElementById('f');
// a new search takes the temporary marker away; the index comes with the first letter typed, not at start
q.oninput=()=>{ clearPeek(); if(q.value.trim()) loadSearch(); render(); };
f.onchange=()=>{
  render();
  // zoom the map to what the filter shows
  if(!map||f.value==='all') return;
  // own airfields of other countries count only for the personal filters: one in Norway must not zoom "ICAO only" out
  const personal=['done','fav','want'].includes(f.value);
  const pts=allData().filter(a=>matchesFilter(a,f.value)&&(personal||!a.cc||selCC.includes(a.cc))).map(a=>[a.lat,a.lon]);
  if(pts.length) map.fitBounds(pts,{padding:[30,30],maxZoom:10});
};
function matchesFilter(a,mode){
  const k=kind(a);
  if(mode==='icao')return k==='icao'; if(mode==='slz')return k==='slz'; if(mode==='custom')return k==='custom';
  if(mode==='done')return !!visited[a.code]; if(mode==='todo')return !visited[a.code];
  if(mode==='fav')return !!(flags[a.code]||{}).fav; if(mode==='want')return !!(flags[a.code]||{}).want; return true;
}
// the map shows only what the filter selects (search text filters just the list)
function applyMapFilter(data,mode){
  if(!map) return;
  const addC=[], remC=[];
  data.forEach(a=>{
    const m=markers[a.code]; if(!m||(peek&&peek.m===m)) return; // the temporary marker is in no layer, it stays with its card
    const show=matchesFilter(a,mode); if(m._hidden===!show) return;
    m._hidden=!show;
    if(clustered(a)){ (show?addC:remC).push(m); }
    else if(show) m.addTo(map); else map.removeLayer(m);
  });
  if(remC.length||addC.length){ const g=ccLayer(); if(remC.length) removeAll(g,remC); if(addC.length) addAll(g,addC); }
  renderGroupNote();
}
// The list draws in chunks: thousands of rows at once (Germany, France and Britain together are over 3000)
// make every change slow on a phone. More rows come as the list scrolls; search, filter and count use all data.
const LIST_CHUNK=200;
let listRows=[], listShown=0, listKey='', mineFrom=-1; // mineFrom: the first row of "My airfields in other countries"
// near the end of the list (600 px) the next chunk is drawn
list.addEventListener('scroll',()=>{ if(listShown<listRows.length&&list.scrollTop+list.clientHeight>list.scrollHeight-600) moreRows(LIST_CHUNK); },{passive:true});
function listRow(a){
    const v=visited[a.code], k=kind(a);
    const r=document.createElement('div');r.className='row'+(v?' done':'');
    r.innerHTML=`<input type="checkbox" name="visited" ${v?'checked':''}><div><div class="name">${esc(a.name)}${(flags[a.code]||{}).fav?'<span class="ic fav">★</span>':''}${(flags[a.code]||{}).want?'<span class="ic want">'+WANT_ICON+'</span>':''}</div><div class="meta">${a.cc&&a.cc!==home?`<span class="cc">${esc(a.cc)}</span>`:''}<span class="code ${k}">${k==='custom'?esc(a.short||'—'):esc(a.code)}</span> ${esc(a.town||'')}${a.closed?' <span class="closedtag">'+esc(t('closedTag'))+'</span>':''}${getPics(a).length?' 📷'+(getPics(a).length>1?getPics(a).length:''):''}</div></div><div class="date">${v&&v.date?esc(t('dateFmt')(String(v.date))):''}</div>`;
    const cb=r.querySelector('input');
    cb.onclick=e=>{e.stopPropagation(); cb.checked?set(a,{date:today(),note:''}):set(a,null);};
    r.onclick=()=>showOnMap(a);
    const nm=r.querySelector('.name'); nm.tabIndex=0; nm.setAttribute('role','button');
    nm.onkeydown=e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); showOnMap(a); } };
    return r;
}
function moreRows(n){
  const end=Math.min(listRows.length,listShown+n), frag=document.createDocumentFragment();
  for(let i=listShown;i<end;i++){
    if(i===mineFrom) frag.appendChild(el('h4','elhead',t('mineHead')));
    frag.appendChild(listRow(listRows[i]));
  }
  // the results from other countries come after the last row of the shown ones
  if(end===listRows.length&&elseBlock&&!elseBlock.isConnected) frag.appendChild(elseBlock);
  listShown=end;
  list.appendChild(frag);
}
// search text without accents and case: "ceske" finds "České", in names, codes and towns alike
const foldFields=a=>fold(a.name+'\n'+(a.custom?(a.short||''):a.code)+'\n'+(a.town||'')+'\n'+(a.icao||''));
// airfields from the data files never change, their folded text is kept; custom strips can be renamed
const searchText=a=>a.custom?foldFields(a):(a._sf||(a._sf=foldFields(a)));
// --- search in all countries: a small index (code, name, town, country), downloaded on the first search ---
const SEARCH_MIN=2, SEARCH_MAX=50;
let sIdx=null, sLoading=null, sFailed=false, elseBlock=null;
function loadSearch(){
  if(sIdx||sLoading) return;
  sLoading=fetch('data/countries/search.json').then(r=>{ if(!r.ok) throw new Error(r.status); return r.json(); }).then(j=>{
    const rows=[];
    // only whitelisted countries and plain text values make it into the index
    for(const c of Object.keys((j&&j.c)||{})) if(CCS.includes(c)&&Array.isArray(j.c[c])) for(const x of j.c[c]){
      if(!Array.isArray(x)||typeof x[0]!=='string') continue;
      const r={code:x[0],name:String(x[1]||''),town:String(x[2]||''),icao:String(x[3]||''),closed:x[4]===1,cc:c}; r.f=foldFields(r); rows.push(r);
    }
    sIdx=rows; sFailed=false;
  }).catch(()=>{ sFailed=true; }).finally(()=>{ sLoading=null; render(); });
}
// airfields of countries that are not shown, for the text s: up to SEARCH_MAX, an exact code first
function elsewhere(s,mode){
  if(s.length<SEARCH_MIN||mode!=='all') return null;
  if(!sIdx) return sFailed?{offline:true}:null;
  const hits=[]; let more=false;
  // an own airfield that is already in the list above is not repeated here
  for(const r of sIdx){ if(selCC.includes(r.cc)||!r.f.includes(s)||(alwaysMine&&ccData[r.cc]&&isMine(r))) continue; if(hits.length===SEARCH_MAX){ more=true; break; } hits.push(r); }
  const exact=r=>r.code.toLowerCase()===s?1:0;
  hits.sort((x,y)=>exact(y)-exact(x));
  return {hits,more};
}
// closed airfields of the shown countries that the list leaves out (no own data on them): a search still finds them,
// from the loaded country files, so offline too
function closedHits(s,mode){
  if(s.length<SEARCH_MIN||mode!=='all') return [];
  return selCC.filter(c=>ccData[c]).flatMap(c=>ccData[c]).filter(a=>a.closed&&!hasOwnData(a)&&searchText(a).includes(s)).slice(0,SEARCH_MAX);
}
// a result row for the search block, from elements and text only
function searchRow(r){
  const row=el('div','row elrow'), body=el('div'), meta=el('div','meta');
  row.tabIndex=0; row.setAttribute('role','button');
  meta.append(el('span','cc',r.cc),el('span','code',r.code),' '+r.town);
  if(r.closed) meta.append(' ',el('span','closedtag',t('closedTag')));
  body.append(el('div','name',r.name),meta); row.append(el('span','elpin','⌖'),body);
  row.onclick=()=>openElsewhere(r.cc,r.code);
  row.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); openElsewhere(r.cc,r.code); } };
  return row;
}
// the block under the list: built from elements and text only, the search text never becomes markup
function elsewhereBlock(res,closed=[]){
  if(!closed.length&&(!res||(!res.offline&&!res.hits.length))) return null;
  const box=el('div','elsewhere');
  if(closed.length){ box.append(el('h4','elhead',t('closedHead'))); closed.forEach(a=>box.append(searchRow(a))); }
  if(res&&res.offline){ box.append(el('p','elnote',t('searchOffline'))); return box; }
  if(!res||!res.hits.length) return box;
  box.append(el('h4','elhead',t('otherCountries')));
  for(const r of res.hits) box.append(searchRow(r));
  if(res.more) box.append(el('p','elnote',t('searchMore')));
  return box;
}
// The count in the header: the whole sentence for title and screen readers, and "+N elsewhere" for landings that are
// really missing on the map: own airfields are switched off or their file failed to load (not while it is loading).
function landingsElsewhere(data){
  const shown=new Set(data.map(a=>a.code)), ex=ccIndex&&ccIndex.exceptions;
  return Object.keys(visited).filter(code=>{
    if(!visited[code]||custom[code]||shown.has(code)) return false;
    const c=countryOfCode(code,ex);
    return !(c&&selCC.includes(c)&&!ccData[c])&&!minePending(code);
  }).length;
}
function countLabels(data){
  const n=data.filter(a=>visited[a.code]).length, sum=document.getElementById('cntsum'), more=document.getElementById('cntelse');
  document.getElementById('tot').textContent=data.length; // a mark in another country changes both numbers
  sum.title=t('countTitle')(n,data.length); sum.setAttribute('aria-label',sum.title);
  const k=landingsElsewhere(data);
  more.hidden=!k;
  // on phones only "+N" shows (the word is hidden by CSS); the full sentence is in title and aria-label
  if(k){ const word=t('elsewhere')(k).slice(String(k).length+1); more.replaceChildren(el('span','cnum','+'+k),el('span','cword',word)); more.title=t('elsewhereTitle')(k); more.setAttribute('aria-label',more.title); }
}
function render(){
  const data=allData();
  document.getElementById('cnt').textContent=data.filter(a=>visited[a.code]).length;
  countLabels(data);
  scheduleMine();
  const s=fold(q.value.trim()), mode=f.value;
  applyMapFilter(data,mode);
  listRows=data.filter(a=>{
    if(s&&!searchText(a).includes(s)) return false;
    return matchesFilter(a,mode);
  });
  mineFrom=listRows.findIndex(a=>a.cc&&!selCC.includes(a.cc));
  elseBlock=elsewhereBlock(elsewhere(s,mode),closedHits(s,mode));
  // a redraw after a change keeps as many rows as were shown, so the list does not jump back
  const key=s+'|'+mode, keep=key===listKey?Math.max(LIST_CHUNK,listShown):LIST_CHUNK;
  listKey=key; listShown=0; list.innerHTML='';
  moreRows(keep);
}
document.getElementById('exp').onclick=()=>{
  const b=new Blob([JSON.stringify({visited,custom,photos,flags},null,1)],{type:'application/json'});
  const x=document.createElement('a');x.href=URL.createObjectURL(b);x.download='landings-cz.json';x.click();
};
document.getElementById('imp').onclick=()=>document.getElementById('file').click();
document.getElementById('file').onchange=async e=>{
  try{
    const data=JSON.parse(await e.target.files[0].text());
    if(account){ const a=await importToAccount(data); e.target.value=''; status(t('importedAccount')(a)); return; }
    const now=Date.now(), iv=(data.visited||data.custom)?(data.visited||{}):data, ic=data.custom||{};
    Object.entries(iv).forEach(([c,v])=>{ visited[c]={...v,ts:now}; delete tomb['v:'+c]; });
    Object.entries(data.photos||{}).forEach(([c,p])=>{ photos[c]={...p,ts:now}; delete tomb['p:'+c]; });
    Object.entries(data.flags||{}).forEach(([c,x])=>{ flags[c]={...x,ts:now}; delete tomb['f:'+c]; });
    normalizePics(); savePhotos(); saveFlags();
    Object.entries(ic).forEach(([c,a])=>{ if(custom[c]) Object.assign(custom[c],a,{ts:now}); else custom[c]={...a,ts:now}; delete tomb['c:'+c]; });
    saveCustom(); refreshTotal();
    if(map){ Object.values(custom).forEach(a=>{ if(!markers[a.code]) addMarker(a); }); allData().forEach(style),refreshClusters(); }
    render(); save(); status(t('imported'));
  }catch(err){ status(t('bad')); }
};
// "My account" panel under the account button in the header, for guests too: sign-in or account settings, sync,
// my data, backup to a file, feedback, admin, links and the data source. Closes with Esc and a tap outside.
const menu=document.getElementById('menu'), acctBtn=document.getElementById('acctbtn');
function setMenu(on,back){
  menu.classList.toggle('on',on); acctBtn.setAttribute('aria-expanded',String(on));
  if(on){
    const st=document.getElementById('acctsync'); st.hidden=!account;
    document.getElementById('acctsyncst').textContent=document.getElementById('syncst').textContent;
    const first=menu.querySelector('button:not([hidden]),a'); if(first) first.focus();
  } else if(back) acctBtn.focus();
}
acctBtn.onclick=e=>{ e.stopPropagation(); setMenu(!menu.classList.contains('on')); };
menu.addEventListener('click',e=>{ if(e.target.closest('button,a')) setMenu(false); });
document.addEventListener('click',e=>{ if(menu.classList.contains('on')&&!menu.contains(e.target)&&!acctBtn.contains(e.target)) setMenu(false); });
// Esc closes the panel before anything under it (a card, the country panel)
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&menu.classList.contains('on')){ e.preventDefault(); e.stopPropagation(); setMenu(false,true); } },true);
document.getElementById('acctsyncnow').onclick=()=>document.getElementById('syncbtn').click();
// Account items of the menu. The admin item only leads to the page, the database decides what it shows.
const APP_VERSION='landings-v64'; // matches the cache name in sw.js
function showAccountMenu(){
  document.getElementById('fb').hidden=!account;
  const adminBtn=document.getElementById('adminbtn'); adminBtn.hidden=true;
  const me=account&&account.id;
  if(me) window.backend.isAdmin().then(yes=>{ if((account&&account.id)===me) adminBtn.hidden=!yes; }).catch(()=>{});
}
document.getElementById('adminbtn').onclick=()=>{ location.href='admin.html'; };
const fbDlg=document.getElementById('fbdlg'), fbText=document.getElementById('fbtext'), fbMsg=document.getElementById('fbmsg'), fbSend=document.getElementById('fbsend');
document.getElementById('fb').onclick=()=>{ fbMsg.textContent=''; fbSend.disabled=false; fbDlg.showModal(); fbText.focus(); };
document.getElementById('fbclose').onclick=()=>fbDlg.close();
fbSend.onclick=async()=>{
  if(!fbText.value.trim()) return;
  fbSend.disabled=true;
  try{ await window.backend.sendFeedback(fbText.value,APP_VERSION); fbText.value=''; fbMsg.textContent=t('fbThanks'); setTimeout(()=>fbDlg.close(),2500); }
  catch(e){ console.warn('feedback',e); fbMsg.textContent=t(e&&e.code==='P0001'?'fbLimit':'commFail'); fbSend.disabled=false; }
};
applyLang();
measureHeader();
setMapOnly((()=>{ try{ return localStorage.getItem('maponly')==='1'; }catch(e){ return false; } })(),true);
applyCountries();
document.getElementById('syncbtn').title=t('syncTitle');
document.getElementById('syncbtn').onclick=syncNow;
syncNow();
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible'&&Date.now()-lastSyncOk>15000) syncNow(); });
window.addEventListener('online',()=>{ syncNow(); retryMine(); });
// updateViaCache 'none': the browser checks sw.js itself on every load, not after its HTTP cache expires.
if('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{});
// The running version, so a test can tell an old copy from a new one.
document.getElementById('appver').textContent=APP_VERSION;
