# Menyusun ../index.html dari isi Marketing Deck PPDB. Jalankan: python sumber/buat.py
import re,json,math,urllib.parse,pathlib
D=pathlib.Path(__file__).parent
ts=(D/'petaSebaran.ts').read_text('utf8')+(D/'petaKampus.ts').read_text('utf8')
def teks(n): return re.search(n+r"[^=]*= '([^']*)'",ts)[1]
def data(n): return json.loads(re.search(n+r"\b.*?= (\[.*?\]);\n",ts+'\n')[1])
def titik(s): return ''.join('M%sh0'%p for p in s.split())
def rb(n): return f'{n:,}'.replace(',','.')
WA={'putra':('Admin PPDB Putra','0821-2209-0807','6282122090807'),'putri':('Admin PPDB Putri','0812-9103-6545','6281291036545'),'aly':("Admin Ma'had Aly",'0815-5589-5922','6281555895922')}
def wa(k): return 'https://wa.me/'+WA[k][2]+'?text='+urllib.parse.quote(f"Assalamualaikum {WA[k][0]} Al-Maahira IIBS Malang, saya ingin berkonsultasi mengenai "+("program Ma'had Aly." if k=='aly' else 'PPDB.'))
li=lambda x:''.join(f'<li>{i}</li>' for i in x)
h=lambda n:f'<span data-h>{n}</span>'

prov=data('PROVINSI_PENDAFTAR')
def peta():
    kx,ky=360.6,291.6;mx=prov[0]['n'];g=p=l=''
    for q in prov[1:15]:
        x,y=q['x'],q['y'];c=math.hypot(x-kx,y-ky)*.45
        g+=f'<path class="garis" pathLength="1" d="M{x},{y}Q{(x+kx)/2:.1f},{(y+ky)/2-c:.1f} {kx},{ky}"/>'
    for q in prov: p+=f'<circle class="pin" cx="{q["x"]}" cy="{q["y"]}" r="{3+math.sqrt(q["n"]/mx)*11:.1f}"><title>{q["nama"]}: {rb(q["n"])} pendaftar</title></circle>'
    ps={'Jawa Timur':(24,-14,'start'),'Kalimantan Timur':(12,4,'start'),'Jawa Barat':(-2,24,'middle'),'Jawa Tengah':(-6,-12,'middle'),'Kalimantan Tengah':(-10,-8,'end'),'Bali':(10,14,'start')}
    for q in prov:
        if q['nama'] in ps: a,b,c=ps[q['nama']];l+=f'<text x="{q["x"]+a}" y="{q["y"]+b}" text-anchor="{c}">{q["nama"]} {rb(q["n"])}</text>'
    return f'<svg viewBox="0 0 936 356" role="img" aria-label="Peta asal pendaftar per provinsi. Terbanyak dari Jawa Timur, {rb(mx)} pendaftar."><path class="titik jauh" d="{titik(teks("TITIK_SEKITAR"))}"/><path class="titik" d="{titik(teks("TITIK_INDONESIA"))}"/>{g}{p}<circle class="rumah" cx="{kx}" cy="{ky}" r="6"/>{l}</svg>'

