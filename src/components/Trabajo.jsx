import app from '../data/app.json';
import groups from '../data/projects.json';
import styles from './Trabajo.module.css';

const Preview = ({ preview }) => (
  <figure className={styles.preview}>
    <figcaption className={styles.previewBar}>{preview.source}</figcaption>
    <div className={styles.previewCode}>
      {preview.lines.map((line, i) => {
        if (line.type === 'blank') return <div key={i}>&nbsp;</div>;
        return (
          <div key={i} className={styles[line.type] || ''}>
            {line.text}
          </div>
        );
      })}
    </div>
  </figure>
);

const Trabajo = () => {
  return (
    <section className="sec" id="trabajo">
      <div className="wrap">
        <div className="sec-head">
          <h2 className="sec-title">Lo que puedo mostrar.</h2>
          <p className="sec-lede">
            Mis apps de trabajo son privadas, pero lo que construyo por mi cuenta está abierto:
            un mapa de GTA 6 y dos pares de herramientas, uno para las dependencias y otro para
            la arquitectura.
          </p>
        </div>

        <article className={styles.group}>
          <div className={styles.groupHead}>
            <h3 className={styles.groupName}>{app.title}</h3>
            <p className={styles.question}>{app.question}</p>
          </div>

          <div className={styles.app}>
            <div>
              <div className={styles.kicker}>{app.kicker}</div>
              <p className={styles.desc}>{app.description}</p>
              <p className={styles.note}>{app.note}</p>
              <div className={styles.appLinks}>
                {app.links.map((link) => (
                  <a
                    key={link.href}
                    className={styles.link}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${link.label}: ${app.title} (se abre en otra pestaña)`}
                  >
                    {link.label} <span className={styles.arr} aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>

            <figure className={styles.preview}>
              <figcaption className={styles.previewBar}>{app.image.source}</figcaption>
              <img
                className={styles.shot}
                src="/img/leonidario.webp"
                srcSet="/img/leonidario-sm.webp 800w, /img/leonidario.webp 1600w"
                sizes="(max-width: 880px) 92vw, 720px"
                width="1600"
                height="900"
                loading="lazy"
                decoding="async"
                alt={app.image.alt}
              />
            </figure>
          </div>
        </article>

        {groups.map((group) => (
          <div key={group.group} className={styles.group}>
            <div className={styles.groupHead}>
              <h3 className={styles.groupName}>{group.group}</h3>
              <p className={styles.question}>{group.question}</p>
            </div>

            <div className={styles.pair}>
              {group.projects.map((project) => (
                <article key={project.id} className={styles.work}>
                  <div className={styles.kicker}>{project.kicker}</div>
                  <h4 className={styles.title}>{project.title}</h4>
                  <p className={styles.desc}>{project.description}</p>
                  <a
                    className={styles.link}
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Ver en GitHub: ${project.title} (se abre en otra pestaña)`}
                  >
                    Ver en GitHub <span className={styles.arr} aria-hidden="true">↗</span>
                  </a>
                  <Preview preview={project.preview} />
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Trabajo;
