import {useEffect} from 'react';
export default function QrModal({url,t,onClose}){
  useEffect(()=>{const k=e=>e.key==='Escape'&&onClose();addEventListener('keydown',k);return ()=>removeEventListener('keydown',k)},[onClose]);
  return <div className="modal-bg" role="dialog" aria-modal="true" onClick={e=>e.target===e.currentTarget&&onClose()}><div className="modal"><h3>{t.qrSiteTitle}</h3>
    <div className="qr-frame"><img alt="QR" src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}`}/></div>
    <p className="mute">{t.qrNote}</p><div className="row" style={{justifyContent:'center'}}><a className="btn sm" href={url} target="_blank" rel="noopener">{url.replace('https://','')}</a><button className="btn ghost sm" onClick={onClose}>{t.sheetClose}</button></div></div></div>;
}
