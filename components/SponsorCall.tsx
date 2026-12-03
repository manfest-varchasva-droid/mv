import styles from './sponsor-call.module.css';

export function SponsorCall() {
  return (
    <>
      <a className={styles.shortcut} href="#sponsor-call">
        Call for sponsors <span aria-hidden="true">↗</span>
      </a>
      <section className={styles.section} id="sponsor-call" aria-labelledby="sponsor-call-title">
        <div className={`page-shell ${styles.inner}`}>
          <div className={styles.copy}>
            <h2 id="sponsor-call-title">Call for sponsors</h2>
            <p>Partner with Manfest-Varchasva 2027 at IIM Lucknow.</p>
            <p className={styles.note}>For sponsorship enquiries, get in touch with our team.</p>
          </div>
          <div className={styles.contacts} aria-label="Sponsorship contacts">
            <a href="tel:+917999628016" className={styles.contact}>
              <span>Rishi</span>
              <strong>7999628016 <span aria-hidden="true">↗</span></strong>
            </a>
            <a href="tel:+918787251224" className={styles.contact}>
              <span>Ananya</span>
              <strong>8787251224 <span aria-hidden="true">↗</span></strong>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
