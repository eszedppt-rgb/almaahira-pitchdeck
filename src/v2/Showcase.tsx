import { ArrowUpRight, Globe2, MapPin, Navigation, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  ACHIEVEMENTS,
  ALUMNI_STATS,
  ALUMNI_UNIVERSITIES,
  SCHOOL_CONTACTS,
  STUDENTS,
  STUDENT_REGIONS,
  TKA_ISTIMEWA,
  TKA_PERINGKAT,
} from '../data/almaahiraData';
import { FOTO } from '../assets/images';
import { Reveal, SectionHead, Words } from './ui';
import { PetaSebaran } from './PetaSebaran';
import { PetaKampus } from './PetaKampus';
import { OrbitKampus } from './OrbitKampus';
import { CountText, CountUp } from './CountUp';

const OVERSEAS = [
  { id: 'overseas', label: 'Overseas', lokasi: 'Asia · Europe · Egypt · China', judul: 'Program immersion & Global Entrepreneurship', teks: 'Mengasah bahasa asing, kemandirian, dan wawasan global langsung di berbagai negara.', foto: '', alt: '' },
  { id: 'umroh', label: 'Spiritual & internasional', lokasi: 'Umroh, TOEFL ITP & beasiswa', judul: 'Perjalanan umroh santri & kelas Takhasus', teks: 'Dipadukan TOEFL / TOEFL ITP Preparation Test serta persiapan beasiswa studi luar negeri (SMA).', foto: FOTO.umroh, alt: 'Rombongan umroh Al-Maahira Tour & Travel' },
  { id: 'visit', label: 'Outing & Industry Visit', lokasi: 'Universitas & industri', judul: 'University Visit & Mega Camp', teks: 'Kunjungan ke universitas ternama, Industry Visit, dan Mega Camp untuk membangun motivasi karier.', foto: FOTO.kunjungan, alt: 'Rombongan santri SMA di Universitas Diponegoro' },
];

