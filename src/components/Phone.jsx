import {useEffect,useState} from 'react';
import {I} from '../util';
import Cafe from './Cafe';
import Portfolio from './Portfolio';
import Invite from './Invite';
const APPS={umkm:Cafe,pelajar:Portfolio,umum:Invite};
import {CONFIG} from '../data';

export default function Phone({t,track,cur,setPicked,onQr}){
  const d=t.tracks[track],[tab,setTab]=useState(d.dock[0][0]),[sheet,setSheet]=useState(''),App=APPS[track];
  const [chat,setChat]=useState(0); // 0 draf, 1 mengetik, 2 dibalas
  const open=(text,note)=>{setSheet(text);setPicked(note);setChat(0)};
  const id=t.navWork==='Karya';
  useEffect(()=>{
    if(chat!==1)return;
    const x=setTimeout(()=>setChat(2),1200);
    return ()=>clearTimeout(x);
  },[chat]);

  return <div className="stage"><button className="nempel" onClick={onQr}>
  <img alt="QR" src={`https://api.qrserver.com/v1/create-qr-code/?size=176x176&data=${encodeURIComponent(CONFIG.siteUrl)}`}/>
  <span>{id?'Scan, coba di HP':'Scan to try on your phone'}</span>
</button><div className="phone" data-k={track}><div className="screen">
    <div className="statusbar"><span>{new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}).replace('.',':')}</span><span className="island"/><span>5G<b className="bat"/></span></div>
    <div className="url-bar"><span className="url-txt">{d.url}</span><button className="url-qr" onClick={onQr}>QR</button></div>
    <div className="app-body"><App {...{d,t,tab,setTab,cur,open,setPicked}}/></div>
    <div className="dock-wrap"><div className={`p-dock cols-${d.dock.length}`}>{d.dock.map(([key,label,icon])=><button key={key} aria-selected={tab===key} onClick={()=>setTab(key)}><I h={icon}/><span>{label}</span></button>)}</div></div>
    {sheet&&<div className="p-sheet">
      <div className={'p-sheet-txt'+(chat?' bubble':'')}>{sheet}</div>
      {chat===1&&<div className="reply">{id?'sedang mengetik…':'typing…'}</div>}
      {chat===2&&<div className="reply">{id?'Siap kak, pesanannya kami buatkan ya ☕':'Got it, we’re making your order now ☕'}<small>{id?'Simulasi':'Simulation'}</small></div>}
      <div className="p-sheet-act">
        {track==='umkm'&&chat===0
          ?<button className="btn" onClick={()=>setChat(1)}>{id?'Kirim ke WhatsApp':'Send to WhatsApp'}</button>
          :<a className="btn" href="#brief" onClick={()=>setSheet('')}>{t.sheetUse}</a>}
        <button className="btn ghost" onClick={()=>setSheet('')}>{t.sheetClose}</button>
      </div>
    </div>}
  </div></div></div>;
}