import type { Metadata, Viewport } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Drawing from '@/components/instrument/Drawing';
import Logo from '@/components/instrument/Logo';
import ScrollEffects from '@/components/instrument/ScrollEffects';
import SocialLinks from '@/components/SocialLinks';
import WaitlistForm from '@/components/WaitlistForm';
import { SITE, TEAM, roleText } from '@/lib/site';
import { getWaitingCount, waitingText } from '@/lib/waitlist';

// The page is rebuilt at most once a minute, and straight away when someone joins or is removed,
// so the number of people waiting stays up to date.
export const revalidate = 60;

export const metadata: Metadata = {
  title: { absolute: 'SWAARA · Put a page down. Hear it read.' },
  description:
    'SWAARA is a phone app and a stand that read printed pages aloud in Sinhala and English for blind people in Sri Lanka.',
  alternates: { canonical: '/' },
  icons: {
    icon: [{ url: '/favicon-swaara.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'SWAARA · Put a page down. Hear it read.',
    description:
      'SWAARA is a phone app and a stand that read printed pages aloud in Sinhala and English for blind people in Sri Lanka.',
    images: [
      {
        url: '/og-home.png',
        width: 1200,
        height: 630,
        alt: 'The SWAARA home page: a drawing of the tabletop reader beside the headline Put a page down. Hear it read.',
      },
    ],
  },
  twitter: { card: 'summary_large_image', images: ['/og-home.png'] },
};

export const viewport: Viewport = {
  themeColor: '#D8D9D4',
  width: 'device-width',
  initialScale: 1,
};

export default async function Home() {
  const waiting = waitingText(await getWaitingCount());

  return (
    <>
      <a className="skip" href="#top">
        Skip to content
      </a>
      <nav aria-label="Main">
        <div className="i-wrap">
          <a className="brand" href="#top" aria-label="SWAARA home">
            <Logo />
          </a>
          <div className="nl">
            <a href="#problem">Why</a>
            <a href="#how">How it works</a>
            <a href="#range">Products</a>
            <a href="#progress">Progress</a>
            <a href="#team">Team</a>
            <a href="#join">Waitlist</a>
            <a className="dot" href="#progress">
              Prototype, 2026
            </a>
          </div>
        </div>
      </nav>

      <main id="top">
        <div className="i-wrap i-hero">
          <div>
            <span className="lbl">A reading aid for blind people in Sri Lanka</span>
            <h1>Put a page down. Hear it read.</h1>
            <p className="sub">
              SWAARA is a phone app and a stand. It finds the page, tells you how to line it up, then reads it aloud in
              Sinhala or English.
            </p>
            <div className="cta">
              <a className="i-btn" href="#how">
                See how it works
              </a>
              <a className="i-btn g" href="#progress">
                Follow the build
              </a>
            </div>
          </div>
          <div>
            <Drawing id="heroStand" />
          </div>
        </div>

        <div className="i-wrap" style={{ marginTop: '20px' }}>
          <div className="i-grid i-g4 rv">
            <div className="cell">
              <span className="lbl">Languages</span>
              <div className="v">
                Sinhala
                <br />
                English
              </div>
            </div>
            <div className="cell">
              <span className="lbl">Reads</span>
              <div className="v">
                Letters, bills,
                <br />
                books, labels
              </div>
            </div>
            <div className="cell">
              <span className="lbl">Works offline</span>
              <div className="v">
                English reading,
                <br />
                finding objects
              </div>
            </div>
            <div className="cell">
              <span className="lbl">First version</span>
              <div className="v">
                January
                <br />
                2027
              </div>
            </div>
          </div>
        </div>

        <section id="problem">
          <div className="i-wrap">
            <div className="head rv">
              <div>
                <span className="lbl">Why SWAARA</span>
                <h2 style={{ marginTop: '18px', maxWidth: '760px' }}>You can't photograph a page you can't see.</h2>
              </div>
              <p className="sub">
                Reading apps need the whole page in the picture. SWAARA holds the camera still and talks you through the
                rest.
              </p>
            </div>
            <div className="two">
              <div className="rv">
                <Drawing id="frameCutOff" />
                <p className="cap">
                  A normal camera app<span>Half the page is cut off. Try again.</span>
                </p>
              </div>
              <div className="rv">
                <Drawing id="frameFound" />
                <p className="cap">
                  With SWAARA<span>“Move the page up. Hold still.” Then it reads.</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="how">
          <div className="i-wrap">
            <div className="head rv">
              <div>
                <span className="lbl">How it works</span>
                <h2 style={{ marginTop: '18px' }}>Three steps. No screen needed.</h2>
              </div>
              <p className="sub">Everything happens by voice and touch. The phone speaks every step.</p>
            </div>
            <div className="steps">
              <div className="step rv">
                <div className="n">
                  <span>01</span>
                  <span>Place</span>
                </div>
                <Drawing id="step1" />
                <p className="cap">
                  Put the page on the plate<span>Any letter, bill or book page.</span>
                </p>
              </div>
              <div className="step rv">
                <div className="n">
                  <span>02</span>
                  <span>Line up</span>
                </div>
                <Drawing id="step2" />
                <p className="cap">
                  SWAARA tells you how to move it<span>Short spoken directions until the page fits.</span>
                </p>
              </div>
              <div className="step rv">
                <div className="n">
                  <span>03</span>
                  <span>Listen</span>
                </div>
                <Drawing id="step3" />
                <p className="cap">
                  It reads the page aloud<span>Tap to pause, tap again to go on.</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="range">
          <div className="i-wrap">
            <div className="explode">
              <div className="rv">
                <span className="lbl">01 / Tabletop reader</span>
                <h2 style={{ marginTop: '18px' }}>A stand, a plate and the phone you already own.</h2>
                <p className="sub" style={{ marginTop: '22px' }}>
                  The stand holds the phone still over the page, so the camera always sees the whole sheet. Lift the
                  phone off and the same app works in your hand.
                </p>
                <p className="lbl" style={{ marginTop: '26px' }}>
                  Scroll to take it apart ↓
                </p>
              </div>
              <div className="ex">
                <Drawing id="standExploded" />
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="i-wrap">
            <div className="head rv">
              <div>
                <span className="lbl">02 / Phone app</span>
                <h2 style={{ marginTop: '18px' }}>Read. Find. Describe.</h2>
              </div>
              <p className="sub">The app works on its own too, held in your hand.</p>
            </div>
            <div className="modes">
              <div className="rv">
                <Drawing id="modeRead" />
                <p className="cap">
                  Read<span>Letters, labels and books, read aloud.</span>
                </p>
              </div>
              <div className="rv">
                <Drawing id="modeFind" />
                <p className="cap">
                  Find<span>Point at a shelf. It says where the thing is and buzzes faster as you get close.</span>
                </p>
              </div>
              <div className="rv">
                <Drawing id="modeDescribe" />
                <p className="cap">
                  Describe<span>Hear a short description of the room around you.</span>
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="languages">
          <div className="i-wrap">
            <div className="head rv">
              <div>
                <span className="lbl">Languages</span>
                <h2 style={{ marginTop: '18px' }}>Made for Sri Lanka.</h2>
              </div>
              <p className="sub">
                Most reading apps skip Sinhala. SWAARA reads both, and we're testing Sinhala voices with blind
                listeners.
              </p>
            </div>
            <div className="lang rv">
              <div>
                <span className="lbl">Sinhala</span>
                <div className="big si">සිංහල</div>
              </div>
              <div>
                <span className="lbl">English</span>
                <div className="big">English</div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="i-wrap">
            <div className="head rv">
              <div>
                <span className="lbl">Privacy</span>
                <h2 style={{ marginTop: '18px' }}>Your letters stay yours.</h2>
              </div>
            </div>
            <div className="i-grid g3 rv" style={{ marginTop: '50px' }}>
              <div className="cell">
                <span className="lbl">On the phone</span>
                <div className="v">English pages are read on the phone itself.</div>
              </div>
              <div className="cell">
                <span className="lbl">Before it leaves</span>
                <div className="v">The app tells you before a page goes online.</div>
              </div>
              <div className="cell">
                <span className="lbl">Our server</span>
                <div className="v">Pages are read, then forgotten. Nothing is kept.</div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="i-wrap">
            <div className="head rv">
              <div>
                <span className="lbl">The range</span>
                <h2 style={{ marginTop: '18px' }}>One app, three ways to use it.</h2>
              </div>
            </div>
            <div className="shelf rv">
              <div>
                <Drawing id="standMini" />
              </div>
              <div>
                <Drawing id="rangePhone" />
              </div>
              <div>
                <Drawing id="rangeLaptop" />
              </div>
            </div>
            <div className="names rv">
              <div>
                <span className="lbl">A / building now</span>
                <h3>Tabletop reader</h3>
                <p>Phone on a stand over the page.</p>
              </div>
              <div>
                <span className="lbl">B / building now</span>
                <h3>Phone app</h3>
                <p>Read, find and describe, in your hand.</p>
              </div>
              <div>
                <span className="lbl">C / later</span>
                <h3>Laptop mode</h3>
                <p>A webcam over a desk at a library or school.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="progress">
          <div className="i-wrap">
            <div className="head rv">
              <div>
                <span className="lbl">Progress</span>
                <h2 style={{ marginTop: '18px' }}>Where we are.</h2>
              </div>
            </div>
            <div className="time rv">
              <div>
                <span className="lbl">October 2026</span>
                <h3>The idea</h3>
                <p>Who it's for and what they need to read every day.</p>
              </div>
              <div className="now">
                <span className="lbl">December 2026 · now</span>
                <h3>Named SWAARA</h3>
                <p>Plan reworked to put the phone first.</p>
              </div>
              <div>
                <span className="lbl">January 2027</span>
                <h3>First version</h3>
                <p>Voice-first app, help lining up the page, English and Sinhala reading.</p>
              </div>
              <div>
                <span className="lbl">After that</span>
                <h3>More ways to use it</h3>
                <p>Finding objects, describing places, the stand and laptop mode.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="team">
          <div className="i-wrap">
            <div className="head rv">
              <div>
                <span className="lbl">Team</span>
                <h2 style={{ marginTop: '18px' }}>Five students, one group project.</h2>
              </div>
              <p className="sub">SDGP group CS-01, Informatics Institute of Technology, Sri Lanka.</p>
            </div>
            <div className="i-grid g5 rv" style={{ marginTop: '50px' }}>
              {TEAM.map((member, index) => {
                const role = roleText(member);
                return (
                  <div className="cell" key={member.name}>
                    <span className="lbl">{String(index + 1).padStart(2, '0')}</span>
                    {member.photo && (
                      <Image
                        className="ph-img"
                        src={member.photo}
                        alt={`Photo of ${member.name}`}
                        width={240}
                        height={240}
                      />
                    )}
                    <div className="v">{member.name}</div>
                    {role && <p className="s">{role}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="join" className="join" aria-labelledby="join-h">
          <div className="i-wrap">
            <div className="join-grid rv">
              <div>
                <span className="lbl">Waitlist</span>
                <h2 id="join-h" style={{ marginTop: '18px' }}>
                  Join the waitlist.
                </h2>
                <p className="sub" style={{ marginTop: '22px', maxWidth: '440px' }}>
                  Get updates when SWAARA is ready to try. Your email is used for nothing else.
                </p>
                {waiting && (
                  <p className="waiting" style={{ marginTop: '28px' }}>
                    <span className="waiting-dot" aria-hidden="true" />
                    {waiting}
                  </p>
                )}
              </div>
              <WaitlistForm />
            </div>
          </div>
        </section>
      </main>

      <section className="contact" aria-labelledby="contact-h">
        <div className="i-wrap rv">
          <span className="lbl" style={{ color: 'var(--or)' }}>
            Get in touch
          </span>
          <h2 id="contact-h" style={{ marginTop: '18px' }}>
            Want to try SWAARA, or help us test it?
          </h2>
          <p className="sub">We&apos;d love to hear from blind readers, families, teachers and schools.</p>
          <a className="mail" href={`mailto:${SITE.teamEmail}`}>
            {SITE.teamEmail}
          </a>
        </div>
      </section>

      <footer>
        <div className="i-wrap">
          <span>swaara · 2026</span>
          <span>A student project in Sri Lanka</span>
        </div>
        <div className="i-wrap foot-bottom">
          <nav className="foot-links" aria-label="Footer">
            <Link href="/docs">Docs</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/accessibility">Accessibility</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <SocialLinks id="follow-us-home" />
        </div>
      </footer>

      <ScrollEffects />
    </>
  );
}