export function Overseas() {
  return (
    <section id="overseas" className="v-section">
      <div className="v-container">
        <SectionHead
          eyebrow="Outing & Overseas Program"
          title="Belajar langsung dari dunia nyata."
          lead="Wawasan global yang melampaui ruang kelas, dari kampus ternama Indonesia hingga mancanegara."
        />
        <div className="v-overseas">
          {OVERSEAS.map((o, i) => (
            <Reveal as="article" key={o.id} delay={i * 0.07} className="v-card v-overseas__item">
              <div className="v-overseas__img">
                {o.foto ? (
                  <img src={o.foto} alt={o.alt} loading="lazy" />
                ) : (
                  <div className="d-globe" aria-hidden="true">
                    <Globe2 size={150} strokeWidth={0.7} />
                  </div>
                )}
                <span className="v-overseas__date">{o.label}</span>
              </div>
              <div className="v-overseas__body">
                <p className="v-overseas__loc">
                  <MapPin size={14} /> {o.lokasi}
                </p>
                <h3 className="v-h4">{o.judul}</h3>
                <p className="v-text">{o.teks}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function AchCard({ a, hidden }: { a: (typeof ACHIEVEMENTS)[number]; hidden: boolean }) {
  return (
    <article className="v-ach" aria-hidden={hidden}>
      <div className="v-ach__top">
        <span className="v-ach__icon">
          <Trophy size={16} />
        </span>
        <span className="v-ach__year">{a.year}</span>
      </div>
      <p className="v-ach__metric">
        {a.metric}
      </p>
      <h3 className="v-ach__title">{a.caption}</h3>
      <p className="v-ach__detail">{a.detail}</p>
    </article>
  );
}

export function Achievements() {
  // dua baris berjalan berlawanan arah (seperti testimoni Payflux); tiap baris diulang 4× agar mulus
  const tengah = Math.ceil(ACHIEVEMENTS.length / 2);
  const baris = [ACHIEVEMENTS.slice(0, tengah), ACHIEVEMENTS.slice(tengah)];
  return (
    <section id="prestasi" className="v-section v-section--dark">
      <div className="v-container">
        <SectionHead
          tone="light"
          eyebrow="Prestasi Akademik & Non-Akademik"
          title={
            <>
              <Words text="Dari olimpiade nasional hingga panggung" delay={0.08} />{' '}
              <span className="v-mark v-mark--gold">
                <Words text="57 negara." delay={0.08 + 5 * 0.045} />
              </span>
            </>
          }
          lead="2.057 medali dalam 3 semester terakhir, tingkat nasional hingga internasional."
        />
      </div>
      <Reveal className="v-marquee-rows" y={60}>
        {baris.map((row, r) => (
          <div key={r} className={`v-marquee ${r === 1 ? 'v-marquee--rev' : ''}`} aria-label={r === 0 ? 'Daftar prestasi' : undefined}>
            <div className="v-marquee__track">
              {[0, 1, 2, 3].flatMap((k) => row.map((a) => <AchCard key={`${a.id}-${k}`} a={a} hidden={k > 0} />))}
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

/** Bagian baru: hasil TKA SMA 2026 dalam kartu bento. */
export function Tka() {
  return (
    <section id="tka" className="v-section v-section--tint">
      <div className="v-container">
        <SectionHead
          eyebrow="Prestasi TKA SMA 2026"
          title="Tiga besar di semua peringkat TKA."
          lead="Dari 73 SMA dan 9.291 siswa di Kabupaten Malang yang datanya tersedia."
        />
        <div className="d-tka">
          <Reveal className="v-card v-card--dark d-tka__utama">
            <span className="v-chip v-chip--dark">Peringkat 1, seri dengan satu sekolah lain</span>
            <p className="d-tka__47">
              <CountUp to={47} />
            </p>
            <h3 className="v-h3">nilai sempurna 800</h3>
            <p>Diraih 44 dari 197 siswa peserta (22,3%).</p>
            <ul>
              {([['Bahasa Inggris', 44], ['Matematika', 2], ['Fisika', 1]] as const).map(([m, n]) => (
                <li key={m}>
                  {m} <strong>{n}</strong>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="v-card d-tka__tabel">
            <h3 className="v-h4">Rata-rata nilai Al-Maahira</h3>
            <table>
              <thead>
                <tr>
                  <th scope="col">Mapel</th>
                  <th scope="col">Al-Maahira</th>
                  <th scope="col" className="d-lebar">73 SMA</th>
                  <th scope="col">Selisih</th>
                  <th scope="col">Peringkat</th>
                </tr>
              </thead>
              <tbody>
                {TKA_PERINGKAT.map((t) => (
                  <tr key={t.mapel}>
                    <th scope="row">{t.mapel}</th>
                    <td><strong>{t.kita}</strong></td>
                    <td className="d-lebar">{t.rerata}</td>
                    <td>{t.selisih}</td>
                    <td><span className="v-tag v-tag--gold">ke-{t.ke}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="d-sumber">Rata-rata 73 SMA = rata-rata seluruh siswa. Sumber: DKHTKA, dicetak 25 Desember 2026.</p>
          </Reveal>
          <Reveal delay={0.12} className="v-card d-tka__istimewa">
            <div>
              <p className="v-dist__big">
                <CountUp to={218} />
              </p>
              <h3 className="v-h4">predikat Istimewa dari 12 mapel</h3>
              <p className="v-text">Satu siswa bisa meraih Istimewa di lebih dari satu mapel.</p>
              <p className="v-text">Nilai tertinggi mapel lain: Biologi 798,27 · Bahasa Indonesia 793,67 · Kimia 792,31.</p>
            </div>
            <ol>
              {TKA_ISTIMEWA.map(([m, n], i) => (
                <li key={m}>
                  <span>{m}</span>
                  <span className="v-peta__bar">
                    <motion.span
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(n / 123) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </span>
                  <strong><CountUp to={n} /></strong>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Alumni() {
  const unis = [...ALUMNI_UNIVERSITIES, ...ALUMNI_UNIVERSITIES];
  return (
    <section id="alumni" className="v-section">
      <div className="v-container">
        <SectionHead
          eyebrow="Profile Alumni PTN & PTLN"
          title="Lulusan yang diterima di kampus impian."
          lead="Lulusan SMA Al-Maahira menembus universitas terbaik dalam negeri dan kampus ternama dunia."
        />
        <div className="v-alumni">
          {ALUMNI_STATS.map((b, i) => (
            <Reveal as="article" key={b.id} delay={i * 0.07} className={`v-card v-alumni__item ${i === 1 ? 'is-featured' : ''}`}>
              <div className="v-alumni__head">
                <span className="v-chip">{b.chip}</span>
              </div>
              <p className="v-alumni__stat"><CountText text={b.stat} /></p>
              <h3 className="v-h4">{b.judul}</h3>
              <p className="v-text">{b.teks}</p>
              <p className="v-alumni__unis">{b.kampus}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="v-orbit-wrap" y={60}>
          <OrbitKampus />
        </Reveal>
        <Reveal className="v-kampus-wrap">
          <PetaKampus />
        </Reveal>
      </div>
      <div className="v-logos" aria-label="Kampus tujuan alumni">
        <div className="v-logos__track">
          {unis.map((u, i) => (
            <span key={`${u}-${i}`} aria-hidden={i >= ALUMNI_UNIVERSITIES.length}>
              {u}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Distribution() {
  const total = STUDENTS.reduce((n, r) => n + r.total, 0);
  return (
    <section id="sebaran" className="v-section v-section--tint">
      <div className="v-container">
        <SectionHead
          eyebrow="Sebaran Santri"
          title="Satu asrama, keluarga dari seluruh Nusantara."
          lead="Pendaftar datang dari 34 provinsi dan 6 negara. Jumlah santri aktif tahun ajaran 2026/2027."
        />
        <Reveal className="v-peta-wrap">
          <PetaSebaran />
        </Reveal>
        <div className="v-dist">
          <Reveal className="v-card v-dist__total">
            <span className="v-dist__big"><CountUp to={total} /></span>
            <span className="v-text">santri aktif SMP &amp; SMA</span>
            <div className="v-dist__bar" role="img" aria-label={`SMP ${STUDENTS[0].total}, SMA ${STUDENTS[1].total}`}>
              <span style={{ width: `${(STUDENTS[0].total / total) * 100}%` }} className="is-putra" />
              <span style={{ width: `${(STUDENTS[1].total / total) * 100}%` }} className="is-putri" />
            </div>
            <div className="v-dist__legend">
              <span><i className="is-putra" /> SMP <CountUp to={STUDENTS[0].total} /></span>
              <span><i className="is-putri" /> SMA <CountUp to={STUDENTS[1].total} /></span>
            </div>
          </Reveal>
          {STUDENTS.map((r, i) => (
            <Reveal key={r.unit} delay={0.06 * (i + 1)} className="v-card v-dist__unit">
              <span className="v-chip">{r.unit} Al-Maahira</span>
              <span className="v-dist__num"><CountUp to={r.total} /></span>
              <ul className="d-kelas">
                {r.kelas.map((k) => (
                  <li key={k.nama}>
                    <span>{k.nama}<small>{k.ket}</small></span>
                    <strong><CountUp to={k.n} /></strong>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
          <Reveal delay={0.2} className="v-card v-dist__regions">
            <h3 className="v-h5">Asal daerah santri</h3>
            <div className="v-dist__chips">
              {STUDENT_REGIONS.map((d) => (
                <span key={d} className="v-chip"><MapPin size={12} /> {d}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const FASILITAS = [
  { id: 'kelas', nama: 'Kelas & Laboratorium', stat: 'AC + LCD', teks: 'Ruang kelas AC + LCD dan laboratorium lengkap.', foto: FOTO.kelas },
  { id: 'suite', nama: 'Suite Room', stat: '10 santri per kamar', teks: 'Kamar suite ber-AC dengan akses lift di tiap gedung.', foto: FOTO.suite },
  { id: 'kafe', nama: 'Mohiru Cafe & Library', stat: 'Area santri', teks: 'Kafe kampus, perpustakaan, minimart & Sewing Room.', foto: FOTO.kafe },
  { id: 'klinik', nama: 'Medical & Dental Care', stat: 'Klinik AMC', teks: 'AMC, Dental Care, Fitness Center, panahan & armada travel.', foto: FOTO.klinik },
];

export function Facilities() {
  const mapsQuery = encodeURIComponent('Al-Maahira IIBS Malang Karangploso');
  return (
    <section id="fasilitas" className="v-section">
      <div className="v-container">
        <SectionHead
          eyebrow="Fasilitas"
          title="Kampus nyaman yang dirancang untuk fokus belajar."
          lead="Gedung ber-lift, kelas AC + LCD, laboratorium, hingga klinik, di kawasan sejuk Karangploso, Malang."
        />
        <div className="v-facilities">
          {FASILITAS.map((f, i) => (
            <Reveal as="article" key={f.id} delay={i * 0.06} className={`v-card v-fac v-fac--${i + 1}`}>
              <img src={f.foto} alt={f.nama} loading="lazy" />
              <div className="v-fac__overlay">
                <span className="v-chip v-chip--glass">{f.stat}</span>
                <h3 className="v-h4">{f.nama}</h3>
                <p>{f.teks}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div id="lokasi" className="v-location">
          <Reveal className="v-card v-location__info">
            <span className="v-chip">
              <Navigation size={12} /> {SCHOOL_CONTACTS.accessNote}
            </span>
            <h3 className="v-h4">Lokasi kampus</h3>
            <p className="v-text">{SCHOOL_CONTACTS.address}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="v-btn v-btn--ghost v-btn--sm"
              id="campus-maps-link"
            >
              Buka di Google Maps <ArrowUpRight size={14} />
            </a>
          </Reveal>
          <Reveal delay={0.08} className="v-card v-location__map">
            <iframe
              title="Peta lokasi Al-Maahira IIBS Malang"
              src={`https://maps.google.com/maps?q=${mapsQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
