import styles from './sponsor-call.module.css';
import { SponsorLinkLanding } from './SponsorLinkLanding';

function ArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 18 18 6M6 6h12v12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SponsorCall() {
  return (
    <>
      <SponsorLinkLanding />
      <a className={styles.shortcut} href="#sponsor-call" data-sponsorship-action="open">
        Call for sponsors <span className={styles.shortcutArrow}><ArrowIcon /></span>
      </a>
      <section className={styles.section} id="sponsor-call" aria-labelledby="sponsor-call-title">
        <div className={`page-shell ${styles.inner}`}>
          <div className={styles.copy}>
            <h2 id="sponsor-call-title">Call for <span>sponsors</span></h2>
            <p>Partner with Manfest-Varchasva 2027 at IIM Lucknow.</p>
            <p className={styles.note}>For sponsorship enquiries, get in touch with our team.</p>
          </div>
          <div className={styles.contacts} aria-label="Sponsorship contacts">
            <a href="tel:+917999628016" className={styles.contact} data-sponsorship-action="rishi">
              <span className={styles.contactCopy}><span>Rishi</span><strong>7999628016</strong></span>
              <span className={styles.contactArrow}><ArrowIcon /></span>
            </a>
            <a href="tel:+918787251224" className={styles.contact} data-sponsorship-action="ananya">
              <span className={styles.contactCopy}><span>Ananya</span><strong>8787251224</strong></span>
              <span className={styles.contactArrow}><ArrowIcon /></span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
