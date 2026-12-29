export default function Portfolio({d,tab,open}){
  return <>
    <div className="pf-head"><div className="pf-av">{d.name.split(' ').map(w=>w[0]).join('')}</div><div className="pf-meta"><b>{d.name}</b><small>{d.role}</small></div></div>
    {tab==='work'&&<div className="pf-bento">{d.tiles.map(x=><button key={x.t} className="pf-tile" onClick={()=>open(`${x.t}\n${x.s}\n\n${x.note}`,`Portfolio: ${x.t}`)}><div className="pf-thumb" style={{background:x.bg}}/><div><b>{x.t}</b><small>{x.s}</small></div></button>)}</div>}
    {tab==='skills'&&<div className="p-card"><div className="skill-tags">{d.skills.map(s=><span key={s}>{s}</span>)}</div></div>}
    {tab==='link'&&<div className="p-card">{d.links.map(([a,b])=><div className="p-kv" key={a}><b>{a}</b><span>{b}</span></div>)}</div>}
  </>;
}
