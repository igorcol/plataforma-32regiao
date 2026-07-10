import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-label="32ª Região DeMolay">
      {/* Camada de mídia (ken burns lento) */}
      <div aria-hidden className={styles.media}>
        <div className={styles.mediaInner}>
          {/*
            Aftermovie via embed do Vimeo em modo background.
            TODO: trocar por vídeo self-hosted quando houver o mp4 comprimido:
            <video src="/assets/aftermovie.mp4" autoPlay muted loop playsInline className={styles.video} />
          */}
          <iframe
            src="https://player.vimeo.com/video/1188243718?background=1&autoplay=1&muted=1&loop=1&controls=0&title=0&byline=0&portrait=0&dnt=1"
            title="Aftermovie da 32ª Região"
            allow="autoplay; fullscreen"
            tabIndex={-1}
            className={styles.video}
          />
        </div>
        <div className={styles.gradeColor} />
        <div className={styles.gradeMultiply} />
        <div className={styles.scrimV} />
        <div className={styles.scrimH} />
        <div className={styles.vignette} />
      </div>

      {/* Conteúdo */}
      <div className={styles.content}>
        <p className={styles.kicker}>
          <span aria-hidden className={styles.kickerLine} />
          SOROCABA · PIEDADE · ITU · TATUÍ · +3
        </p>

        <h1 className={styles.title}>
          32<span className={styles.ordinal}>ª</span> REGIÃO
        </h1>

        <p className={styles.tagline}>
          7 capítulos. 1 <span className={styles.taglineMark}>propósito</span>.
        </p>

        <div className={styles.actions}>
          <a href="#capitulos" className={styles.ctaPrimary}>
            Conheça os Capítulos <span aria-hidden>→</span>
          </a>
          <a href="#regiao" className={styles.ctaGhost}>
            Sobre a Região
          </a>
        </div>

        <div className={styles.dataBar}>
          <span className={styles.dataItem}>
            <span className={styles.dataLabel}>Est.</span>
            <span className={styles.dataValue}>2019</span>
          </span>
          <span aria-hidden className={styles.dataDot} />
          <span className={styles.dataItem}>
            <span className={styles.dataLabel}>Jurisdição</span>
            <span className={styles.dataValue}>GCESP · São Paulo</span>
          </span>
          <span aria-hidden className={styles.dataDot} />
          <span className={styles.dataItem}>
            <span className={styles.dataLabel}>Membros</span>
            <span className={styles.dataValue}>200+ ativos</span>
          </span>
        </div>
      </div>

      {/* Indicador de scroll (desktop) */}
      <div aria-hidden className={styles.scroll}>
        <span className={styles.scrollLabel}>SCROLL</span>
        <span className={styles.scrollTrack}>
          <span className={styles.scrollDot} />
        </span>
      </div>

      {/* Corte diagonal → próxima seção */}
      <div aria-hidden className={styles.diagonal} />
    </section>
  );
}