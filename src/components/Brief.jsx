import {useState} from 'react';
import {CONFIG} from '../data';
import {copy} from '../util';
export default function Brief({t,need,setNeed,picked,setPicked,scope,onQr}){
  const [name,setName]=useState(''),[contact,setContact]=useState(''),[out,setOut]=useState(''),[status,setStatus]=useState('');
  const submit=async e=>{e.preventDefault();const s=[`Hi Myotis AM! (${name})`,contact&&`Reply: ${contact}`,`Scope: ${scope}`,picked&&`Picked: ${picked}`,`Goal: ${need}`].filter(Boolean).join('\n');setOut(s);setStatus(await copy(s)?t.copiedOk:t.copiedFail)};
  const link=(href,label)=><a className="btn ghost" href={href} target="_blank" rel="noopener">{label}</a>;
  return <section id="brief" className="alt"><div className="wrap brief-grid">
    <div><h2>{t.briefTitle}</h2><p className="mute">{t.briefSub}</p><div className="studio-card"><div className="studio-row"><span className="mute">{t.stHours}</span><button type="button" className="btn ghost sm" onClick={onQr}>QR</button></div></div></div>
    <form className="form-card" onSubmit={submit}>
      <div className="f2"><label className="f">{t.fName}<input required value={name} placeholder={t.fNamePh} onChange={e=>setName(e.target.value)}/></label>
        <label className="f">{t.fContact}<input value={contact} placeholder={t.fContactPh} onChange={e=>setContact(e.target.value)}/></label></div>
      <label className="f">{t.fNeed}<textarea required rows="3" value={need} placeholder={t.fNeedPh} onChange={e=>setNeed(e.target.value)}/></label>
      {picked&&<div className="picked-tags"><span className="p-tag">{picked}<button type="button" onClick={()=>setPicked('')}>×</button></span></div>}
      <div className="row"><button className="btn">{t.btnCopy}</button>{link(CONFIG.instagramUrl,'Instagram DM')}
        {CONFIG.whatsapp&&link(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(out)}`,'WhatsApp')}
        {CONFIG.email&&link(`mailto:${CONFIG.email}?body=${encodeURIComponent(out)}`,'Email')}</div>
      <span className="mute" role="status">{status}</span>{out&&<div className="out-box">{out}</div>}
    </form></div></section>;
}
