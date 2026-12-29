import {T} from './data';
// Ubah kalimat di sini
const set=(l,o,tracks)=>{Object.assign(T[l],o);Object.entries(tracks).forEach(([k,[h1,sub]])=>Object.assign(T[l].tracks[k],{h1,sub}))};
set('id',{cmpTitle:'Daripada kirim PDF',cmpSub:'Pelanggan bisa lihat harga terbaru dan langsung pesan.',workTitle:'Contoh yang bisa dicoba',workSub:'Semua contoh di bawah ini demo.',procTitle:'Cara kerjanya',briefTitle:'Ceritakan proyekmu',estTitle:'Perkiraan biaya'},{
umkm:['Menu digital untuk kafe kamu.','Pelanggan pilih menu di HP, pesanannya tersusun rapi untuk dikirim ke WhatsApp.'],
pelajar:['Portofolio dalam satu link.','Untuk daftar magang atau cari freelance, dengan bimbingan kalau perlu.'],
umum:['Undangan lewat satu link.','Hitung mundur, peta lokasi, dan RSVP di satu halaman.']});
set('en',{cmpTitle:'Instead of sending a PDF',cmpSub:'Customers see current prices and can order right away.',workTitle:'Examples you can try',workSub:'Everything below is a demo.',procTitle:'How it works',briefTitle:'Tell us about your project',estTitle:'Price estimate'},{
umkm:['A digital menu for your café.','Guests pick on their phone and get a tidy order to send on WhatsApp.'],
pelajar:['Your portfolio in one link.','For internships and freelance work, with mentoring if you want it.'],
umum:['Your invitation in one link.','Countdown, venue map and RSVP on one page.']});
