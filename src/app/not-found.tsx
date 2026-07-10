import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.wrap}>
      <div aria-hidden className={styles.watermark} />
      <div className={styles.inner}>
        <p className={styles.kicker}>
          <span aria-hidden className={styles.kickerLine} />
          Página não encontrada
        </p>

        <h1 className={styles.code}>404</h1>

        <p className={styles.title}>Esta parte ainda está em obras</p>

        <p className={styles.text}>
          A plataforma da 32ª Região está sendo erguida tijolo por tijolo. Esta
          página ainda não existe, mas logo vai estar aqui.
        </p>

        <div className={styles.actions}>
          <Link href="/" className={styles.cta}>
            Voltar ao início <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </main>
  );
}