def biaya(j,spp,total,g2,info,buka):
    r=[('SPP bulan Juli 2027','Makan 3x sehari, laundry seragam sekolah, asrama AC, dispenser dan single bed, keamanan dan kebersihan, biaya sekolah',spp,'Setiap bulan, sebelum tanggal 10'),
       ('Biaya pengembangan','','26.500.000','Sekali untuk 3 tahun, dibayar di awal'),
       ('Fasilitas santri','3 stel seragam sekolah, 1 seragam olahraga, 1 seragam Ulumudin, 1 jas almamater','2.300.000','Setelah dinyatakan lolos tes masuk'),
       ('Dana penunjang program','Ekstrakurikuler, field trip, outing class, megacamp, pengembangan kepribadian','3.200.000','Per tahun'),
       ('Buku sekolah dan kepesantrenan','','3.000.000','Per tahun')]
    assert sum(int(x[2].replace('.','')) for x in r)==int(total.replace('.',''))
    b=''.join(f'<tr><th scope="row">{a}{f"<small>{s}</small>" if s else ""}</th><td class="n kuat">Rp{n}</td><td>{k}</td></tr>' for a,s,n,k in r)
    k=j.lower()
    return f'''<div class="panel" role="tabpanel" id="panel-{k}" aria-labelledby="tab-{k}"{"" if buka else " hidden"}>
<table class="biaya"><caption>Biaya {j} 2026/2027, gelombang 1</caption><thead><tr><th scope="col">Jenis pembayaran</th><th scope="col" class="n">Gelombang 1</th><th scope="col">Keterangan</th></tr></thead><tbody>{b}</tbody><tfoot><tr><th scope="row">Jumlah total</th><td class="n">Rp{total}</td><td></td></tr></tfoot></table>
<div><h3>Yang perlu diketahui</h3><ul class="syarat">{li(['Biaya pendaftaran sekitar Rp600.000, dengan kode unik di akhir sesuai tahun masuk.']+info[0]+[f'Gelombang 2: Rp{g2}.','Setelah lolos seleksi, bayar minimal 50% dari total. Jika belum, berpindah ke kuota cadangan.','Pelunasan sesuai ketentuan di SK masing-masing santri.','Tidak dapat dikembalikan atau dialihkan, kecuali kematian.','Daftar ulang kenaikan kelas, termasuk SPP, mengikuti biaya tahun ajaran baru.',info[1]])}</ul></div></div>'''

