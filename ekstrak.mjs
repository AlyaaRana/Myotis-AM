// Jalan otomatis sebelum "npm run dev": mengambil teks, ikon, dan CSS dari web kamu.
// Kalau ada file asli.html di folder ini, file itu yang dipakai.
import fs from 'fs';
if (fs.existsSync('src/data.js') && fs.existsSync('src/base.css')) process.exit(0);
let h;
if (fs.existsSync('asli.html')) h = fs.readFileSync('asli.html','utf8');
else {
  const r = await fetch('https://myotis-am.vercel.app/');
  if (!r.ok) throw Error('Gagal mengambil web: ' + r.status);
  h = await r.text();
}
h = h.replace(/\r/g,'');
const cut=(a,b)=>{const i=h.indexOf(a),j=h.indexOf(b,i);if(i<0||j<0)throw Error('Bagian tidak ketemu: '+a);return h.slice(i,j)};
const css=cut('<style>','</style>').slice(7);
const mark=cut('<symbol id="mark"','</symbol>')+'</symbol>';
const data=cut('const CONFIG','// App State').replace(/const \$ =.*\n/,'').replace(/const esc =.*\n/,'');
fs.writeFileSync('src/base.css',css);
fs.writeFileSync('src/data.js',data+`\nexport const MARK=${JSON.stringify(mark)};\nexport {CONFIG,PROJECTS,SVG,T};\n`);
console.log('OK: src/base.css dan src/data.js dibuat');
