import {useState} from 'react';
import {I,unit} from '../util';

export default function Cafe({d,tab,cur,open}){
  const [cat,setCat]=useState('all'),[q,setQ]=useState({0:1});
  const add=(id,n)=>setQ({...q,[id]:Math.max(0,(q[id]||0)+n)});
  const picked=d.items.filter(x=>q[x.id]),sum=k=>picked.reduce((s,x)=>s+x[k]*q[x.id],0);
  const count=picked.reduce((s,x)=>s+q[x.id],0),total=unit(cur,sum('idr'),sum('usd'));
  const head=<div className="cafe-hero"><div><small>{d.table}</small><h3>{d.store}</h3></div><span className="cafe-badge">{d.badge}</span></div>;
  if(tab==='info')return <>{head}<div className="p-card">{d.infoRows.map(([k,v])=><div className="p-kv" key={k}><span>{k}</span><b>{v}</b></div>)}</div></>;
  return <>{head}
    <div className="p-chip-row">{d.cats.map(([k,l])=><button key={k} className="p-chip" aria-pressed={cat===k} onClick={()=>setCat(k)}>{l}</button>)}</div>
    <div className="menu-list">{d.items.filter(x=>cat==='all'||x.cat===cat).map(x=><div key={x.id} className="m-card">
      <div className="m-art" style={{background:x.bg}}><I h={x.art}/></div>
      <div className="m-info"><b>{x.name}</b><span>{unit(cur,x.idr,x.usd)}</span></div>
      <div className="stepper">{q[x.id]>0&&<><button className="st-btn" onClick={()=>add(x.id,-1)}>−</button><span className="st-q">{q[x.id]}</span></>}<button className="st-btn add" onClick={()=>add(x.id,1)}>+</button></div>
    </div>)}</div>
    <button className="cart-bar" disabled={!count} onClick={()=>open(`${d.store} (${d.table})\n\n${picked.map(x=>`${q[x.id]}× ${x.name}`).join('\n')}\n\nTotal: ${total}`,`${d.store} demo (${count} item)`)}><span>{count} · {d.cartCta.replace(' →','')}</span><span key={total}>{total}</span></button>
  </>;
}