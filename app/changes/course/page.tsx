import type { Metadata } from 'next';
import PurchaseEvent from './PurchaseEvent';

export const metadata: Metadata = {
  title: 'Chordinated Changes: Your Course',
  robots: { index: false, follow: false },
};

const lessons = [
  { n: 1, title: 'Triads in One Key', length: '10:39', id: 'cF_EH9Ys6S0' },
  { n: 2, title: 'Inversions and V to I', length: '8:01', id: 'Yx64iJbObDk' },
  { n: 3, title: 'I IV V I on a Second String Set', length: '13:12', id: '8IdmxEBxJIg' },
  { n: 4, title: 'Put It in a Different Progression', length: '8:01', id: 'UEpDjALvPT8' },
];

const EMAIL = 'hello@chordinatedguitaracademy.com';

const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Playfair+Display:wght@600;700&display=swap');
.cs-page{background:#0e0e0e;color:#f2efe8;font-family:'DM Sans',sans-serif;min-height:100vh;overflow-x:hidden}
.cs-wrap{max-width:720px;margin:0 auto;padding:0 20px 20px}
.cs-header{padding:22px 20px 0;text-align:center;color:#c9a84c;font-size:13px;letter-spacing:.16em;text-transform:uppercase}
.cs-hero{text-align:center;padding:30px 0 10px;animation:csUp .8s ease both}
.cs-hero h1{font-family:'Playfair Display',serif;font-size:34px;line-height:1.18;margin:0 0 14px;color:#f7f3e8}
.cs-hero p{font-size:18px;line-height:1.5;color:#e8c97a;margin:0}
.cs-downloads{display:grid;grid-template-columns:1fr;gap:10px;margin:26px 0 8px}
.cs-btn{display:block;text-align:center;text-decoration:none;font:700 16px 'DM Sans',sans-serif;padding:15px 18px;border-radius:8px;box-sizing:border-box}
.cs-btn-gold{background:linear-gradient(135deg,#c9a84c,#e8c97a);color:#0e0e0e}
.cs-btn-line{border:1px solid #c9a84c;color:#e8c97a;background:#151515}
.cs-tracks{display:grid;grid-template-columns:1fr;gap:10px}
.cs-sec{padding:30px 0 0}
.cs-lesson h2{font-family:'Playfair Display',serif;font-size:22px;line-height:1.25;margin:0 0 10px;color:#e8c97a}
.cs-lesson h2 span{font-family:'DM Sans',sans-serif;font-size:14px;color:#9a958a;font-weight:400;margin-left:8px}
.cs-frame{position:relative;width:100%;aspect-ratio:16/9;border:2px solid #c9a84c;border-radius:10px;overflow:hidden;background:#000}
.cs-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.cs-box{margin-top:34px;border:1px solid #c9a84c;border-radius:12px;padding:20px;background:#151515}
.cs-box h2{font-family:'Playfair Display',serif;font-size:22px;margin:0 0 8px;color:#e8c97a}
.cs-box p{margin:0 0 14px;font-size:16px;line-height:1.55;color:#d8d3c6}
.cs-box p:last-child{margin-bottom:0}
.cs-box a.cs-link{color:#e8c97a}
.cs-footer{text-align:center;color:#9a958a;font-size:14px;padding:34px 20px 44px}
.cs-footer a{color:#e8c97a}
@keyframes csUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@media(min-width:700px){.cs-hero h1{font-size:42px}.cs-tracks{grid-template-columns:repeat(3,1fr)}}
`;

export default function CoursePage() {
  return (
    <div className="cs-page">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <PurchaseEvent />

      <div className="cs-header">Chordinated Guitar Academy</div>

      <div className="cs-wrap">
        <section className="cs-hero">
          <h1>Welcome to Chordinated Changes.</h1>
          <p>Start with Lesson 1, and follow the 14-day plan on page 12 of the workbook.</p>
        </section>

        <div className="cs-downloads">
          <a
            className="cs-btn cs-btn-gold"
            href="/changes/Chordinated-Changes-Workbook.pdf"
            download
          >
            Download the workbook (PDF)
          </a>
          <div className="cs-tracks">
            <a className="cs-btn cs-btn-line" href="/changes/Chordinated-Changes-Backing-60bpm.mp3" download>
              Backing track: 60 bpm
            </a>
            <a className="cs-btn cs-btn-line" href="/changes/Chordinated-Changes-Backing-80bpm.mp3" download>
              Backing track: 80 bpm
            </a>
            <a className="cs-btn cs-btn-line" href="/changes/Chordinated-Changes-Backing-100bpm.mp3" download>
              Backing track: 100 bpm
            </a>
          </div>
        </div>

        {lessons.map((l) => (
          <section className="cs-sec cs-lesson" key={l.n}>
            <h2>
              Lesson {l.n}: {l.title}
              <span>({l.length})</span>
            </h2>
            <div className="cs-frame">
              <iframe
                src={`https://www.youtube.com/embed/${l.id}?rel=0`}
                title={`Lesson ${l.n}: ${l.title}`}
                loading="lazy"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
              />
            </div>
          </section>
        ))}

        <section className="cs-box">
          <h2>Your free 30-minute playing review</h2>
          <p>Book within 30 days of purchase:</p>
          <a
            className="cs-btn cs-btn-gold"
            href="https://calendly.com/chordinated/30min"
            target="_blank"
            rel="noopener noreferrer"
          >
            Book your playing review
          </a>
        </section>

        <section className="cs-box">
          <h2>Your Academy credit</h2>
          <p>$200 off CGA Mentorship, or $37 back on CGA Studio, valid 30 days.</p>
          <p>
            To use it, mention it on your playing review or email{' '}
            <a className="cs-link" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            .
          </p>
        </section>
      </div>

      <div className="cs-footer">
        Questions? <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </div>
    </div>
  );
}
