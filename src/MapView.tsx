import { useEffect, useRef, useState } from 'react'
import * as maplibregl from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import Supercluster from 'supercluster'
import { CATS, type Place } from './lib'

maplibregl.setWorkerUrl(workerUrl)
const KEY=import.meta.env.VITE_ARCGIS_API_KEY as string|undefined
const esri=(s:string)=>KEY?`https://ibasemaps-api.arcgis.com/arcgis/rest/services/${s}/MapServer/tile/{z}/{y}/{x}?token=${KEY}`
  :`https://server.arcgisonline.com/ArcGIS/rest/services/${s}/MapServer/tile/{z}/{y}/{x}`
const BASES={satellite:[esri('World_Imagery'),'Imagery © Esri, Maxar, Earthstar Geographics'],
  streets:['https://tile.openstreetmap.org/{z}/{x}/{y}.png','© OpenStreetMap contributors'],
  terrain:[esri('World_Topo_Map'),'© Esri and contributors'],
  opentopo:['https://a.tile.opentopomap.org/{z}/{x}/{y}.png','Map data © OpenStreetMap contributors, SRTM | Style © <a href="https://opentopomap.org">OpenTopoMap</a> (CC-BY-SA)']} as const
const BOUNDS:[[number,number],[number,number]]=[[73.9,11.5],[78.7,18.5]]

