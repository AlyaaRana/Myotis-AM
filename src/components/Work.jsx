import {useState} from 'react';
import {PROJECTS} from '../data';
import {unit} from '../util';
export default function Work({t,lang,cur,setTrack,setNeed,onQr}){
  const [step,setStep]=useState(1),[off,setOff]=useState(false),[skin,setSkin]=useState('#d9a45b');
  const actions=(key,demo)=>{const url=PROJECTS[key].liveUrl.trim();return <div className="b-foot">{url?<><a className="btn sm" href={url} target="_blank" rel="noopener">Live</a><button className="btn ghost sm" onClick={()=>onQr(url)}>QR</button></>:<button className="btn ghost sm" onClick={demo}>{t.qrDemoBtn.replace(' ↑','')}</button>}</div>};
  const show=k=>()=>{setTrack(k);window.scrollTo({top:0,behavior:'smooth'})};
  return <section id="work"><div className="wrap">
    <div className="sec-head"><h2>{t.workTitle}</h2><p className="mute">{t.workSub}</p></div>
    <div className="bento">
      <article className="b-card"><h3>BatnKitty Pre-Order Kitchen</h3><div className="kb-box">
        <div className="kb-bar"><b>#104, Cheesy Melt ×2</b><button className={'kb-mode'+(off?' off':'')} onClick={()=>setOff(!off)}><i/>{off?t.kbOffline:t.kbOnline}</button></div>
        <div className="kb-track">{t.kbStatus.map((s,i)=><span key={s} className={'kb-step'+(i<=step?' done':'')}/>)}</div>
        {off&&<div className="kb-banner">{t.kbWarn}</div>}
        <div className="kb-order"><b>{t.kbStatus[step]}</b><button className="btn sm" onClick={()=>setStep((step+1)%4)}>{step<3?t.kbAdvance.replace(' →',''):t.kbReset}</button></div></div>
        {actions('batnkitty',()=>{setNeed(lang==='id'?'Sistem pre-order dengan Kanban':'Pre-order system with Kanban');location.hash='brief'})}</article>
      <article className="b-card"><h3>{lang==='id'?'Menu QR':'QR Menu'}</h3><div className="skin-box" style={{'--sk':skin}}>
        <div className="skin-dots">{['#d9a45b','#5ec285','#7aa2ff'].map(c=><button key={c} aria-label={c} aria-pressed={skin===c} style={{background:c}} onClick={()=>setSkin(c)}/>)}</div>
        <div className="skin-preview"><b>Matcha Oat Latte, {unit(cur,28000,5.5)}</b><span>+</span></div></div>{actions('qrmenu',show('umkm'))}</article>
<article className="b-card">
  <h3>{lang==='id'?'Undangan Digital':'Digital Invite'}</h3>
  <a className="intip" href="/undangan.html?to=Kamu" target="_blank" rel="noopener" aria-label="Buka contoh undangan">
    <iframe src="/undangan.html?to=Kamu" title="Pratinjau undangan" loading="lazy" tabIndex="-1" scrolling="no"/>
  </a>
  <div className="b-foot">
    <a className="btn sm" href="/undangan.html?to=Kamu" target="_blank" rel="noopener">{lang==='id'?'Buka undangan':'Open invite'}</a>
    <button className="btn ghost sm" onClick={()=>onQr('https://myotis-am.vercel.app/undangan.html')}>QR</button>
  </div>
</article>    </div></div></section>;
}
