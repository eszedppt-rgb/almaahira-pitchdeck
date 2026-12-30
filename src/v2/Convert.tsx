import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Check, Mail, MessageCircle, Minus, Plus, QrCode, Share2, Trophy, BookOpen, Medal } from 'lucide-react';
import { BEASISWA_JADWAL, BIAYA, BIAYA_KETENTUAN, FAQ_ITEMS, REGISTRATION_STEPS, SCHOOL_CONTACTS } from '../data/almaahiraData';
import { useChooserLink } from '../components/ContactChooser';
import { useSalesToolkit, buildShareWhatsAppUrl } from '../components/SalesToolkit';
import { daftarLinkProps, getSalesOverride, waLinkProps, type Channel } from '../utils/salesContact';
import { track } from '../utils/analytics';
import { Brand, NAV_LINKS } from './Top';
import { Eyebrow, Reveal, SectionHead, Words } from './ui';

const YEAR = new Date().getFullYear();

const rp = (n: number) => `Rp${n.toLocaleString('id-ID')}`;

export function Pricing() {
  const [jenjang, setJenjang] = useState<'smp' | 'sma'>('smp');
  const b = BIAYA[jenjang];
  const J = jenjang.toUpperCase();
  const total = b.baris.reduce((n, r) => n + r[2], 0);
  return (
    <section id="biaya" className="v-section v-section--tint">
      <div className="v-container">
        <SectionHead
          eyebrow="Rincian Biaya 2026/2027"
          title="Biaya yang jelas sejak awal."
          lead="Gelombang 1 (sampai kuota terpenuhi), berlaku untuk kelas putra dan putri."
        />
        <Reveal className="v-toggle">
          <div role="tablist" aria-label="Pilih jenjang">
            {(['smp', 'sma'] as const).map((j) => (
              <button
                key={j}
                type="button"
                role="tab"
                aria-selected={jenjang === j}
                className={jenjang === j ? 'is-active' : ''}
                onClick={() => setJenjang(j)}
                id={`biaya-tab-${j}`}
              >
                {jenjang === j && <motion.span layoutId="biaya-pill" className="v-toggle__pill" />}
                <span>{j.toUpperCase()}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="d-biaya">
          <Reveal className="v-card d-biaya__tabel">
            <table>
              <caption className="v-h4">Rincian biaya {J}</caption>
              <tbody>
                {b.baris.map(([nama, isi, n, ket]) => (
                  <tr key={nama}>
                    <th scope="row">
                      {nama}
                      {isi && <small>{isi}</small>}
                      <em>{ket}</em>
                    </th>
                    <td>{rp(n)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <Reveal delay={0.08} className="v-card v-card--dark d-biaya__total">
            <span className="v-chip v-chip--dark">{J} · Gelombang 1</span>
            <p className="d-biaya__angka">
              {rp(total)}
            </p>
            <p>Jumlah total, sudah termasuk SPP bulan pertama. Gelombang 2: {b.gelombang2}.</p>
            {b.potongan && <p className="d-biaya__potongan">{b.potongan}</p>}
            <a {...waLinkProps('putra', `biaya_${jenjang}`, `rincian biaya ${J}`)} className="v-btn v-btn--gold v-btn--block" id="biaya-wa-putra">
              Tanya Admin Putra <ArrowUpRight size={16} />
            </a>
            <a {...waLinkProps('putri', `biaya_${jenjang}`, `rincian biaya ${J}`)} className="v-btn v-btn--light v-btn--block" id="biaya-wa-putri">
              Tanya Admin Putri <ArrowUpRight size={16} />
            </a>
          </Reveal>
          <Reveal className="v-card d-biaya__info">
            <h3 className="v-h5">Yang perlu diketahui</h3>
            <ul className="v-checks">
              {BIAYA_KETENTUAN.map((f) => (
                <li key={f}><Check size={14} /> {f}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.06} className="v-card d-biaya__info">
            <h3 className="v-h5">Belum termasuk</h3>
            <ul className="v-checks v-checks--muted">
              {b.belum.map((f) => (
                <li key={f}><Plus size={14} /> {f}</li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal className="v-note">
          Biaya di atas adalah perkiraan dan dapat berubah. Untuk kepastian, silakan hubungi Admin PPDB Putra <span className="d-utuh">{SCHOOL_CONTACTS.putra.display}</span> atau Putri{' '}
          <span className="d-utuh">{SCHOOL_CONTACTS.putri.display}</span>.
        </Reveal>
      </div>
    </section>
  );
}

export function Scholarship() {
  const jadwal = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: jadwal, offset: ['start 85%', 'end 60%'] });
  return (
    <section id="beasiswa" className="v-section">
      <div className="v-container">
        <SectionHead
          eyebrow="Program Beasiswa"
          title="Beasiswa penuh untuk santri berprestasi."
          lead="Menanggung biaya penuh pendidikan, ditambah uang saku bagi penerima."
        />
        <div className="v-pricing">
          <Reveal as="article" className="v-card v-price d-bea">
            <Medal size={26} />
            <h3 className="v-h4">Juara OSN</h3>
            <p className="d-bea__besar">Juara 1–3</p>
            <p className="v-text">OSN tingkat nasional</p>
          </Reveal>
          <Reveal as="article" delay={0.07} className="v-card v-price v-price--featured d-bea">
            <BookOpen size={26} />
            <h3 className="v-h4">Tahfidz Al-Qur’an</h3>
            <p className="d-bea__besar">15 juz <small>SMP</small></p>
            <p className="d-bea__besar">20 juz <small>SMA</small></p>
          </Reveal>
          <Reveal as="article" delay={0.14} className="v-card v-price d-bea">
            <Trophy size={26} />
            <h3 className="v-h4">Akademik</h3>
            <p className="d-bea__besar">Peringkat 1–3</p>
            <p className="v-text">di sekolah</p>
          </Reveal>
        </div>
        <ol className="v-timeline d-bea__jadwal" ref={jadwal}>
          <motion.span className="v-timeline__line" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
          {BEASISWA_JADWAL.map((c, i) => (
            <Reveal as="li" key={c.tanggal} delay={i * 0.12} className="v-timeline__item">
              <span className="v-timeline__step">{String(i + 1).padStart(2, '0')}</span>
              <span className="v-timeline__label">{c.tanggal}</span>
              <h3 className="v-h4">{c.acara}</h3>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Steps() {
  const langkah = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: langkah, offset: ['start 85%', 'end 55%'] });
  const garis = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section id="daftar" className="v-section">
      <div className="v-container">
        <SectionHead
          eyebrow="Cara Daftar"
          title="Empat langkah menuju Al-Maahira."
          lead="Proses yang sederhana — bisa dilakukan dari mana saja, termasuk tes masuk secara online."
        />
        <ol className="v-steps" ref={langkah}>
          <motion.span className="v-steps__line" style={{ scaleX: garis }} aria-hidden="true" />
          {REGISTRATION_STEPS.map((s, i) => (
            <Reveal as="li" key={s.number} delay={i * 0.12} className="v-card v-step">
              <motion.span
                className="v-step__num"
                initial={{ scale: 0, rotate: -20 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 260, damping: 15, delay: 0.25 + i * 0.12 }}
              >
                {s.number}
              </motion.span>
              <h3 className="v-h4">{s.title}</h3>
              <p className="v-text">{s.summary}</p>
              <p className="v-step__note">{s.note}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="v-center">
          <a {...daftarLinkProps('steps')} className="v-btn v-btn--primary" id="steps-cta-daftar">
            Mulai daftar online <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  return (
    <section id="faq" className="v-section v-section--tint">
      <div className="v-container v-faq">
        <SectionHead
          align="left"
          eyebrow="FAQ Orang Tua"
          title="Pertanyaan yang sering diajukan."
          lead="Belum menemukan jawabannya? Admin PPDB siap membantu lewat WhatsApp."
        />
        <div className="v-faq__list">
          {FAQ_ITEMS.map((f) => {
            const isOpen = open === f.id;
            return (
              <div key={f.id} className={`v-faq__item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${f.id}`}
                  onClick={() => {
                    setOpen(isOpen ? null : f.id);
                    if (!isOpen) track('faq_open', { id: f.id });
                  }}
                  id={`faq-btn-${f.id}`}
                >
                  <span>{f.question}</span>
                  <span className="v-faq__icon">{isOpen ? <Minus size={16} /> : <Plus size={16} />}</span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${f.id}`}
                      className="v-faq__answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p>{f.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ContactAndFooter() {
  const chooserLink = useChooserLink();
  // cahaya latar CTA membesar & naik mengikuti scroll (seperti penutup Payflux)
  const cta = useRef<HTMLDivElement>(null);
  const { scrollYProgress: ctaP } = useScroll({ target: cta, offset: ['start end', 'center center'] });
  const glowScale = useTransform(ctaP, [0, 1], [0.6, 1.15]);
  const glowOpacity = useTransform(ctaP, [0, 1], [0.2, 1]);
  const { openToolkit } = useSalesToolkit();
  const sales = getSalesOverride();
  const shareUrl =
    typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}${window.location.search}` : SCHOOL_CONTACTS.website;

  const contacts: { channel: Channel; title: string; desc: string }[] = [
    { channel: 'putra', title: SCHOOL_CONTACTS.putra.label, desc: SCHOOL_CONTACTS.putra.display },
    { channel: 'putri', title: SCHOOL_CONTACTS.putri.label, desc: SCHOOL_CONTACTS.putri.display },
    { channel: 'mahadaly', title: SCHOOL_CONTACTS.mahadaly.label, desc: SCHOOL_CONTACTS.mahadaly.display },
  ];

  return (
    <>
      <section id="kontak" className="v-section v-cta-wrap prefooter">
        <div className="v-container">
          <div ref={cta}>
          <Reveal className="v-cta" y={80} scale={0.96}>
            <motion.span className="v-cta__glow" style={{ scale: glowScale, opacity: glowOpacity }} aria-hidden="true" />
            <Eyebrow tone="light">Contact Person</Eyebrow>
            <h2 className="v-h2">
              <Words text="Siapkan masa depan ananda mulai hari ini." delay={0.15} />
            </h2>
            <p className="v-lead">
              {sales.name
                ? `Konsultasi langsung bersama ${sales.name} — jawaban cepat seputar kuota, tes, dan biaya.`
                : 'Tanyakan kuota asrama, jadwal tes, dan rincian biaya resmi langsung ke Admin PPDB.'}
            </p>
            <div className="v-cta__btns">
              <a {...daftarLinkProps('final_cta')} className="v-btn v-btn--gold" id="final-cta-daftar">
                Daftar Online <ArrowUpRight size={16} />
              </a>
              <a {...chooserLink('final_cta', 'informasi PPDB')} className="v-btn v-btn--light" id="final-cta-wa">
                <MessageCircle size={16} /> Chat Admin PPDB
              </a>
            </div>
            <div className="v-contacts">
              {contacts.map((c) => (
                <a key={c.channel} {...waLinkProps(c.channel, 'contact_card')} className="v-contact" id={`prefooter-wa-${c.channel}`}>
                  <span className="v-contact__title">{c.title}</span>
                  <span className="v-contact__desc">{c.desc}</span>
                  <ArrowUpRight size={16} className="v-contact__icon" />
                </a>
              ))}
              <a href={`mailto:${SCHOOL_CONTACTS.email}`} className="v-contact">
                <span className="v-contact__title">Email resmi</span>
                <span className="v-contact__desc">{SCHOOL_CONTACTS.email}</span>
                <Mail size={16} className="v-contact__icon" />
              </a>
            </div>
          </Reveal>
          </div>
        </div>
      </section>

      <footer className="v-footer">
        <div className="v-container v-footer__grid">
          <div className="v-footer__brand">
            <Brand light />
            <p>{SCHOOL_CONTACTS.address}</p>
            <div className="v-footer__tools">
              <a
                href={buildShareWhatsAppUrl(shareUrl, sales.name)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('share_whatsapp', { section: 'footer' })}
                className="v-btn v-btn--outline-light v-btn--sm"
                id="footer-share-wa"
              >
                <Share2 size={14} /> Bagikan brosur
              </a>
              <button type="button" onClick={() => openToolkit('qr')} className="v-btn v-btn--outline-light v-btn--sm" id="footer-open-toolkit">
                <QrCode size={14} /> Link &amp; QR sales
              </button>
            </div>
          </div>
          <div>
            <h3 className="v-footer__title">Jelajahi</h3>
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="v-footer__title">Kanal resmi</h3>
            <ul>
              {SCHOOL_CONTACTS.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.label} · {s.handle}
                  </a>
                </li>
              ))}
              <li>
                <a href={SCHOOL_CONTACTS.website} target="_blank" rel="noopener noreferrer">
                  al-maahiraiibs.sch.id
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="v-container v-footer__bottom">
          <span>© {YEAR} Al-Maahira International Islamic Boarding School Malang</span>
          <span>The School of Excellence</span>
        </div>
      </footer>
    </>
  );
}
