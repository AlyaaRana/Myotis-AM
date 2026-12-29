const LIST=[
  {text:'Sat set sat set banget pokoknya, dari day 1 pesen dah diurus. Hasilnya jg memuaskan, aku cuma minta sedikit customize dan ngasi color pallette tpi hasilnya puas banget sih mantap dah.',by:'Anonim',role:'Pelajar'},
  {text:'Highly recommended! Desain yang dibuat benar-benar sesuai ekspektasi dan dikerjakan dengan penuh komitmen',by:'B.I.',role:'Pelajar, UI/UX Mamma Mia Restorante'},
];

export default function Reviews({lang}){
  const id=lang==='id';
  return <section id="review"><div className="wrap ulasan">
    <div>
      <h2>{id?'Kata mereka':'What clients say'}</h2>
      <p className="skor">{id?'4,8':'4.8'}<small>/5</small></p>
      <p className="mute">{id?'Rata-rata dari 6 tanggapan klien':'Average of 6 client responses'}</p>
    </div>
    <div>{LIST.map(x=><figure key={x.by}>
      <blockquote>“{x.text}”</blockquote>
      <figcaption><b>{x.by}</b>, {x.role}</figcaption>
    </figure>)}</div>
  </div></section>;
}