import type { Metadata } from 'next';
import { BuyButton, DemoVideo, JamesPhoto } from './ChangesClient';

// The Kit Commerce checkout link. Every buy button uses this one value.
const CHECKOUT_URL = 'https://chordinated-guitar-academy.kit.com/products/chordinated-changes';

export const metadata: Metadata = {
  title: 'Chordinated Changes: Voice Leading 101 for Guitar',
  description:
    'Change chords without your hand jumping all over the neck. Four video lessons, a 21-page workbook and backing tracks. $37.',
  // Remove this robots line before launch day (Dec 10).
  robots: { index: false, follow: false },
};

const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Playfair+Display:wght@600;700&display=swap');
.ch-page{background:#0e0e0e;color:#f2efe8;font-family:'DM Sans',sans-serif;min-height:100vh;overflow-x:hidden}
.ch-wrap{max-width:680px;margin:0 auto;padding:0 20px}
.ch-header{padding:22px 20px 0;text-align:center;color:#c9a84c;font-size:13px;letter-spacing:.16em;text-transform:uppercase;animation:chDown .7s ease both}
.ch-hero{text-align:center;padding:34px 0 22px;animation:chUp .8s ease both}
.ch-hero h1{font-family:'Playfair Display',serif;font-size:34px;line-height:1.18;margin:0 0 14px;color:#f7f3e8}
.ch-sub{font-size:17px;color:#e8c97a;margin:0 0 8px}
.ch-sub2{font-size:16px;line-height:1.5;color:#d8d3c6;margin:0}
.ch-video{position:relative;width:100%;aspect-ratio:16/9;background:#000;border:2px solid #c9a84c;border-radius:10px;overflow:hidden;cursor:pointer;margin:6px 0 4px}
.ch-video video{width:100%;height:100%;object-fit:cover;display:block}
.ch-sound{display:block;margin:10px auto 0;background:transparent;color:#e8c97a;border:1px solid #c9a84c;border-radius:999px;padding:8px 16px;font:500 13px 'DM Sans',sans-serif;cursor:pointer}
.ch-cta-block{text-align:center;padding:22px 0 8px}
.ch-cta{display:inline-block;background:linear-gradient(135deg,#c9a84c,#e8c97a);color:#0e0e0e;font:700 18px 'DM Sans',sans-serif;text-decoration:none;padding:17px 34px;border-radius:8px;width:100%;max-width:380px;box-sizing:border-box}
.ch-micro{font-size:13px;color:#9a958a;margin:10px 0 0}
.ch-sec{padding:34px 0 6px}
.ch-sec h2{font-family:'Playfair Display',serif;font-size:26px;line-height:1.25;margin:0 0 16px;color:#e8c97a}
.ch-checks,.ch-inside{list-style:none;margin:0;padding:0}
.ch-checks li{position:relative;padding:0 0 14px 34px;font-size:17px;line-height:1.5}
.ch-checks li:before{content:'\\2713';position:absolute;left:0;top:0;width:24px;height:24px;border-radius:50%;background:#c9a84c;color:#0e0e0e;font-weight:700;text-align:center;line-height:24px;font-size:14px}
.ch-inside li{padding:13px 0;border-bottom:1px solid #2a2a2a;font-size:17px;line-height:1.45}
.ch-inside li:last-child{border-bottom:none}
.ch-bonus{margin-top:34px;border:1px solid #c9a84c;border-radius:12px;padding:22px 20px;background:#151515}
.ch-bonus h2{margin-top:0}
.ch-bonus-item{padding:12px 0}
.ch-bonus-item+.ch-bonus-item{border-top:1px solid #2a2a2a}
.ch-bonus-item h3{margin:0 0 4px;font-size:18px;color:#f7f3e8}
.ch-bonus-item p{margin:0;font-size:16px;line-height:1.5;color:#d8d3c6}
.ch-for p{font-size:17px;line-height:1.6;color:#d8d3c6;margin:0 0 12px}
.ch-for p.ch-lead{font-size:20px;color:#f7f3e8;line-height:1.45}
.ch-about{display:flex;gap:16px;align-items:center}
.ch-photo{width:96px;height:96px;border-radius:50%;object-fit:cover;object-position:38% 18%;border:2px solid #c9a84c;flex:none}
.ch-photo-fallback{display:flex;align-items:center;justify-content:center;background:#1c1c1c;color:#c9a84c;font:700 36px 'Playfair Display',serif}
.ch-about h3{margin:0 0 6px;font-size:18px;color:#f7f3e8}
.ch-about p{margin:0;font-size:16px;line-height:1.55;color:#d8d3c6}
.ch-gift{margin-top:16px;font-size:14px;line-height:1.55;color:#9a958a;max-width:440px;margin-left:auto;margin-right:auto}
.ch-gift strong{color:#e8c97a}
.ch-faq details{border-bottom:1px solid #2a2a2a;padding:14px 0}
.ch-faq summary{cursor:pointer;font-size:17px;font-weight:500;color:#f7f3e8;list-style:none;position:relative;padding-right:28px}
.ch-faq summary::-webkit-details-marker{display:none}
.ch-faq summary:after{content:'+';position:absolute;right:4px;top:0;color:#c9a84c;font-size:22px;line-height:1}
.ch-faq details[open] summary:after{content:'\\2212'}
.ch-faq details p{margin:10px 0 0;font-size:16px;line-height:1.6;color:#d8d3c6}
.ch-footer{text-align:center;color:#6f6b62;font-size:13px;padding:34px 20px 40px}
@keyframes chUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@keyframes chDown{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:none}}
@media(min-width:700px){.ch-hero h1{font-size:44px}.ch-sec h2{font-size:30px}}
`;

export default function ChangesPage() {
  return (
    <div className="ch-page">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <div className="ch-header">Chordinated Guitar Academy</div>

      <div className="ch-wrap">
        <section className="ch-hero">
          <h1>Understand how chords connect, not just where to put your fingers.</h1>
          <p className="ch-sub">Chordinated Changes: Voice Leading 101 for Guitar.</p>
          <p className="ch-sub2">Triads, inversions and the one rule behind every smooth chord change.</p>
        </section>

        <DemoVideo />

        <div className="ch-cta-block">
          <BuyButton href={CHECKOUT_URL} where="top" />
          <p className="ch-micro">Instant access. Yours for life.</p>
        </div>

        <section className="ch-sec">
          <h2>What you will be able to do</h2>
          <ul className="ch-checks">
            <li>Understand where every chord in a key comes from, and how they connect.</li>
            <li>Play all seven chords in a key on the top three strings.</li>
            <li>Use inversions to change chords with your hand barely moving.</li>
            <li>Play I IV V I smoothly on the low strings.</li>
            <li>Voice-lead I VI- II- V two ways, then comp and solo over it.</li>
          </ul>
        </section>

        <section className="ch-sec">
          <h2>What is inside</h2>
          <ul className="ch-inside">
            <li>4 video lessons (40 minutes)</li>
            <li>A 21-page workbook PDF</li>
            <li>Backing tracks at 60, 80 and 100 bpm</li>
            <li>15 minutes a day, with a 14-day plan</li>
          </ul>
        </section>

        <section className="ch-bonus">
          <h2>Two bonuses with every purchase</h2>
          <div className="ch-bonus-item">
            <h3>A free 30-minute playing review with James</h3>
            <p>Send me your playing and get specific fixes for your changes. Book within 30 days of purchase.</p>
          </div>
          <div className="ch-bonus-item">
            <h3>Credit toward Chordinated Guitar Academy</h3>
            <p>$200 off CGA Mentorship, or $37 back on CGA Studio. Valid for 30 days.</p>
          </div>
        </section>

        <section className="ch-sec ch-for">
          <h2>Who it is for</h2>
          <p className="ch-lead">
            Players who know their open and barre chords, but whose changes sound choppy and disconnected.
          </p>
          <p>Every chord sounds fine on its own. Strung together, they do not flow.</p>
          <p>Your hand leaps from shape to shape, and you feel it.</p>
          <p>You do not need more chords. You need to connect the ones you know.</p>
        </section>

        <section className="ch-sec">
          <h2>About James</h2>
          <div className="ch-about">
            <JamesPhoto />
            <div>
              <h3>Berklee graduate, 15+ years teaching</h3>
              <p>
                I teach adults to hear and understand what they play. Voice leading is the fastest way I know to make your chords sound like music.
              </p>
            </div>
          </div>
        </section>

        <div className="ch-cta-block" style={{ paddingTop: 34 }}>
          <BuyButton href={CHECKOUT_URL} where="bottom" />
          <p className="ch-micro">Instant access. Yours for life.</p>
          <p className="ch-gift">
            <strong>Buying as a gift?</strong> Buy it, then forward your receipt email. The course link inside works for whoever you send it to.
          </p>
        </div>

        <section className="ch-sec ch-faq">
          <h2>Questions</h2>
          <details>
            <summary>What level do I need?</summary>
            <p>You should know your open chords and a few barre chords, and be able to switch between them slowly. You do not need to read music or know any theory.</p>
          </details>
          <details>
            <summary>How long do I have access?</summary>
            <p>For life. Watch the lessons as often as you like. There is no subscription and nothing expires.</p>
          </details>
          <details>
            <summary>What if I am not in C?</summary>
            <p>The lessons use the key of C so the pattern is easy to see. The workbook shows you how to build the same shapes in any key.</p>
          </details>
          <details>
            <summary>How do I get the videos and files?</summary>
            <p>Right after checkout, Kit shows a thank you page with a Go to page button, and emails you a receipt with the same link. It opens your course page with all four lessons, the workbook and the backing tracks. There is nothing to log in to. Save that email.</p>
          </details>
          <details>
            <summary>How does the playing review work?</summary>
            <p>Your course page has a button to book a free 30-minute video session with me. Book within 30 days of purchase. You play, I listen, and I show you what to fix in your changes.</p>
          </details>
          <details>
            <summary>Can I give it as a gift?</summary>
            <p>Yes. Buy it, then forward your receipt email. The course link inside works for whoever you send it to.</p>
          </details>
        </section>
      </div>

      <div className="ch-footer">Chordinated Guitar Academy</div>
    </div>
  );
}
