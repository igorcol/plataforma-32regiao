export type RegionalEvent = {
  /** Nome em destaque, ex: "CREOD 2026" */
  title: string;
  /** Linha de contexto, ex: "Congresso Regional da Ordem DeMolay" */
  subtitle: string;
  /** Cidade/local, ex: "Sorocaba" */
  location: string;
  /** Início em ISO com fuso, ex: "2027-02-06T08:00:00-03:00" */
  date: string;
  /** Link de inscrição. null = sem inscrição aberta (o botão não aparece) */
  registrationUrl: string | null;
};

/**
 * Próximo evento regional em destaque na home.
 * Deixe `null` quando não houver evento agendado — a seção mostra o fallback.
 */
export const nextEvent: RegionalEvent | null = {
  title: "CREOD 2026",
  subtitle: "Congresso Regional da Macro K",
  location: "Sorocaba",
  date: "2026-09-06T08:00:00-15:00",
  registrationUrl: "/not-found",
};