mapel=[('Bahasa Inggris',123),('Bahasa Indonesia',29),('Matematika',22),('Sosiologi',11),('Biologi',9),('Kimia',6),('Ekonomi',5),('Matematika Tingkat Lanjut',4),('Fisika',4),('Geografi',2),('Bahasa Arab',2),('Sejarah',1)]
assert sum(n for _,n in mapel)==218
eks=[('SMP Putra','Pramuka, Tapak Suci, Basket, Mini Soccer, Voli, Tenis Meja, Robotik, Desain Grafis'),
('SMP Putri','Basket, Badminton, Silat, Taekwondo, Paskibraka, Science Club, English Club, Public Speaking, Paduan Suara, Fotografi, Fashion, Cooking Class, Handicraft'),
('SMA Putra','Pramuka (wajib), Tapak Suci (wajib), Futsal, Basket, Panahan, Robotik, Desain Grafis, Karya Tulis Ilmiah'),
('SMA Putri','Pramuka dan Pecinta Alam, Basket, Panahan, Pencak Silat, AI, Web Design, Desain Grafis, Karya Tulis Ilmiah, Medical, Entrepreneur, Fotografi, Kesastraan, Cooking, Handicraft')]
capai=[('57 negara','Asia World Muslim Student Competition','Prestasi tingkat internasional pada Global Round Malaysia, Maret 2026, bersama delegasi pelajar dari 57 negara.'),
('159 santri','Tasmi’ Akbar','Setoran terbuka 5–30 juz bersertifikasi Kemenag, Agustus 2026. Tiga santri terbaik menuntaskan 30 juz bil ghoib.'),
('Skor 653','TOEFL ITP','Skor tertinggi santri 653, disusul 587 dan 583 sejak angkatan perdana. Ada pula skor UTBK sempurna 1000 di Penalaran Matematika.'),
('TKA SMP','Di atas rerata nasional','Rerata Bahasa Indonesia, Matematika, dan total nilai TKA SMP 2026 melampaui rerata Jawa Timur dan nasional.'),
('SMP','1.175 medali','Olimpiade Matematika, Seni Rupa Cambridge Factor, Horseback Archery Malaysia, MTQ Nasional, dan Juara Umum 2 Pencak Silat Liga Pelajar 2026.'),
('SMA','882 medali','Juara Umum Olimpiade Sosiologi Indonesia UPI, Robotik IISRO, inovasi Malaysia, Taekwondo Super Fight 4, dan Golden Ticket IPB.')]
logo=[('monash','Monash'),('kyoto','Kyoto Univ.'),('tiu','Tokyo Int’l'),('curtin','Curtin'),('ugm','UGM'),('its','ITS'),('ub','UB'),('unair','UNAIR'),('undip','UNDIP'),('um','UM'),('unesa','UNESA'),('uin','UIN Malang')]
luar=['Kyoto University, Jepang','Tokyo International University','Leiden University, Belanda','Xiamen University, China','Universitas Al-Azhar, Mesir','University Malaya-Wales','Monash University Australia','University of South Australia','Curtin University Australia','Monash University Malaysia','APU Malaysia','UTM Malaysia']
dalam=['Universitas Indonesia (UI)','Universitas Gadjah Mada (UGM)','Institut Teknologi Bandung (ITB)','Universitas Brawijaya (UB)','Universitas Airlangga (UNAIR)','Institut Pertanian Bogor (IPB)','Universitas Sebelas Maret (UNS)','Universitas Diponegoro (UNDIP)','Institut Teknologi Sepuluh Nopember (ITS)','Universitas Pendidikan Indonesia (UPI)','Universitas Hasanuddin (UNHAS)','Universitas Negeri Malang (UM)']
menu=[('Tentang sekolah',[('profil','Profil Al-Maahira'),('program','Program akademik dan asrama'),('ekskul','Ekstrakurikuler'),('global','Outing dan overseas'),('fasilitas','Fasilitas kampus')]),
('Prestasi',[('prestasi','Prestasi SMP dan SMA'),('tka','47 nilai sempurna TKA'),('peringkat','Peringkat Kabupaten Malang'),('istimewa','Predikat Istimewa')]),
('Alumni dan santri',[('alumni','Lolos PTN dan PTLN'),('santri','Peta asal pendaftar'),('jumlah','Jumlah santri')]),
('Pendaftaran',[('ppdb','Alur dan agenda PPDB'),('biaya-smp','Biaya SMP'),('biaya-sma','Biaya SMA'),('beasiswa','Beasiswa'),('kontak','Kontak admin')])]
tka=[('Bahasa Inggris','735,97','613,83','+122,14','2'),('Bahasa Indonesia','651,11','581,21','+69,90','2'),('Matematika','605,11','521,12','+83,99','3'),('Keseluruhan','649,94','566,47','+83,47','3')]
def img(f,alt,w,h,ex=' loading="lazy"'): return f'<img src="img/{f}.webp" alt="{alt}" width="{w}" height="{h}"{ex}>'
def kelas(j,t,r): return f'<table><caption>{j}: {t} santri</caption><tbody>'+''.join(f'<tr><th scope="row">{a}</th><td>{b}</td><td class="n kuat">{c}</td></tr>' for a,b,c in r)+'</tbody></table>'
D1='SMP dan SMA berasrama terakreditasi A di Malang. Prestasi, alumni, fasilitas, biaya, beasiswa, dan cara daftar.'
U='https://eszedppt-rgb.github.io/almaahira-pitchdeck/'

