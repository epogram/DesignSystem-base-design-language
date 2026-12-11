/**
 * O tom de quem não tem foto — um dos sete pares de `bdl-tones.scss`.
 *
 * Sai do nome, e não de um sorteio: a mesma pessoa tem a mesma cor na lista, no
 * cabeçalho da conversa e no nome dela dentro do balão do grupo.
 */
export const TONE_COUNT = 7;

export function toneOf(name: string): number {
  let hash = 0;
  for (const char of name.trim().toLowerCase()) {
    hash = (hash * 31 + (char.codePointAt(0) ?? 0)) >>> 0;
  }
  return hash % TONE_COUNT;
}

/**
 * Duas iniciais: a primeira letra do primeiro e do último nome ("Vivian Reis" → "VR").
 * Um nome só dá as duas primeiras letras ("retrocon" → "RE"). Conta letras pelo
 * ponto de código, para um acento ou um emoji não virar meio caractere.
 */
export function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return '';
  const first = [...words[0]];
  if (words.length === 1) return first.slice(0, 2).join('').toUpperCase();
  const last = [...words[words.length - 1]];
  return `${first[0] ?? ''}${last[0] ?? ''}`.toUpperCase();
}
