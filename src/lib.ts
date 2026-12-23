import { useEffect, useState } from 'react'

export type Trek = { distance?: string|null; elevation?: string|null; gain?: string; difficulty?: string; time?: string; start?: string; permit?: string; capacity?: number; capacityNote?: string; restrictions?: string|null; fee?: string; src: string[] }
export type Place = { id: string; name: string; district: string; lat: number; lon: number; categories: string[]; wiki: string; intro: string;
  season?: string; duration?: string; bestMonths?: number[]; history?: string; timeline?: [string,string][]; legend?: string; architecture?: string;
  unesco?: string; source?: string; protected?: boolean; trek?: Trek; verification: 'partial'|'unverified'; lastChecked: string|null }

export const CATS: Record<string,[string,string,string]> = {
  trek:['Trekking','🥾','#a0522d'], waterfall:['Waterfalls','💧','#2479a8'], hill:['Hill stations','⛰️','#6b7f3a'], wildlife:['Wildlife','🐘','#7a5c2e'],
  forest:['Forests','🌳','#2f6b4f'], beach:['Beaches','🏖️','#c9922e'], monument:['Monuments','🏛️','#8a4b38'], unesco:['UNESCO','✨','#b8944f'],
  temple:['Temples','🛕','#b45309'], fort:['Forts & palaces','🏰','#6b4a32'], lake:['Lakes','🌊','#0e7490'], adventure:['Adventure','🧗','#be3d3d'],
  cultural:['Culture','🎭','#7c3f8c'], eco:['Eco-tourism','🌿','#15803d'] }

export const STORIES: [string,string,string,string[]][] = [
  ['western-ghats','Discover the Western Ghats','A mountain chain older than the Himalaya, and one of the world’s recognised biodiversity hotspots.',['kudremukh','mullayanagiri','agumbe','jog-falls','kumara-parvatha','tadiandamol']],
  ['ancient','Ancient Heritage','From Chalukya rock-cut caves to Hoysala stone carving.',['badami','aihole','pattadakal','lakkundi','halebidu','shravanabelagola']],
  ['waterfalls','Waterfalls of Karnataka','Best seen during and just after the monsoon.',['jog-falls','abbey-falls','hebbe-falls','gokak-falls']],
  ['treks','Great Treks','Grassland ridges, granite monoliths and the highest summit.',['kudremukh','mullayanagiri','tadiandamol','kumara-parvatha','skandagiri','madhugiri']],
  ['wildlife','Wildlife and Biodiversity','Visit only through authorised safaris and marked areas.',['bandipur','nagarahole','br-hills','bhadra','dandeli','ranganathittu']],
  ['coast','Coastal Karnataka','Temple towns, fishing harbours and quiet beaches.',['om-beach','murdeshwar','malpe','udupi-krishna','panambur']],
  ['mysuru','Royal Mysuru','Palace, temple and the landscapes around the old kingdom.',['mysuru-palace','somanathapura','melukote','ranganathittu']],
  ['hampi','Wonders of Hampi','An imperial capital among boulders, and the villages beside it.',['hampi','anegundi','tb-dam']],
  ['temples','Temple Architecture','Early Chalukya, later Chalukya and Hoysala traditions.',['aihole','pattadakal','itagi','belur','halebidu','somanathapura']],
  ['hidden','Hidden Karnataka','Less-visited places across the north and the interior.',['yadgir-fort','raichur-fort','magadi','itagi','sulekere','antara-gange']] ]

export function km(a:{lat:number;lon:number}, b:{lat:number;lon:number}) {
  const r=Math.PI/180, x=Math.sin((b.lat-a.lat)*r/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin((b.lon-a.lon)*r/2)**2
  return Math.round(12742*Math.asin(Math.sqrt(x))) }
export const BLR={lat:12.9716,lon:77.5946}
const pts=(s:string)=>s.split(';').map(x=>{const[n,a,o]=x.split(',');return{name:n,lat:+a,lon:+o}})
export const AIRPORTS=pts('Bengaluru (BLR),13.20,77.71;Mangaluru (IXE),12.96,74.89;Mysuru (MYQ),12.23,76.66;Hubballi (HBX),15.36,75.08;Belagavi (IXG),15.86,74.62;Kalaburagi (GBI),17.31,76.96;Shivamogga (RQY),13.85,75.61;Ballari–Vidyanagar (VDY),15.17,76.63;Bidar (IXX),17.91,77.49;Goa Dabolim (GOI),15.38,73.83')
export const STATIONS=pts('KSR Bengaluru,12.978,77.569;Mysuru Jn,12.316,76.645;Hassan,13.01,76.10;Kadur,13.55,76.01;Shivamogga Town,13.93,75.57;Mangaluru Central,12.864,74.843;Udupi,13.34,74.77;Kumta,14.42,74.43;Murdeshwar,14.09,74.49;Hubballi Jn,15.35,75.15;Belagavi,15.85,74.50;Hosapete Jn,15.27,76.39;Ballari Jn,15.15,76.93;Badami,15.92,75.71;Vijayapura,16.83,75.72;Kalaburagi,17.32,76.83;Bidar,17.91,77.53;Raichur,16.20,77.35;Yadgir,16.76,77.14;Davanagere,14.46,75.92;Tumakuru,13.34,77.10;Kolar,13.13,78.13;Chamarajanagara,11.92,76.94')
export const nearest=(p:Place,l:typeof AIRPORTS)=>l.map(x=>({name:x.name,d:km(p,x)})).sort((a,b)=>a.d-b.d)[0]

export function useStored(key:string):[string[],(id:string)=>void]{
  const [v,set]=useState<string[]>(()=>{try{return JSON.parse(localStorage.getItem(key)||'[]')}catch{return[]}})
  useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(v))}catch{}},[v])
  return [v,(id)=>set(s=>s.includes(id)?s.filter(x=>x!==id):[...s,id])] }

/** Photo, article link and coordinates for the named Wikipedia article, fetched live. */
export type Wiki={img?:string;page?:string;lat?:number;lon?:number}
const cache=new Map<string,Promise<Wiki>>()
export function useWiki(title?:string){
  const [w,set]=useState<Wiki>({})
  useEffect(()=>{ set({}); if(!title)return; let live=true
    if(!cache.has(title)) cache.set(title,fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(title)).then(r=>r.ok?r.json():Promise.reject())
      .then(j=>({img:j.thumbnail?.source,page:j.content_urls?.desktop?.page,lat:j.coordinates?.lat,lon:j.coordinates?.lon})).catch(()=>({})))
    cache.get(title)!.then(x=>live&&set(x)); return()=>{live=false} },[title])
  return w }