html=f'''<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Al-Maahira IIBS Malang | The School of Excellence</title>
<meta name="description" content="{D1}"><meta name="theme-color" content="#00194F">
<meta property="og:title" content="Al-Maahira IIBS Malang, The School of Excellence"><meta property="og:description" content="{D1}"><meta property="og:type" content="website"><meta property="og:url" content="{U}"><meta property="og:image" content="{U}img/og.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap">
<style>{(D/'gaya.css').read_text('utf8')}</style></head><body>
<a class="lewati" href="#isi">Langsung ke isi</a>
<header class="atas"><a class="logo" href="#awal" aria-label="Al-Maahira The School of Excellence, ke awal halaman">{img('logo-terang','Al-Maahira IIBS Malang, The School of Excellence',900,141,'')}</a>
<nav aria-label="Navigasi utama"><a href="#profil">Profil</a><a href="#prestasi">Prestasi</a><a href="#alumni">Alumni</a><a href="#ppdb">PPDB</a><a href="#biaya">Biaya</a></nav>
<a class="tbl wa" href="#kontak">Hubungi admin</a><button class="tbl sepi" id="buka" type="button" aria-haspopup="dialog">Menu</button></header>
<dialog id="menu" aria-labelledby="jmenu"><div class="kepala"><h2 id="jmenu">Mau lihat bagian mana?</h2><button class="tbl emas" id="tutup" type="button">Tutup</button></div>
<div class="daftar">{''.join(f'<div><h3>{a}</h3>'+''.join(f'<a href="#{i}">{t}</a>' for i,t in b)+'</div>' for a,b in menu)}</div></dialog>
<main id="isi">
<section class="pembuka" id="awal"><div class="teks"><h1>Hafal Al-Qur’an, fasih dua bahasa, siap tembus kampus terbaik.</h1>
<div><p>Al-Maahira International Islamic Boarding School Malang. SMP dan SMA berasrama terakreditasi A, dengan pendekatan Friendly Education berbasis Al-Qur’an dan As-Sunnah.</p><div class="aksi"><a class="tbl" href="#kontak">Konsultasi PPDB</a><a class="tbl sepi" href="#biaya">Lihat biaya</a></div></div></div>
<figure>{img('gedung','Gedung sekolah Al-Maahira IIBS Malang di bawah langit biru',1500,842,' fetchpriority="high"')}</figure>
<dl class="angka"><div><dt>santri aktif dari penjuru nusantara dan lainnya</dt><dd>{h('1.666')}</dd></div><div><dt>akreditasi SMP dan SMA (BAN-S/M)</dt><dd>A</dd></div><div><dt>lolos PTN dan PTLN, data 2026</dt><dd>{h('91,49%')}</dd></div><div><dt>guru lulusan PTN dan PTLN ternama</dt><dd>{h('169')}</dd></div></dl></section>

<section id="profil" data-nav="profil"><div class="dua"><header><h2>Pesantren modern berasrama berbasis Friendly Education.</h2><p>Berdiri sejak 2019 di bawah Yayasan Pendidikan Tazkiyatun Nafsi (sejak 2006), tanpa afiliasi ormas tertentu. Angkatan perdana lulus 10 Juni 2023.</p><p class="kecil">SMP NPSN 70002481. SMA NPSN 70003968.<br>Unit lain: Ma’had Aly Al-Maahira (pengkaderan musyrifah), Al-Maahira Language Center, dan Travel Al-Maahira.</p></header>
<div class="muncul"><p class="visi">“Terwujudnya prestasi yang unggul, budaya ramah lingkungan, fokus pada Islamic Value, Excellent Academic, and Friendly Based Education berdasarkan Al-Qur’an dan As-Sunnah.”</p>
<ul class="misi">{li(['Menanamkan aqidah, akhlak, dan muamalah berdasarkan Al-Qur’an dan As-Sunnah.','Menyiapkan generasi penghafal Al-Qur’an yang mutqin dan berkarakter.','Meningkatkan kompetensi guru untuk prestasi akademik nasional dan internasional.','Membangun budaya sekolah yang ramah anak dan ramah lingkungan.','Membekali keterampilan hidup (life skills) sesuai minat dan bakat santri.'])}</ul></div></div></section>

<section id="program" data-nav="profil"><div class="dua"><header><h2>Belajar di kelas, tumbuh di asrama.</h2><p>Akademik, tahfidz, kepesantrenan, dan kepemimpinan berjalan bersama, dengan pendampingan para pengasuh.</p><p>Ritme harian pukul 03.00–21.00. Santri bebas HP, dengan telepon sekali sepekan tiap Ahad lewat HP pengasuh. Kunjungan sekali sebulan.</p></header><div>
<div class="blok muncul"><h3>Akademik SMP</h3><ul>{li(['Kurikulum Nasional (Deep Learning)','Bimbingan belajar intensif dan try out TKA','Islamic Studies: Aqidah, Akhlak, Siroh, Hadits, Fiqih','TOEFL Junior Program, English dan Arabic Short Speech','Arabic Morning dan Integrated Project Learning'])}</ul></div>
<div class="blok muncul"><h3>Akademik SMA</h3><ul>{li(['Kurikulum Nasional (Deep Learning)','Islamic Studies: Aqidah, Akhlak, Siroh, Hadits, Fiqih','Sukses TKA dan UTBK, bimbel mulai dari kelas 10','Overseas Study Preparation dan persiapan kedinasan','TOEFL ITP Program dan Arabic Morning'])}</ul></div>
<div class="blok muncul"><h3>Program asrama</h3><ul>{li(['Tahfidz Al-Qur’an 5–30 juz','Tasmi’ dan ujian terbuka tahfidz, bersertifikasi Kemenag','Isyraf: pembinaan kamar dan kemandirian','Pembinaan akhlak dan Leadership Improvement','Murokkaz, kajian kitab, dan mohadhoroh bahasa Arab','Al-Maahira Mengajar Al-Qur’an (SMA)','Pelatihan imam dan khatib (putra)'])}</ul></div>
<div class="blok muncul"><h3>Program pendukung</h3><ul>{li(['Pembinaan olimpiade dan lomba eksternal','Organisasi santri: OSMAA, Aliorsy (SMP), ASA (SMA), dan Dewan Penggalang Pramuka','Outing, Industry Visit, dan Mega Camp','ALFATEA, Al-Maahira Family Teaching (SMP)','AMN, Al-Maahira Mengabdi untuk Negeri (SMA)','Charity Program, Class Meeting (AFA/Grafity), Éclair Event, dan Student Bazaar','Learning Visit kampus favorit (SMA)'])}</ul></div></div></div></section>

<section id="ekskul" data-nav="profil"><h2>Ekstrakurikuler untuk setiap minat.</h2><p class="ket">Pilihan untuk tiap jenjang, putra dan putri. Menyesuaikan minat siswa, sehingga dapat berubah sewaktu-waktu.</p>
<div class="foto2 muncul">{img('panahan','Santri putri membidik dengan busur panah',1400,788)}{img('lapangan','Santri putra berlatih di lapangan mini soccer',1400,788)}</div>
<table class="eks" style="margin-top:40px"><tbody>{''.join(f'<tr><th scope="row" class="kuat" style="white-space:nowrap">{a}</th><td>{b}</td></tr>' for a,b in eks)}</tbody></table>
<p class="ket kecil">Ekskul Coding AI, Web Design, dan riset membutuhkan laptop: minimal Core i3/Ryzen 3 Gen 10, RAM 8 GB, SSD 256 GB.</p></section>

<section id="prestasi" data-nav="prestasi"><h2>Tiga semester, dua ribu medali lebih.</h2><p class="medali"><b data-h>2.057</b><span>medali tingkat nasional hingga internasional: 1.175 dari SMP dan 882 dari SMA</span></p>
<table class="capai eks"><tbody>{''.join(f'<tr class="muncul"><th scope="row" class="kuat" style="white-space:nowrap">{a}</th><td class="kuat">{b}</td><td>{c}</td></tr>' for a,b,c in capai)}</tbody></table></section>

<section class="gelap" id="tka" data-nav="prestasi"><div class="tka"><div><div class="raksasa" data-h>47</div><h2 style="margin-top:36px">nilai sempurna 800 di TKA SMA 2026.</h2></div>
<div><p class="ket" style="margin:0 0 28px">Diraih 44 dari 197 siswa peserta. Terbanyak di Kabupaten Malang, berbagi peringkat pertama dengan satu sekolah lain.</p><table><tbody><tr><th scope="row">Bahasa Inggris</th><td class="n kuat">44</td></tr><tr><th scope="row">Matematika</th><td class="n kuat">2</td></tr><tr><th scope="row">Fisika</th><td class="n kuat">1</td></tr></tbody></table></div></div>
<div class="mapel" id="peringkat"><div><h2>Tiga besar di semua peringkat.</h2><p class="ket">Dari 73 SMA dan 9.291 siswa di Kabupaten Malang yang datanya tersedia.</p></div><div><table class="tb-tka"><thead><tr><th scope="col">Rata-rata nilai</th><th scope="col" class="n">Al-Maahira</th><th scope="col" class="n rerata">73 SMA</th><th scope="col" class="n">Selisih</th><th scope="col" class="n">Peringkat</th></tr></thead><tbody>{''.join(f'<tr><th scope="row">{a}</th><td class="n kuat">{b}</td><td class="n rerata">{c}</td><td class="n">{d}</td><td class="n">ke-{e}</td></tr>' for a,b,c,d,e in tka)}</tbody></table><p class="ket kecil">Rata-rata 73 SMA adalah rata-rata seluruh siswa. Sumber: DKHTKA, dicetak 25 Desember 2026.</p></div></div>
<div class="mapel" id="istimewa"><div><h2>218 predikat Istimewa dari 12 mapel.</h2><p class="ket">Lebih dari separuhnya dari Bahasa Inggris. Satu siswa bisa meraih Istimewa di lebih dari satu mapel.</p><p class="ket">Nilai tertinggi mapel lain: Biologi 798,27, Bahasa Indonesia 793,67, dan Kimia 792,31.</p></div><table class="batang"><tbody>{''.join(f'<tr><th scope="row">{a}</th><td><i style="width:{n/123*100:.1f}%"></i></td><td class="n kuat">{n}</td></tr>' for a,n in mapel)}</tbody></table></div></section>

<section id="alumni" data-nav="alumni"><h2>Dari Karangploso ke kampus impian.</h2><div class="lolos"><p><b data-h>91,49%</b>lolos PTN dan PTLN, data 2026</p><p><b data-h>80%</b>eligible lolos SNBP 2026 (51 dari 64)</p><p class="kecil">13 alumni angkatan 3 kuliah di luar negeri: Jepang, Malaysia, dan Australia.</p></div>
<ul class="logo-kampus muncul">{''.join(f'<li><img src="img/kampus/{f}.png" alt="" loading="lazy" width="52" height="52">{t}</li>' for f,t in logo)}</ul>
<div class="kampus"><div><h3>Kampus luar negeri</h3><ul>{li(luar)}</ul></div><div><h3>PTN favorit</h3><ul>{li(dalam)}</ul></div></div></section>

<section id="santri" data-nav="alumni"><h2>Pendaftar dari 34 provinsi dan 6 negara.</h2><p class="ket">Peta ini memuat 4.833 pendaftar tahun ajaran 2020–2029, termasuk dari Malaysia, Arab Saudi, Australia, Swiss, Uni Emirat Arab, dan Belanda.</p>
<div class="peta"><div class="gulir" tabindex="0" role="region" aria-label="Peta asal pendaftar, bisa digeser">{peta()}</div></div>
<div class="santri" id="jumlah">{kelas('SMP','976',[('Kelas 7','Putri 252, putra 62',314),('Kelas 8','Putri 236, putra 63',299),('Kelas 9','Putri 306, putra 57',363)])}{kelas('SMA','690',[('Kelas 10','10 rombongan belajar',238),('Kelas 11','12 rombongan belajar',242),('Kelas 12','11 rombongan belajar',210)])}</div>
<p class="ket kecil">Santri aktif tahun ajaran 2026/2027.</p></section>

<section id="fasilitas" data-nav="profil"><h2>Kampus modern di kawasan sejuk Karangploso.</h2><p class="ket">Sekitar 5–8 menit dari Exit Tol Karanglo atau Singosari.</p><div class="fasil">
<figure class="muncul">{img('kelas','Santri belajar dengan laptop di ruang kelas',1400,788)}<figcaption><b>Kelas dan laboratorium</b>Ruang kelas AC dan LCD, laboratorium lengkap</figcaption></figure>
<figure class="muncul">{img('suite','Kamar Suite Room dengan deretan tempat tidur single',573,400)}<figcaption><b>Suite Room</b>Kamar ber-AC untuk 10 santri, akses lift di tiap gedung</figcaption></figure>
<figure class="muncul">{img('kafe','Interior Mohiru Cafe di kampus',573,399)}<figcaption><b>Mohiru Cafe dan perpustakaan</b>Juga minimart dan Sewing Room</figcaption></figure>
<figure class="muncul">{img('klinik','Santri diperiksa petugas di klinik kampus AMC',1400,788)}<figcaption><b>Klinik AMC dan Dental Care</b>Juga Fitness Center, panahan, dan armada travel</figcaption></figure></div></section>

<section id="global" data-nav="profil"><h2>Wawasan yang melampaui ruang kelas.</h2><p class="ket">Program overseas ke Asia, Eropa, Mesir, dan China: immersion dan Global Entrepreneurship untuk melatih bahasa asing dan kemandirian.</p>
<div class="dunia muncul">{img('umroh','Rombongan umroh Al-Maahira Tour and Travel di depan gerbang besar',1400,1050)}<div><h3>Umroh, TOEFL ITP, dan beasiswa luar negeri</h3><p>Perjalanan umroh santri dan kelas Takhasus, dipadukan persiapan tes TOEFL dan beasiswa studi luar negeri untuk SMA.</p></div></div>
<div class="dunia muncul">{img('kunjungan','Rombongan santri SMA berkunjung ke Universitas Diponegoro',1400,1050)}<div><h3>University Visit dan Mega Camp</h3><p>Kunjungan ke universitas ternama, Industry Visit, outing, dan Mega Camp untuk membangun motivasi karier dan kesiapan studi lanjut.</p></div></div></section>

<section id="ppdb" data-nav="ppdb"><h2>Daftar sejak dini, tes dari rumah pun bisa.</h2><p class="ket">Pendaftaran dibuka dalam 2 gelombang dan ditutup sewaktu-waktu saat kuota asrama terpenuhi. Tanggal resmi mengikuti pengumuman panitia PPDB.</p>
<ol class="langkah"><li><h3>1. Konsultasi dan daftar online</h3><p>Lewat <a href="https://al-maahiraiibs.sch.id/ppdb.html">portal PPDB</a>.</p></li><li><h3>2. Tes seleksi masuk</h3><p>Pilih offline di kampus atau online dari rumah.</p></li><li><h3>3. Pengumuman hasil</h3><p>Disampaikan resmi oleh panitia PPDB.</p></li><li><h3>4. Daftar ulang</h3><p>Mengunci kursi dan persiapan asrama.</p></li></ol>
<div class="indent"><div><h3>Indent SMP mulai kelas 4 SD</h3><p>Orang tua sudah dapat mengamankan kursi SMP sejak ananda duduk di kelas 4 SD.</p></div><div><h3>Indent SMA mulai kelas 7 SMP</h3><p>Berlaku untuk santri internal maupun pendaftar dari sekolah lain.</p></div>
<div><h3>Open Campus dan On-Spot Test</h3><p>Diadakan di berbagai kota sebagai pilihan tes masuk.</p></div><div><h3>Tanya jawab live</h3><p>Selasa dan Kamis pukul 16.00–17.30 WIB, Sabtu dan Ahad pukul 09.00–10.30 WIB. Cek <a href="https://www.instagram.com/almaahiraiibsmlg/">@almaahiraiibsmlg</a> untuk tanggal gelombang aktif.</p></div></div></section>

<section id="biaya" data-nav="biaya"><h2>Rincian biaya pendidikan.</h2><p class="ket">Berlaku untuk kelas putra dan putri, sampai kuota terpenuhi.</p>
<div class="pilih" role="tablist" aria-label="Pilih jenjang"><button role="tab" type="button" id="tab-smp" aria-controls="panel-smp" aria-selected="true">SMP</button><button role="tab" type="button" id="tab-sma" aria-controls="panel-sma" aria-selected="false" tabindex="-1">SMA</button></div>
{biaya('SMP','3.100.000','38.100.000','43.100.000',([],'Belum termasuk wisuda, outing luar Malang, perpisahan, overseas, dan murakkaz Al-Qur’an.'),1)}
{biaya('SMA','3.200.000','38.200.000','43.200.000',(['Potongan Rp6.000.000 bagi pendaftar dari SMP Al-Maahira, kuota terbatas.'],'Belum termasuk wisuda, outing luar Malang, perpisahan, overseas, murakkaz Al-Qur’an, tes TOEFL, bimbel, serta persiapan PTN dan PTLN.'),0)}
<p class="catatan">Biaya di atas adalah perkiraan dan dapat berubah. Untuk kepastian, hubungi admin: <a href="{wa('putra')}">Putra 0821-2209-0807</a> atau <a href="{wa('putri')}">Putri 0812-9103-6545</a>.</p></section>

<section class="beasiswa" id="beasiswa" data-nav="biaya"><div class="dua"><header><h2>Beasiswa penuh untuk santri berprestasi.</h2><p>Menanggung biaya penuh pendidikan, ditambah uang saku.</p></header><div>
<table><caption>Siapa yang bisa mendaftar</caption><tbody><tr><th scope="row">Penghafal Al-Qur’an</th><td>SMP 15 juz, SMA 20 juz</td></tr><tr><th scope="row">Juara OSN</th><td>Juara 1–3 tingkat nasional</td></tr><tr><th scope="row">Peringkat sekolah</th><td>Peringkat 1–3 di sekolah</td></tr></tbody></table>
<table><caption class="jadwal">Jadwal seleksi</caption><tbody><tr><th scope="row">21 Maret 2027</th><td>Pendaftaran online</td></tr><tr><th scope="row">28 Maret 2027</th><td>Pengumuman seleksi berkas</td></tr><tr><th scope="row">4 April 2027</th><td>Seleksi lisan</td></tr><tr><th scope="row">11 April 2027</th><td>Pengumuman penerima beasiswa</td></tr></tbody></table></div></div></section>

<section id="kontak" data-nav="kontak"><div class="kontak"><div><h2>Mari kenali Al-Maahira lebih dekat.</h2><p class="ket">Tanyakan kuota asrama, jadwal tes, atau rincian biaya resmi langsung ke admin lewat WhatsApp.</p><div class="nomor">{''.join(f'<a href="{wa(k)}"><span>{WA[k][0]}</span><b>{WA[k][1]}</b></a>' for k in WA)}</div><a class="tbl" href="https://al-maahiraiibs.sch.id/ppdb.html">Daftar online</a></div>{img('santri','Sekelompok santri putri berjalan sambil membaca di halaman kampus',1400,788)}</div></section>
</main>
<footer><div>{img('logo-gelap','Al-Maahira IIBS Malang, The School of Excellence',900,141)}</div><div><p>Jl. Raya Karanglo, Perumahan Tirtasani Royal Resort, Karangploso Wetan, Desa Kepuharjo, Kec. Karangploso, Kab. Malang, Jawa Timur</p><p><a href="https://www.google.com/maps/search/?api=1&amp;query=Al-Maahira%20IIBS%20Malang%20Karangploso">Buka di Google Maps</a><br><a href="mailto:info@al-maahiraiibs.sch.id">info@al-maahiraiibs.sch.id</a><br><a href="https://www.instagram.com/almaahiraiibsmlg/">Instagram</a> dan <a href="https://www.tiktok.com/@almaahiraiibsmlg">TikTok @almaahiraiibsmlg</a></p></div></footer>
<script>{(D/'skrip.js').read_text('utf8')}</script></body></html>'''
a,b=html.split('<main id="isi">');b,c=b.split('</main>')
b=re.sub(r'(>[^<]*)',lambda m:re.sub(r'\b(Al-Maahira|Al-Qur’an|As-Sunnah|BAN-S/M|08\d\d-\d{4}-\d{4})',r'<span class="utuh">\1</span>',m[1]),b)
html=a+'<main id="isi">'+b+'</main>'+c
ids=set(re.findall(r'id="([^"]+)"',html))|{'biaya-smp','biaya-sma'}
print('tautan rusak:',[x for x in re.findall(r'href="#([^"]+)"',html) if x not in ids])
(D.parent/'index.html').write_text(html,'utf8');print(len(html)//1024,'KB')
