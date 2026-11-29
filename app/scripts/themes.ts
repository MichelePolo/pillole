// I temi che l'utente sceglie nell'app Nòus: uno per ogni argomento del vocabolario (src/vocabulary.ts
// della radice). build-index si ferma se i due elenchi non coincidono, perché un argomento senza tema
// non si potrebbe scegliere. L'app li definisce in nous-mobile (packages/core/src/themes.ts, con
// etichette e tinte): se aggiungi un argomento, aggiungilo anche lì.
export const THEME_IDS: readonly string[] = [
  'filosofia',
  'fisica',
  'arte',
  'ai',
  'letteratura',
  'biologia',
  'cinema',
  'matematica',
  'storia',
  'psicologia',
  'tecnologia',
  'musica',
  'economia',
];
