import { AIRPORTS, BLR, CATS, STATIONS, STORIES, km, nearest, useWiki, type Place } from './lib'

export function Photo({p,className}:{p:Place;className:string}){
  const w=useWiki(p.wiki)
  return <div className={'relative overflow-hidden bg-gradient-to-br from-leaf to-forest '+className}>
    {w.img?<img src={w.img.replace(/\/\d+px-/,'/960px-')} onError={e=>{if(e.currentTarget.src!==w.img)e.currentTarget.src=w.img!}} alt={p.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover"/>
      :<span className="absolute inset-0 grid place-items-center text-4xl opacity-60">{CATS[p.categories[0]][1]}</span>}
    {w.img&&w.page&&<a href={w.page} target="_blank" rel="noreferrer" className="absolute bottom-1 right-1 rounded bg-black/60 px-1.5 text-[10px] text-white">Photo: via Wikipedia, see credit</a>}
  </div> }

const Row=({k,v}:{k:string;v?:string|number|null})=><div className="flex gap-3 border-b border-[#e6dcc4] py-1.5 text-sm"><dt className="w-32 shrink-0 text-earth">{k}</dt><dd className={v?'':'italic text-gray-500'}>{v||'Needs verification'}</dd></div>
const H=({c}:{c:string})=><h3 className="mt-5 mb-1 text-xl font-bold text-forest">{c}</h3>

export default function Profile({p,all,saved,toggle,onSelect,onClose}:{p:Place;all:Place[];saved:boolean;toggle:()=>void;onSelect:(id:string)=>void;onClose:()=>void}){
  const w=useWiki(p.wiki), air=nearest(p,AIRPORTS), rail=nearest(p,STATIONS), stories=STORIES.filter(s=>s[3].includes(p.id))
  const near=all.filter(x=>x.id!==p.id).map(x=>[x,km(p,x)] as const).sort((a,b)=>a[1]-b[1]).slice(0,5)
  const t=p.trek
  return <article className="h-full overflow-y-auto bg-ivory">
    <Photo p={p} className="h-52"/>
    <div className="p-4">
      <div className="flex justify-between gap-2"><h2 className="text-3xl font-bold text-forest">{p.name}</h2><button onClick={onClose} aria-label="Close" className="chip h-fit">✕</button></div>
      <p className="text-xs text-earth">{p.categories.map(c=>CATS[c][0]).join(' · ')} · {p.district} district</p>
      <p className="mt-2 text-sm">{p.intro}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button className="btn" onClick={toggle}>{saved?'♥ Saved':'♡ Save to trip'}</button>
        <a className="btn btn-o" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(p.name+', Karnataka')}`}>Directions</a>
        {stories.map(s=><a key={s[0]} className="btn btn-o" href={'#/stories/'+s[0]}>Story: {s[1]}</a>)}
      </div>
      {t&&<><H c="Trek facts"/><dl><Row k="Distance" v={t.distance}/><Row k="Elevation" v={t.elevation}/><Row k="Elevation gain" v={t.gain}/><Row k="Difficulty" v={t.difficulty}/><Row k="Duration" v={t.time}/><Row k="Starting point" v={t.start}/><Row k="Permission" v={t.permit}/><Row k="Entry fee" v={t.fee}/><Row k="Restrictions" v={t.restrictions}/><Row k="Trail route" v={null}/></dl>
        <div className="mt-3 rounded-xl border border-gold bg-white p-3 text-sm"><b>Visitor capacity</b>
          <div className="text-2xl font-display text-forest">{t.capacity?t.capacity+' per day':'Not published here'}</div>
          <p>{t.capacityNote||'Caps differ between treks. Check with the booking authority.'}</p>
          <p className="mt-1 text-xs text-earth">Live availability is not connected.</p>
          <a className="underline" href="https://aranyavihaara.karnataka.gov.in" target="_blank" rel="noreferrer">Check and book on Aranya Vihaara</a></div>
        <p className="mt-2 text-sm"><b>Safety:</b> go with an authorised guide, start early, carry water and rain protection, stay on the marked trail and turn back if staff advise it. Emergency: 112.</p></>}
      <H c="History and culture"/>
      <p className="text-sm">{p.history||'A sourced history has not been compiled for this entry yet.'}</p>
      {p.timeline&&<ul className="mt-2 border-l-2 border-gold pl-3 text-sm">{p.timeline.map(([y,e])=><li key={y}><b>{y}</b> {e}</li>)}</ul>}
      {p.architecture&&<p className="mt-2 text-sm"><b>Architecture:</b> {p.architecture}</p>}
      {p.unesco&&<p className="mt-2 text-sm"><b>UNESCO:</b> {p.unesco}</p>}
      {p.legend&&<p className="mt-2 rounded-lg bg-[#efe6cf] p-2 text-sm italic"><b>Legend, not documented history:</b> {p.legend}</p>}
      <H c="Plan your visit"/>
      <dl><Row k="Best season" v={p.season}/><Row k="Duration" v={p.duration}/><Row k="Opening hours" v={null}/>{!t&&<Row k="Entry fee (INR)" v={null}/>}<Row k="Accessibility" v={null}/><Row k="Accommodation" v={null}/>
        <Row k="From Bengaluru" v={`${km(BLR,p)} km in a straight line`}/><Row k="Nearest airport" v={`${air.name}, ${air.d} km straight line`}/><Row k="Major station" v={`${rail.name}, ${rail.d} km straight line`}/>
        <Row k="Coordinates" v={`${p.lat.toFixed(3)}, ${p.lon.toFixed(3)} (approximate)`}/>{w.lat&&<Row k="Wikipedia point" v={`${w.lat.toFixed(4)}, ${w.lon!.toFixed(4)}`}/>}</dl>
      <H c="Nearby"/>
      {near.map(([x,d])=><button key={x.id} onClick={()=>onSelect(x.id)} className="chip mr-1 mb-1">{x.name} · {d} km</button>)}
      <H c="Sources and status"/>
      <p className="text-xs">Status: <b>{p.verification==='partial'?'Partly sourced, needs official confirmation':'Unverified draft'}</b>{p.lastChecked?` · Checked ${p.lastChecked}`:''}</p>
      <ul className="text-xs underline">{[...new Set([p.source,...(t?.src||[]),w.page,'https://karnatakatourism.org'].filter(Boolean) as string[])].map(u=><li key={u}><a href={u} target="_blank" rel="noreferrer">{u.replace('https://','').slice(0,60)}</a></li>)}</ul>
      <a className="text-xs underline" target="_blank" rel="noreferrer" href={'https://www.youtube.com/results?search_query='+encodeURIComponent(p.name+' Karnataka Tourism')}>Search videos</a>
    </div>
  </article> }
