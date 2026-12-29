export const I=({h})=><span style={{display:'contents'}} dangerouslySetInnerHTML={{__html:h}}/>;
export const unit=(cur,idr,usd)=>cur==='USD'?'$'+usd.toFixed(2):'Rp'+idr.toLocaleString('id-ID');
export const short=(cur,lang,v)=>cur==='USD'?'$'+v.toLocaleString('en-US'):v>=1000?(lang==='id'?`Rp${(v/1000).toLocaleString('id-ID')} jt`:`IDR ${v/1000}M`):(lang==='id'?`Rp${v} rb`:`IDR ${v}K`);
export const copy=async s=>{try{await navigator.clipboard.writeText(s);return true}catch{return false}};