type Props={places:Place[];selected?:Place;onSelect?:(id:string)=>void;district?:string;route?:Place[];eco?:boolean;controls?:boolean;interactive?:boolean}
export default function MapView({places,selected,onSelect,district,route,eco,controls=true,interactive=true}:Props){
  const el=useRef<HTMLDivElement>(null), map=useRef<maplibregl.Map|null>(null), markers=useRef<maplibregl.Marker[]>([])
  const [ready,setReady]=useState(false),[base,setBase]=useState<keyof typeof BASES>('satellite'),[three,set3]=useState(false),[err,setErr]=useState(''),[tick,setTick]=useState(0),[geo,setGeo]=useState<any>(null)

  useEffect(()=>{
    let m:maplibregl.Map
    try{ m=new maplibregl.Map({container:el.current!,interactive,bounds:BOUNDS,fitBoundsOptions:{padding:20},maxPitch:75,attributionControl:{compact:true},
      style:{version:8,sources:{
        ...Object.fromEntries(Object.entries(BASES).map(([k,[u,a]])=>[k,{type:'raster',tiles:[u],tileSize:256,attribution:a,maxzoom:k==='opentopo'?17:18}])),
        dem:{type:'raster-dem',tiles:['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],encoding:'terrarium',tileSize:256,maxzoom:13,attribution:'Terrain: Mapzen / AWS Terrain Tiles'}},
        layers:[{id:'bg',type:'background',paint:{'background-color':'#24463a'}},
          ...Object.keys(BASES).map(k=>({id:k,type:'raster' as const,source:k,layout:{visibility:(k==='satellite'?'visible':'none') as 'visible'|'none'}}))]}}) }
    catch{ setErr('This browser could not start the 3D map (WebGL is unavailable). Destination lists and profiles still work.'); return }
    map.current=m
    if(controls) m.addControl(new maplibregl.NavigationControl({visualizePitch:true}),'top-right'), m.addControl(new maplibregl.FullscreenControl(),'top-right')
    m.on('error',(e:any)=>{ if(e.sourceId) setErr('Some map tiles did not load. Check the connection; district outlines and markers still work.') })
    m.on('moveend',()=>setTick(t=>t+1))
    m.on('style.load',async()=>{
      const [d,t,s]=await Promise.all(['data/districts.geojson','data/trails.geojson','data/state.geojson'].map(u=>fetch(u).then(r=>r.json())))
      if(map.current!==m)return
      setGeo(d)
      m.addSource('d',{type:'geojson',data:d}); m.addSource('t',{type:'geojson',data:t}); m.addSource('r',{type:'geojson',data:{type:'FeatureCollection',features:[]}})
      m.addLayer({id:'dfill',type:'fill',source:'d',paint:{'fill-color':'#b8944f','fill-opacity':0.28},filter:['==','name','']})
      m.addLayer({id:'dline',type:'line',source:'d',paint:{'line-color':'#f3e3b5','line-width':1,'line-opacity':0.75}})
      m.addSource('s',{type:'geojson',data:s}); m.addLayer({id:'sline',type:'line',source:'s',paint:{'line-color':'#ffe29a','line-width':2.2}})
      m.addLayer({id:'trail',type:'line',source:'t',paint:{'line-color':'#ff7a1a','line-width':3}})
      m.addLayer({id:'route',type:'line',source:'r',paint:{'line-color':'#ffd166','line-width':3,'line-dasharray':[2,2]}})
      setReady(true) })
    return()=>{map.current=null;setReady(false);m.remove()}
  },[])

  useEffect(()=>{const m=map.current;if(!m||!ready)return
    Object.keys(BASES).forEach(k=>m.setLayoutProperty(k,'visibility',k===base?'visible':'none'))},[base,ready])
  useEffect(()=>{const m=map.current;if(!m||!ready)return
    m.setTerrain(three?{source:'dem',exaggeration:1.6}:null); m.easeTo({pitch:three?62:0,bearing:three?-20:0,duration:1200})},[three,ready])
  useEffect(()=>{const m=map.current;if(!m||!ready)return
    if(selected) m.flyTo({center:[selected.lon,selected.lat],zoom:11.5,pitch:three?65:0,duration:2200})},[selected?.id,ready])
  useEffect(()=>{const m=map.current;if(!m||!ready||!geo)return
    m.setFilter('dfill',['==','name',district||''])
    const f=geo.features.find((x:any)=>x.properties.name===district); if(!f)return
    const b=new maplibregl.LngLatBounds(); const walk=(c:any)=>typeof c[0]==='number'?b.extend(c as [number,number]):c.forEach(walk); walk(f.geometry.coordinates)
    m.fitBounds(b,{padding:40,duration:1500})},[district,ready,geo])
  useEffect(()=>{const m=map.current;if(!m||!ready)return
    const line=route&&route.length>1?[{type:'Feature' as const,properties:{},geometry:{type:'LineString' as const,coordinates:route.map(p=>[p.lon,p.lat])}}]:[]
    ;(m.getSource('r') as maplibregl.GeoJSONSource).setData({type:'FeatureCollection',features:line})},[route,ready])

  useEffect(()=>{const m=map.current;if(!m||!ready)return
    markers.current.forEach(x=>x.remove()); markers.current=[]
    const add=(node:HTMLElement,lon:number,lat:number)=>markers.current.push(new maplibregl.Marker({element:node}).setLngLat([lon,lat]).addTo(m))
    const node=(cls:string,text:string,tag='div')=>{const n=document.createElement(tag);n.className=cls;n.textContent=text;return n}
    const z=m.getZoom()
    if(geo&&z>=7.2) geo.features.forEach((f:any)=>add(node('dlabel',f.properties.name),...(f.properties.label as [number,number])))
    if(eco) places.filter(p=>p.protected||p.unesco?.includes('Western Ghats')).forEach(p=>add(node('halo',''),p.lon,p.lat))
    const sc=new Supercluster({radius:45,maxZoom:8})
    sc.load(places.map(p=>({type:'Feature',properties:{id:p.id},geometry:{type:'Point',coordinates:[p.lon,p.lat]}})))
    sc.getClusters([60,0,90,30],Math.floor(z)).forEach((c:any)=>{
      const [lon,lat]=c.geometry.coordinates
      if(c.properties.cluster){const n=node('pin cluster',String(c.properties.point_count),'button');n.setAttribute('aria-label',c.properties.point_count+' destinations, zoom in')
        n.onclick=()=>m.easeTo({center:[lon,lat],zoom:sc.getClusterExpansionZoom(c.properties.cluster_id)+.3});add(n,lon,lat);return}
      const p=places.find(x=>x.id===c.properties.id)!, cat=CATS[p.categories[0]]
      const n=node('pin'+(p.id===selected?.id?' sel':''),cat[1],'button');n.style.background=cat[2];n.title=p.name;n.setAttribute('aria-label',p.name)
      n.onclick=()=>onSelect?.(p.id);add(n,lon,lat) })
  },[places,selected?.id,eco,ready,tick,geo])

  return <div className="relative h-full w-full">
    <div ref={el} className="h-full w-full" style={{position:'absolute',inset:0}}/>
    {controls&&<div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-1 rounded-full bg-forest/90 p-1 text-xs text-ivory shadow-lg z-10 whitespace-nowrap">
      {Object.keys(BASES).map(k=><button key={k} onClick={()=>setBase(k as keyof typeof BASES)} className={'rounded-full px-2 sm:px-3 py-1.5 capitalize cursor-pointer '+(base===k?'bg-gold text-white':'')}>{k==='opentopo'?'OpenTopo':k}</button>)}
      <button onClick={()=>set3(!three)} aria-pressed={three} className={'rounded-full px-2 sm:px-3 py-1.5 cursor-pointer '+(three?'bg-gold':'border border-gold')}>3D terrain</button>
    </div>}
    {err&&<div role="status" className="absolute top-2 left-2 right-14 z-10 rounded-lg bg-white/95 p-2 text-xs text-earth">{err}</div>}
  </div>
}
