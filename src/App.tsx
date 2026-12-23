import { useEffect, useMemo, useState, type ReactNode } from 'react'
import MapView from './MapView'
import Profile, { Photo } from './Profile'
import { BLR, CATS, STORIES, km, useStored, type Place } from './lib'

const NAV=[['','Home'],['map','Explore map'],['treks','Treks'],['stories','Stories'],['districts','Districts'],['eco','EcoGuard'],['plan','My trip']]
const go=(h:string)=>{location.hash='#/'+h}

function useRoute(){const read=()=>location.hash.replace(/^#\//,'').split('/')
  const [r,set]=useState(read);useEffect(()=>{const f=()=>{set(read());window.scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);return r}

const Card=({p}:{p:Place})=><a href={'#/map/'+p.id} className="group block overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition">
  <Photo p={p} className="h-44"/><div className="p-3"><h3 className="text-xl font-bold text-forest">{p.name}</h3><p className="text-xs text-earth">{p.district}</p><p className="mt-1 text-sm line-clamp-2">{p.intro}</p></div></a>
const Grid=({l}:{l:Place[]})=><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{l.map(p=><Card key={p.id} p={p}/>)}</div>
const Section=({title,sub,children}:{title:string;sub?:string;children:ReactNode})=><section className="mx-auto max-w-6xl px-4 py-12"><h2 className="text-4xl font-bold text-forest">{title}</h2>{sub&&<p className="mt-1 mb-6 text-earth">{sub}</p>}{children}</section>

export default function App(){
  const [page,arg]=useRoute()
  const [all,setAll]=useState<Place[]>([]),[fail,setFail]=useState(false),[fav,toggle]=useStored('dk-fav')
  useEffect(()=>{fetch('data/destinations.json').then(r=>r.json()).then(setAll).catch(()=>setFail(true))},[])
  const by=(ids:string[])=>ids.map(i=>all.find(p=>p.id===i)).filter(Boolean) as Place[]
  if(fail) return <p className="p-8">Destination data did not load. Run the app with npm run dev; opening index.html directly will not work.</p>
  if(!all.length) return <p className="p-8">Loading Karnataka…</p>
  return <>
    <header className="sticky top-0 z-30 bg-forest text-ivory">
      <nav className="flex h-14 items-center gap-4 overflow-x-auto px-4 text-sm whitespace-nowrap">
        <a href="#/" className="font-display text-xl font-bold text-gold">Discover Karnataka</a>
        {NAV.map(([h,n])=><a key={h} href={'#/'+h} className={(page||'')===h?'border-b-2 border-gold':'opacity-80'}>{n}{h==='plan'&&fav.length?` (${fav.length})`:''}</a>)}
        <span className="ml-auto rounded-full border border-gold px-2 text-[11px]">Concept prototype · not an official government site</span>
      </nav>
    </header>
    {page==='map'?<Explore all={all} id={arg} fav={fav} toggle={toggle}/>
    :page==='treks'?<Treks all={all}/>
    :page==='stories'?<Stories all={all} id={arg} by={by}/>
    :page==='districts'?<Districts all={all} name={arg&&decodeURIComponent(arg)}/>
    :page==='eco'?<Eco all={all}/>
    :page==='plan'?<Plan all={by(fav)} toggle={toggle}/>
    :<Home all={all} by={by}/>}
    {page!=='map'&&<footer className="bg-forest px-4 py-10 text-sm text-ivory"><div className="mx-auto max-w-6xl">
      <p className="mb-2">Official resources</p>
      <div className="flex flex-wrap gap-4 underline">{[['Karnataka Tourism','https://karnatakatourism.org'],['Forest trek booking','https://aranyavihaara.karnataka.gov.in'],['UNESCO World Heritage','https://whc.unesco.org'],['ASI','https://asi.nic.in'],['Incredible India','https://www.incredibleindia.gov.in']].map(([n,u])=><a key={u} href={u} target="_blank" rel="noreferrer">{n}</a>)}</div>
      <p className="mt-3">Emergency: 112 · India Tourist Helpline: 1800-11-1363 or 1363</p>
      <p className="mt-3 text-xs opacity-70">District and state boundaries from Karnataka GIS (KGIS) layers, simplified for web display; not for legal use. Destination content is a draft that needs review before public use.</p></div></footer>}
  </> }

function Home({all,by}:{all:Place[];by:(i:string[])=>Place[]}){
  return <>
    <section className="relative h-[85vh] min-h-[480px]">
      <MapView places={all} controls={false} interactive={false}/>
      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-forest via-forest/40 to-transparent">
        <div className="mx-auto w-full max-w-6xl px-4 pb-14 text-ivory"><h1 className="text-6xl md:text-8xl font-bold">Discover Karnataka.</h1>
          <p className="mt-3 max-w-xl text-lg">Explore the landscapes, heritage, culture and extraordinary experiences of Karnataka.</p>
          <div className="mt-5 flex gap-3"><a className="btn !bg-gold" href="#/map">Explore the map</a><a className="btn !bg-ivory !text-forest" href="#/stories/western-ghats">Begin a story</a></div></div></div>
    </section>
    <Section title="A Journey Through Nature, Heritage and Culture" sub="Discover Karnataka"><p className="max-w-3xl">In one state you can walk grassland ridges in the Western Ghats, stand inside the ruins of an imperial capital, see Hoysala stone carving up close and finish the week on the Arabian Sea. New to India? Autumn and winter are the easiest months, rupees are the currency, and English is widely understood in cities and at major sites. Dress modestly at places of worship and remove footwear where asked.</p></Section>
    <Section title="Featured collections"><div className="grid gap-4 md:grid-cols-3">{[['Heritage','ancient','hampi'],['Nature escapes','western-ghats','agumbe'],['Trekking','treks','kudremukh'],['Weekends from Bengaluru','mysuru','mysuru-palace'],['Hidden gems','hidden','itagi'],['Wildlife','wildlife','bandipur']].map(([n,s,i])=>by([i]).map(p=><a key={n} href={'#/stories/'+s} className="relative block rounded-2xl overflow-hidden"><Photo p={p} className="h-48"/><span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 p-4 font-display text-2xl text-white">{n}</span></a>))}</div></Section>
    <Section title="Trekking" sub="Permits and daily caps apply on many trails"><Grid l={by(['kudremukh','mullayanagiri','kumara-parvatha','tadiandamol'])}/></Section>
    <Section title="Historical heritage"><Grid l={by(['hampi','pattadakal','belur','gol-gumbaz'])}/></Section>
    <Section title="Wildlife and eco-tourism"><Grid l={by(['bandipur','nagarahole','dandeli','ranganathittu'])}/></Section>
    <Section title="Explore by district" sub="All 31 districts"><div className="flex flex-wrap gap-2">{[...new Set(all.map(p=>p.district))].sort().map(d=><a key={d} className="chip" href={'#/districts/'+encodeURIComponent(d)}>{d}</a>)}</div></Section>
    <Section title="Protect what you discover" sub="EcoGuard: a proposed conservation and trekker-safety companion"><a className="btn" href="#/eco">See how it connects</a></Section>
  </> }

function Explore({all,id,fav,toggle}:{all:Place[];id?:string;fav:string[];toggle:(i:string)=>void}){
  const [q,setQ]=useState(''),[off,setOff]=useState<string[]>([]),[dist,setDist]=useState(''),[month,setMonth]=useState(0),[eco,setEco]=useState(false),[list,setList]=useState(false)
  const shown=useMemo(()=>all.filter(p=>p.categories.some(c=>!off.includes(c))&&(!dist||p.district===dist)&&(!month||p.bestMonths?.includes(month))
    &&(p.name+p.district+p.categories.map(c=>CATS[c][0]).join(' ')).toLowerCase().includes(q.toLowerCase())),[all,off,dist,month,q])
  const sel=all.find(p=>p.id===id), districts=[...new Set(all.map(p=>p.district))].sort()
  return <div className="relative flex h-[calc(100dvh-3.5rem)]">
    <button onClick={()=>setList(!list)} className="btn absolute bottom-20 left-2 z-20 md:!hidden">{list?'Show map':'Search'}</button>
    <aside className={(list?'absolute inset-0 z-10':'hidden')+' md:static md:block md:w-80 shrink-0 overflow-y-auto bg-ivory p-3'}>
      <input className="w-full" placeholder="Search places, districts, waterfalls…" value={q} onChange={e=>setQ(e.target.value)}/>
      <div className="mt-2 flex gap-2"><select className="w-1/2" value={dist} onChange={e=>setDist(e.target.value)} aria-label="District"><option value="">All districts</option>{districts.map(d=><option key={d}>{d}</option>)}</select>
        <select className="w-1/2" value={month} onChange={e=>setMonth(+e.target.value)} aria-label="Month"><option value={0}>Any month</option>{'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ').map((m,i)=><option key={m} value={i+1}>{m}</option>)}</select></div>
      <div className="mt-2 flex flex-wrap gap-1">{Object.entries(CATS).map(([k,[n,i]])=><button key={k} aria-pressed={!off.includes(k)} onClick={()=>setOff(o=>o.includes(k)?o.filter(x=>x!==k):[...o,k])} className={'chip '+(off.includes(k)?'opacity-40':'on')}>{i} {n}</button>)}</div>
      <div className="mt-2 flex gap-2"><button className="chip" onClick={()=>setOff(off.length?[]:Object.keys(CATS))}>{off.length?'Show all':'Clear all'}</button>
        <button className={'chip '+(eco?'on':'')} aria-pressed={eco} onClick={()=>setEco(!eco)}>🛡️ Conservation layer</button></div>
      {eco&&<p className="mt-2 rounded-lg bg-[#e3f0e4] p-2 text-xs">Dashed circles mark protected areas and a World Heritage landscape. They are indicative highlights, not legal boundaries, and show no wildlife locations.</p>}
      <p className="mt-3 text-xs text-earth">{shown.length} destinations</p>
      {shown.map(p=><button key={p.id} onClick={()=>{go('map/'+p.id);setList(false)}} className={'mt-1 block w-full rounded-lg p-2 text-left cursor-pointer '+(p.id===id?'bg-forest text-ivory':'bg-white')}><b className="text-sm">{CATS[p.categories[0]][1]} {p.name}</b><span className="block text-xs opacity-70">{p.district}</span></button>)}
    </aside>
    <div className="min-w-0 flex-1"><MapView places={shown} selected={sel} district={dist} eco={eco} onSelect={i=>go('map/'+i)}/></div>
    {sel&&<div className="absolute inset-x-0 bottom-0 z-20 h-[60%] shadow-2xl md:static md:h-full md:w-96 shrink-0"><Profile key={sel.id} p={sel} all={all} saved={fav.includes(sel.id)} toggle={()=>toggle(sel.id)} onSelect={i=>go('map/'+i)} onClose={()=>go('map')}/></div>}
  </div> }

function Compare({all}:{all:Place[]}){
  const [a,setA]=useState(all[0]?.id),[b,setB]=useState(all[1]?.id)
  const pick=(v:string,f:(s:string)=>void)=><select value={v} onChange={e=>f(e.target.value)} className="w-full">{all.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select>
  const x=all.find(p=>p.id===a), y=all.find(p=>p.id===b); if(!x||!y) return null
  const rows:[string,(p:Place)=>string|number|null|undefined][]=[['District',p=>p.district],['Distance',p=>p.trek?.distance],['Elevation',p=>p.trek?.elevation],['Difficulty',p=>p.trek?.difficulty],['Duration',p=>p.trek?.time||p.duration],['Best season',p=>p.season],['Daily cap',p=>p.trek?.capacity],['From Bengaluru (straight line)',p=>km(BLR,p)+' km']]
  return <div className="overflow-x-auto"><table className="w-full bg-white text-sm"><tbody><tr><td className="p-2">Compare</td><td className="p-2">{pick(a,setA)}</td><td className="p-2">{pick(b,setB)}</td></tr>
    {rows.map(([n,f])=><tr key={n} className="border-t border-[#e6dcc4]"><th className="p-2 text-left font-medium text-earth">{n}</th><td className="p-2">{f(x)||'Needs verification'}</td><td className="p-2">{f(y)||'Needs verification'}</td></tr>)}</tbody></table></div> }

function Treks({all}:{all:Place[]}){
  const [d,setD]=useState(''),treks=all.filter(p=>p.trek), shown=treks.filter(p=>!d||(d==='unknown'?!p.trek!.difficulty:p.trek!.difficulty?.startsWith(d)))
  return <><Section title="Karnataka Trekking Explorer" sub="Difficulty is shown only where a source grades it">
    <select value={d} onChange={e=>setD(e.target.value)} className="mb-4" aria-label="Difficulty"><option value="">All difficulty</option><option value="Adventurous">Adventurous (portal grade)</option><option value="unknown">Not yet graded</option></select>
    <Grid l={shown}/></Section><Section title="Compare two treks"><Compare all={treks}/></Section></> }

function Stories({all,id,by}:{all:Place[];id?:string;by:(i:string[])=>Place[]}){
  const s=STORIES.find(x=>x[0]===id), [active,setActive]=useState(0)
  useEffect(()=>{setActive(0);const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setActive(+(e.target as HTMLElement).dataset.i!)),{rootMargin:'-45% 0px -45% 0px'})
    document.querySelectorAll('[data-i]').forEach(n=>o.observe(n));return()=>o.disconnect()},[id])
  if(!s) return <Section title="Stories" sub="Travel Karnataka one chapter at a time"><div className="grid gap-4 md:grid-cols-2">{STORIES.map(([k,n,t,ids])=>by(ids.slice(0,1)).map(p=><a key={k} href={'#/stories/'+k} className="overflow-hidden rounded-2xl bg-white"><Photo p={p} className="h-52"/><div className="p-4"><h3 className="text-2xl font-bold text-forest">{n}</h3><p className="text-sm">{t}</p></div></a>))}</div></Section>
  const stops=by(s[3]), cur=stops[Math.min(active,stops.length-1)]
  return <div className="md:flex">
    <div className="sticky top-14 z-10 h-[40vh] md:order-2 md:h-[calc(100dvh-3.5rem)] md:w-3/5"><MapView places={stops} selected={cur} route={stops} controls={false}/></div>
    <div className="md:w-2/5 px-4 pb-[30vh]"><h1 className="pt-10 text-5xl font-bold text-forest">{s[1]}</h1><p className="mt-2 text-lg text-earth">{s[2]}</p><p className="mt-1 text-xs">The dashed line shows story order, not a road route.</p>
      {stops.map((p,i)=><div key={p.id} data-i={i} className="min-h-[70vh] pt-16"><p className="text-xs text-gold">Chapter {i+1} of {stops.length}{i?` · ${km(stops[i-1],p)} km from the last stop, straight line`:''}</p>
        <Photo p={p} className="my-3 h-64 rounded-2xl"/><h2 className="text-3xl font-bold text-forest">{p.name}</h2><p className="mt-2">{p.intro}</p>{p.history&&<p className="mt-2 text-sm">{p.history}</p>}{p.unesco&&<p className="mt-2 text-sm"><b>UNESCO:</b> {p.unesco}</p>}
        <a className="btn mt-3" href={'#/map/'+p.id}>Open full profile</a></div>)}</div></div> }

function Districts({all,name}:{all:Place[];name?:string}){
  const names=[...new Set(all.map(p=>p.district))].sort(), l=all.filter(p=>p.district===name)
  const groups:[string,string[]][]=[['Trekking',['trek']],['Historical',['monument','fort','unesco']],['Natural',['waterfall','hill','forest','wildlife','beach','lake','eco']],['Cultural and religious',['temple','cultural']],['Adventure',['adventure']]]
  const centre=l[0], nearby=centre?all.filter(p=>p.district!==name).sort((a,b)=>km(centre,a)-km(centre,b)).slice(0,4):[]
  return <><div className="h-[55vh]"><MapView places={name?l:all} district={name} onSelect={i=>go('map/'+i)}/></div>
    <Section title={name||'Choose a district'} sub={name?`${l.length} destinations listed so far. This is a starting sample, not the full inventory.`:'31 districts'}>
      <div className="flex flex-wrap gap-2 mb-6">{names.map(d=><a key={d} className={'chip '+(d===name?'on':'')} href={'#/districts/'+encodeURIComponent(d)}>{d}</a>)}</div>
      {name&&<>{groups.map(([g,c])=>{const x=l.filter(p=>p.categories.some(k=>c.includes(k)));return x.length?<div key={g} className="mb-6"><h3 className="mb-2 text-2xl font-bold">{g}</h3><Grid l={x}/></div>:null})}<h3 className="mb-2 text-2xl font-bold">Nearby, in other districts</h3><Grid l={nearby}/></>}
    </Section></> }

function Eco({all}:{all:Place[]}){
  const steps=['Online ticket linked to a visitor ID','Ticket check and safety briefing at base camp','Wearable linked to the visitor ID','Trail tracking with off-trail warnings and SOS','Base camp dashboard and rescue response','Device return and check-out']
  return <><Section title="EcoGuard and responsible tourism" sub="Discovery brings visitors; conservation decides how many, where and how.">
    <div className="rounded-xl border-2 border-dashed border-gold bg-white p-4"><b>Proposed integration. None of the EcoGuard functions below is connected to this prototype.</b>
      <ol className="mt-3 grid gap-2 md:grid-cols-3">{steps.map((s,i)=><li key={s} className="rounded-lg bg-ivory p-3 text-sm"><b className="text-gold">{i+1}.</b> {s}</li>)}</ol>
      <p className="mt-3 text-sm">Integration points: capacity and booking status from the official authority into each trek profile; approved trail geometry into the map; aggregated, anonymous crowd levels into trip planning. Low-network options under consideration are LoRa gateways or Bluetooth nodes.</p></div>
    <div className="mt-6 grid gap-4 md:grid-cols-3">{[['Trek responsibly','Book through the official portal, stay on marked trails and follow the guide and forest staff.'],['Plastic-free','Carry a refillable bottle and bring every wrapper back down.'],['Wildlife','Keep your distance, never feed animals, and do not post the locations of sensitive sightings.']].map(([h,t])=><div key={h} className="rounded-xl bg-white p-4"><h3 className="text-2xl font-bold text-forest">{h}</h3><p className="text-sm">{t}</p></div>)}</div></Section>
    <div className="h-[60vh]"><MapView places={all.filter(p=>p.protected||p.unesco?.includes('Western Ghats'))} eco onSelect={i=>go('map/'+i)}/></div></> }

function Plan({all,toggle}:{all:Place[];toggle:(i:string)=>void}){
  const [per,setPer]=useState(2)
  const route=useMemo(()=>{const left=[...all],out:Place[]=[];let at=BLR;while(left.length){left.sort((a,b)=>km(at,a)-km(at,b));const n=left.shift()!;out.push(n);at=n}return out},[all.map(p=>p.id).join()])
  if(!route.length) return <Section title="My trip" sub="Save destinations from their profiles to build an itinerary."><a className="btn" href="#/map">Explore the map</a></Section>
  return <><div className="h-[50vh]"><MapView places={route} route={route} onSelect={i=>go('map/'+i)}/></div>
    <Section title="Suggested order" sub="Nearest-first from Bengaluru, by straight-line distance. Road time is not calculated, so check each day before you travel.">
      <label className="text-sm">Stops per day <select value={per} onChange={e=>setPer(+e.target.value)}>{[1,2,3].map(n=><option key={n}>{n}</option>)}</select></label>
      {route.map((p,i)=><div key={p.id}>{i%per===0&&<h3 className="mt-4 text-2xl font-bold">Day {i/per+1}</h3>}<div className="mt-1 flex justify-between rounded-lg bg-white p-2 text-sm"><a href={'#/map/'+p.id}>{p.name} · {p.district}</a><button onClick={()=>toggle(p.id)} className="underline cursor-pointer">Remove</button></div></div>)}
      <a className="btn mt-4" target="_blank" rel="noreferrer" href={'https://www.google.com/maps/dir/Bengaluru/'+route.slice(0,9).map(p=>encodeURIComponent(p.name+', Karnataka')).join('/')}>Open road route in Google Maps{route.length>9?' (first 9 stops)':''}</a>
    </Section><Section title="Compare destinations"><Compare all={route.length>1?route:[...route,...route]}/></Section></> }
