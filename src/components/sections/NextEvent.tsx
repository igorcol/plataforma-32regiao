"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { nextEvent } from "@/data/event";
import styles from "./NextEvent.module.css";

const emptySubscribe = () => () => {};
function useHydrated() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
  timeZone: "America/Sao_Paulo",
});

function getUnits(target: number, now: number) {
  const diff = Math.max(0, target - now);
  const pad = (n: number) => String(n).padStart(2, "0");
  return [
    { label: "Dias", value: String(Math.floor(diff / 86400000)) },
    { label: "Horas", value: pad(Math.floor(diff / 3600000) % 24) },
    { label: "Min", value: pad(Math.floor(diff / 60000) % 60) },
  ];
}

export function NextEvent() {
  const hydrated = useHydrated();
  const [now, setNow] = useState(() => Date.now());
  const [revealed, setRevealed] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const tick = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(tick);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold: 0.18 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const reveal = (delay: number) => ({
    opacity: revealed ? 1 : 0,
    transform: revealed ? "translateY(0)" : "translateY(26px)",
    transition: `opacity .8s cubic-bezier(.22,1,.36,1) ${delay}s, transform .8s cubic-bezier(.22,1,.36,1) ${delay}s`,
  });

  // Sem evento agendado → fallback
  if (!nextEvent) {
    return (
      <section ref={sectionRef} className={styles.section} aria-label="Agenda regional">
        <div aria-hidden className={styles.watermark} />
        <div className={styles.inner}>
          <p className={styles.kicker} style={reveal(0.05)}>
            <span aria-hidden className={styles.kickerLine} />
            AGENDA REGIONAL
          </p>
          <h2 className={styles.title} style={reveal(0.16)}>
            Em breve
          </h2>
          <p className={styles.context} style={reveal(0.28)}>
            Nenhum evento regional agendado no momento. Novas datas serão anunciadas em breve.
          </p>
        </div>
      </section>
    );
  }

  const target = Date.parse(nextEvent.date);
  const active = target - now > 0;
  const isToday = !active && now - target < 16 * 3600 * 1000;
  const units = getUnits(target, now);
  const formattedDate = dateFormatter.format(new Date(nextEvent.date));

  return (
    <section
      id="proximo-evento"
      ref={sectionRef}
      className={styles.section}
      aria-label="Próximo evento regional"
    >
      <div aria-hidden className={styles.watermark} />
      <div className={styles.inner}>
        <p className={styles.kicker} style={reveal(0.05)}>
          <span aria-hidden className={styles.kickerLine} />
          PRÓXIMO EVENTO REGIONAL
        </p>

        <h2 className={styles.title} style={reveal(0.16)}>
          {nextEvent.title}
        </h2>

        <p className={styles.context} style={reveal(0.28)}>
          {nextEvent.subtitle} · {nextEvent.location} · {formattedDate}
        </p>

        {hydrated && active && (
          <div aria-hidden className={styles.countdown} style={reveal(0.42)}>
            {units.map((u) => (
              <div key={u.label} className={styles.unit}>
                <div className={styles.tile}>
                  <span key={u.value} className={styles.number}>
                    {u.value}
                  </span>
                </div>
                <span className={styles.unitLabel}>{u.label}</span>
              </div>
            ))}
          </div>
        )}

        {hydrated && !active && (
          <div className={styles.zero}>
            <p className={styles.zeroTitle}>
              {isToday ? `É hoje · O ${nextEvent.title} começou` : "Até o próximo evento regional"}
            </p>
            <p className={styles.zeroSub}>
              {isToday
                ? "Bom congresso a todos os capítulos da 32ª Região."
                : "Novas datas serão anunciadas em breve."}
            </p>
          </div>
        )}

        {!hydrated && <div aria-hidden className={styles.countdownPlaceholder} />}

        <p className={styles.srOnly}>
          {nextEvent.title} acontece em {formattedDate}.
        </p>

        <div className={styles.actions} style={reveal(0.58)}>
          {nextEvent.registrationUrl && (
            <a
              href={nextEvent.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaPrimary}
            >
              Garanta sua vaga <span aria-hidden>→</span>
            </a>
          )}
          <a href="#detalhes" className={styles.ctaGhost}>
            Ver detalhes
          </a>
        </div>
      </div>
    </section>
  );
}