import { Observable } from 'rxjs';

export interface HelpTagOption {
  id: string;
  title: string;
  count: number;
  resolved: boolean;
  /** O tópico da comunidade com a solução (D6). `null` enquanto não existe. */
  topicPath: string | null;
}

/** As etiquetas do programa: as mais escolhidas (`query` vazia), as parecidas, e o +. */
export interface HelpTagSource {
  list(query: string): Observable<readonly HelpTagOption[]>;
  create(title: string): Observable<HelpTagOption>;
}
