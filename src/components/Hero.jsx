import profile from '../data/profile.json';
import styles from './Hero.module.css';

// Each word is a brick that drops into place; the order sets the stagger
const HEADLINE = ['Hago', 'apps', 'y', 'herramientas', 'gratis.'];
const LAST = HEADLINE.length - 1;

const Hero = () => {
  return (
    <section className={styles.hero} id="hero">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.text}>
          <h1 className={styles.h1}>
            <span className={styles.headline}>
              {HEADLINE.map((word, i) => (
                <span key={word}>
                  {i > 0 && ' '}
                  <span
                    className={`${styles.brick} ${i === LAST ? styles.mark : ''}`}
                    style={{ '--i': i }}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </span>
            <span className={styles.since}>Y te muestro cómo las construyo.</span>
          </h1>

          <p className={styles.lede}>
            Soy Paul. Ahora estoy con Leonidario, un mapa de GTA 6 para llevar la cuenta de lo
            que te falta encontrar. También publico herramientas open-source para devs Android.
          </p>

          <div className={styles.ctas}>
            <a
              href="https://leonidario.app/"
              className="btn primary"
              target="_blank"
              rel="noreferrer"
              aria-label="Abrir Leonidario (se abre en otra pestaña)"
            >
              Abrir Leonidario <span className={styles.arr} aria-hidden="true">↗</span>
            </a>
            <a href="#trabajo" className={styles.secondary}>
              Ver todo lo que hago
            </a>
            <a
              href={profile.social.instagram}
              className={styles.secondary}
              target="_blank"
              rel="noreferrer"
              aria-label="Ver mi Instagram (se abre en otra pestaña)"
            >
              Ver mi Instagram <span className={styles.arr} aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <figure className={styles.portrait}>
          <img
            src="/img/profile.webp"
            srcSet="/img/profile-sm.webp 420w, /img/profile.webp 840w"
            sizes="(max-width: 760px) 40vw, 420px"
            alt="Paul Franccino"
            width={840}
            height={1025}
            fetchPriority="high"
          />
          <figcaption className={styles.cap}>@pfranccinodev</figcaption>
        </figure>
      </div>
    </section>
  );
};

export default Hero;
