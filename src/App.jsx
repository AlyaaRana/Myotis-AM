import {useEffect,useState} from 'react';
import {T,CONFIG,SVG,MARK} from './data';
import {I,unit} from './util';
import Phone from './components/Phone';
import Work from './components/Work';
import Estimator from './components/Estimator';
import Brief from './components/Brief';
import QrModal from './components/QrModal';
import Reviews from './components/Reviews';
const tilt=e=>{
  const el=e.currentTarget,r=el.getBoundingClientRect();
  el.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*16+'deg');
  el.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*8+'deg');
};
const untilt=e=>{
  e.currentTarget.style.removeProperty('--rx');
  e.currentTarget.style.removeProperty('--ry');
};

export default function App(){
  const [lang,setLang]=useState('id'),[cur,setCur]=useState('IDR'),[light,setLight]=useState(false);
  const [track,setTrack]=useState('umkm'),[picked,setPicked]=useState(''),[scope,setScope]=useState('');
  const [need,setNeed]=useState(''),[qr,setQr]=useState(null),[dev,setDev]=useState(true);
  const t=T[lang],d=t.tracks[track];
  useEffect(()=>{document.documentElement.dataset.theme=light?'light':'';document.documentElement.lang=lang;document.title=t.title},[light,lang]);
  const Logo=()=><a className="logo" href="#top"><svg viewBox="320 437 960 534"><image href="/logo.png" width="1600" height="1600" style={light?{filter:'invert(1)',mixBlendMode:'multiply'}:{mixBlendMode:'screen'}}/></svg><span>Myotis AM</span></a>;
  return <>
    <svg width="0" height="0" style={{position:'absolute'}} dangerouslySetInnerHTML={{__html:MARK}}/>
    {dev&&<div className="dev-bar"><div className="wrap dev-in"><span>{t.devBar}</span><button className="dev-x" aria-label={t.devDismiss} onClick={()=>setDev(false)}>×</button></div></div>}
    <header><div className="wrap nav"><Logo/>
      <nav className="links"><a href="#work">{t.navWork}</a><a href="#estimasi">{t.navEst}</a><a href="#brief">{t.navBook}</a></nav>
      <div className="nav-r">
        <div className="lang-sw">{['en','id'].map(l=><button key={l} aria-pressed={lang===l} onClick={()=>{setLang(l);setCur(l==='id'?'IDR':'USD')}}>{l.toUpperCase()}</button>)}</div>
        {/* <button className="btn ghost icon-btn" aria-label="Theme" onClick={()=>setLight(!light)}><I h={light?SVG.moon:SVG.sun}/></button> */}
      </div></div></header>
    <main id="top">
      <section className="hero" onMouseMove={tilt} onMouseLeave={untilt}><div className="wrap hero-grid">
        <div>
<div key={track+lang} className="ganti"><h1>{d.h1}</h1><p className="hero-sub">{d.sub}</p></div>          <div className="row"><a className="btn" href="#brief">{t.heroBtn1}</a><a className="btn ghost" href="#estimasi">{t.heroBtn2}</a></div>
          <div className="track-pills">{Object.entries(t.tracks).map(([k,v])=><button key={k} aria-pressed={k===track} onClick={()=>setTrack(k)}>{v.pill}</button>)}</div>
          <div className="stat-row">{t.stats.map(([a,b])=><div key={b}><b>{a}</b><span>{b}</span></div>)}</div>
        </div>
        <Phone key={track} {...{t,track,cur,setPicked}} onQr={()=>setQr(CONFIG.siteUrl)}/>
      </div></section>
      <section className="alt"><div className="wrap">
        <div className="sec-head"><h2>{t.cmpTitle}</h2><p className="mute">{t.cmpSub}</p></div>
        <div className="cmp-wrap">
          <div className="cmp-card old"><b>{t.oldBadge}</b><div className="pdf-mock">{[60,88,74].map(w=><div key={w} className="pdf-line" style={{width:w+'%'}}/>)}</div><span className="mute">{t.oldNote}</span></div>
          <div className="cmp-card new"><b>{t.newBadge}</b><div className="link-mock">{t.tracks.umkm.items.slice(0,2).map(x=><div key={x.id} className="lm-row"><b>{x.name}</b><strong>{unit(cur,x.idr,x.usd)}</strong></div>)}<div className="lm-btn">{t.newBtn.replace(' →','')}</div></div></div>
        </div></div></section>
      <Work {...{t,lang,cur,setTrack,setNeed}} onQr={setQr}/>
      <Reviews lang={lang}/>
      <Estimator {...{t,lang,cur,setCur,track,setTrack,setScope}}/>
      <section id="faq"><div className="wrap">
        <h2>{t.procTitle}</h2>
        <div className="steps">{t.steps.map(([n,h,p])=><div className="step-c" key={n}><b>{h}</b><p>{p}</p></div>)}</div>
        <h2>{t.faqTitle}</h2>{t.faq.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div></section>
      <Brief {...{t,need,setNeed,picked,setPicked,scope}} onQr={()=>setQr(CONFIG.siteUrl)}/>
    </main>
    <footer><div className="wrap foot"><Logo/><span>@myotis.am</span><span>© {new Date().getFullYear()} Myotis AM</span></div></footer>
    {qr&&<QrModal url={qr} t={t} onClose={()=>setQr(null)}/>}
  </>;
}