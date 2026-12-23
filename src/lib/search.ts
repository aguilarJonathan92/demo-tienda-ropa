/** Pasa a minúsculas y quita tildes: "Cárdigan" -> "cardigan". */
export const normalize = (text: string) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
