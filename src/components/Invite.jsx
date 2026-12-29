import {useEffect,useState} from 'react';
import {copy} from '../util';
const left=()=>{const n=new Date(),x=new Date(n);x.setDate(n.getDate()+((6-n.getDay()+7)%7||7));x.setHours(19,0,0,0);const m=Math.floor((x-n)/60000);return [Math.floor(m/1440),Math.floor(m/60)%24,m%60]};
export default function Invite({d,tab,setTab,setPicked}){
  const [cd,setCd]=useState(left),[rs,setRs]=useState('going'),[g,setG]=useState(2),[done,setDone]=useState(false),[copied,setCopied]=useState(false);
  useEffect(()=>{const i=setInterval(()=>setCd(left()),30000);return ()=>clearInterval(i)},[]);
  return <>
    <div className="ev-hero"><h3>{d.name}</h3><p>{d.subEv}</p><div className="ev-cd">{cd.map((v,i)=><div key={i}><b>{v}</b><span>{d.cd[i]}</span></div>)}</div></div>
    {tab==='home'&&<div className="ev-panel"><div className="ev-tl">{d.tl.map(([a,b])=><div className="ev-tl-row" key={a}><span className="t">{a}</span><span className="nd"/><span>{b}</span></div>)}</div><button className="ev-cta" onClick={()=>setTab('rsvp')}>{d.rsvpBtn.replace(' →','')}</button></div>}
    {tab==='map'&&<div className="ev-map"><div className="ev-map-foot"><div><b>{d.mapVenue}</b><small>{d.mapSub}</small></div><button className="p-chip" onClick={async()=>setCopied(await copy(d.mapVenue))}>{copied?'✓':d.mapCopy}</button></div></div>}
    {tab==='rsvp'&&(done?<div className="ev-ticket"><b>{d.name}</b><small>{d.ticketTag} ×{g}</small><br/><button className="p-chip" onClick={()=>setDone(false)}>Edit</button></div>:<div className="ev-panel">
      <div className="rsvp-opts">{d.rsvpOpts.map(([k,l])=><button key={k} aria-pressed={rs===k} onClick={()=>setRs(k)}>{l}</button>)}</div>
      <div className="guest-row"><span>{d.guestLbl}</span><div className="stepper"><button className="st-btn" onClick={()=>setG(Math.max(1,g-1))}>−</button><span className="st-q">{g}</span><button className="st-btn add" onClick={()=>setG(Math.min(4,g+1))}>+</button></div></div>
      <button className="ev-cta" onClick={()=>{setDone(true);setPicked(`Event RSVP (${g})`)}}>{d.confirmBtn}</button></div>)}
    {tab==='gal'&&<div className="ev-gal">{d.gal.map(([l,bg])=><div key={l} className="ev-pic" style={{background:bg}}>{l}</div>)}</div>}
  </>;
}
