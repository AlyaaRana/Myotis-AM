import {useEffect,useState} from 'react';
import {short} from '../util';
export default function Estimator({t,lang,cur,setCur,track,setTrack,setScope}){
  const [tier,setTier]=useState(0),[fast,setFast]=useState(false),[bi,setBi]=useState(false);
  const d=t.tracks[track],a=d.tiers[tier];
  const range=x=>x[cur.toLowerCase()].map(v=>short(cur,lang,v+(fast?Math.round(v*.25):0)+(bi?Math.round(v*.2):0))).join(' – ');
  const price=range(a),hi=a[cur.toLowerCase()][1]*(1+(fast?.25:0)+(bi?.2:0)),big=cur==='USD'?hi>=1000:hi>10000;
  useEffect(()=>setTier(0),[track]);
  useEffect(()=>setScope(`${d.cat}, ${a.n}${fast?' + Express':''}${bi?' + EN/ID':''}: ${price}`),[d,a,fast,bi,cur]);
  const toggle=(on,set,title,sub)=><button className="tgl" aria-pressed={on} onClick={()=>set(!on)}><div><b>{title}</b><small>{sub}</small></div><span className="sw"/></button>;
  return <section id="estimasi" className="alt"><div className="wrap">
    <div className="sec-head"><div><h2>{t.estTitle}</h2><p className="mute">{t.estSub}</p></div><div className="seg">{['USD','IDR'].map(c=><button key={c} aria-pressed={cur===c} onClick={()=>setCur(c)}>{c}</button>)}</div></div>
    <div className="est-grid"><div>
      <div className="step-lbl">{t.lblTrack}</div><div className="seg">{Object.entries(t.tracks).map(([k,v])=><button key={k} aria-pressed={k===track} onClick={()=>setTrack(k)}>{v.cat}</button>)}</div>
      <div className="step-lbl">{t.lblPkg}</div><div className="tier-grid">{d.tiers.map((x,i)=><button key={x.n} className="tier-btn" aria-pressed={i===tier} onClick={()=>setTier(i)}><div><b>{x.n}</b><small>{x.d}</small></div><span className="tp">{range(x)}</span></button>)}</div>
      <div className="step-lbl">{t.lblAdd}</div><div className="toggles">{toggle(fast,setFast,t.fastTitle,t.fastSub)}{toggle(bi,setBi,t.biTitle,t.biSub)}</div></div>
      <aside className="receipt"><div className="rec-top">{t.recLbl} ({a.t})</div><div className="rec-price">{price}</div>
        <div className="rec-rows"><div><span>{t.recRev}</span><strong>{t.recRevVal}</strong></div><div><span>{t.recPay}</span><strong>{big?t.pay3:t.pay2}</strong></div></div>
        <a className="btn" href="#brief">{t.recCta.replace(' →','')}</a></aside>
    </div></div></section>;
}
