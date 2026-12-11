/**
 * Operações de tabela que entendem células mescladas.
 *
 * Toda operação começa pelo mapa da tabela: uma grade linha × coluna em que cada posição aponta para a célula
 * que a ocupa (uma célula com `rowspan=2 colspan=2` aparece em quatro posições). Inserir, excluir, mesclar e
 * dividir são contas nessa grade; o DOM só é mexido no fim.
 */

export type TableCell = HTMLTableCellElement;

export interface TableMap {
  readonly rows: HTMLTableRowElement[];
  readonly grid: TableCell[][];
  readonly width: number;
}

export interface CellBox {
  readonly row: number;
  readonly col: number;
  readonly rowEnd: number;
  readonly colEnd: number;
}

/** Borda padrão de tabela nova: cinza médio, legível no tema claro e no escuro. */
export const DEFAULT_CELL_STYLE = 'border: 1px solid #c4c4c4; padding: 8px;';

export function mapTable(table: HTMLTableElement): TableMap {
  const rows = Array.from(table.rows);
  const grid: TableCell[][] = rows.map(() => []);
  rows.forEach((tr, r) => {
    let c = 0;
    for (const cell of Array.from(tr.cells)) {
      while (grid[r][c]) c += 1;
      const rs = Math.max(1, cell.rowSpan || 1);
      const cs = Math.max(1, cell.colSpan || 1);
      for (let i = 0; i < rs && r + i < rows.length; i += 1) {
        for (let j = 0; j < cs; j += 1) grid[r + i][c + j] = cell;
      }
      c += cs;
    }
  });
  const width = grid.reduce((max, row) => Math.max(max, row.length), 0);
  return { rows, grid, width };
}

export function boxOf(map: TableMap, cell: TableCell): CellBox | null {
  let row = -1;
  let col = -1;
  let rowEnd = -1;
  let colEnd = -1;
  map.grid.forEach((line, r) =>
    line.forEach((occupant, c) => {
      if (occupant !== cell) return;
      if (row < 0) {
        row = r;
        col = c;
      }
      rowEnd = Math.max(rowEnd, r);
      colEnd = Math.max(colEnd, c);
    }),
  );
  return row < 0 ? null : { row, col, rowEnd, colEnd };
}

function uniqueCells(map: TableMap): TableCell[] {
  return Array.from(new Set(map.grid.flat().filter(Boolean)));
}

function newCellLike(template: TableCell | undefined, doc: Document, tag?: 'td' | 'th'): TableCell {
  const cell = doc.createElement(tag ?? (template?.localName === 'th' ? 'th' : 'td')) as TableCell;
  const style = template?.getAttribute('style');
  cell.setAttribute('style', style ?? DEFAULT_CELL_STYLE);
  cell.appendChild(doc.createElement('br'));
  return cell;
}

/** Onde entra, na linha `r`, uma célula que começa na coluna `col`: antes da primeira que começa depois dela. */
function insertionPoint(map: TableMap, r: number, col: number): TableCell | null {
  for (const cell of Array.from(map.rows[r].cells)) {
    const box = boxOf(map, cell);
    if (box && box.col >= col) return cell;
  }
  return null;
}

export function createTable(doc: Document, rows: number, cols: number, header: boolean): HTMLTableElement {
  const table = doc.createElement('table');
  table.setAttribute('style', 'border-collapse: collapse; width: 100%;');
  const build = (section: HTMLTableSectionElement, count: number, tag: 'td' | 'th'): void => {
    for (let r = 0; r < count; r += 1) {
      const tr = doc.createElement('tr');
      for (let c = 0; c < cols; c += 1) tr.appendChild(newCellLike(undefined, doc, tag));
      section.appendChild(tr);
    }
  };
  if (header) {
    const thead = doc.createElement('thead');
    build(thead, 1, 'th');
    table.appendChild(thead);
  }
  const bodyRows = header ? Math.max(1, rows - 1) : rows;
  const tbody = doc.createElement('tbody');
  build(tbody, bodyRows, 'td');
  table.appendChild(tbody);
  return table;
}

export function insertRow(table: HTMLTableElement, cell: TableCell, below: boolean): void {
  const map = mapTable(table);
  const box = boxOf(map, cell);
  if (!box) return;
  const doc = table.ownerDocument;
  const target = below ? box.rowEnd + 1 : box.row;
  const sourceRow = below ? box.rowEnd : box.row;
  const tr = doc.createElement('tr');
  const grown = new Set<TableCell>();
  const reference = map.rows[target] ?? null;
  const section = (reference ?? map.rows[sourceRow]).parentElement;
  const tag: 'td' | 'th' = section?.localName === 'thead' ? 'th' : 'td';
  for (let c = 0; c < map.width; c += 1) {
    const inside = target < map.rows.length ? map.grid[target][c] : undefined;
    const before = target > 0 ? map.grid[target - 1][c] : undefined;
    if (inside && inside === before) {
      // Uma célula mesclada atravessa a fronteira: ela cresce, em vez de ganhar vizinha.
      if (!grown.has(inside)) {
        inside.rowSpan = Math.max(1, inside.rowSpan) + 1;
        grown.add(inside);
      }
      continue;
    }
    tr.appendChild(newCellLike(map.grid[sourceRow][c], doc, tag));
  }
  if (reference) reference.before(tr);
  else map.rows[sourceRow].after(tr);
}

export function insertColumn(table: HTMLTableElement, cell: TableCell, right: boolean): void {
  const map = mapTable(table);
  const box = boxOf(map, cell);
  if (!box) return;
  const doc = table.ownerDocument;
  const target = right ? box.colEnd + 1 : box.col;
  const sourceCol = right ? box.colEnd : box.col;
  const grown = new Set<TableCell>();
  map.rows.forEach((tr, r) => {
    const inside = map.grid[r][target];
    const before = target > 0 ? map.grid[r][target - 1] : undefined;
    if (inside && inside === before) {
      if (!grown.has(inside)) {
        inside.colSpan = Math.max(1, inside.colSpan) + 1;
        grown.add(inside);
      }
      return;
    }
    const template = map.grid[r][sourceCol];
    const created = newCellLike(template, doc, tr.parentElement?.localName === 'thead' ? 'th' : undefined);
    tr.insertBefore(created, insertionPoint(map, r, target));
  });
}

function removeEmptySections(table: HTMLTableElement): void {
  table.querySelectorAll(':scope > thead, :scope > tbody, :scope > tfoot').forEach((section) => {
    if (!section.querySelector('tr')) section.remove();
  });
}

/** Linha que ficou sem célula nenhuma (tudo mesclado com a de cima) sai, e quem a atravessava encolhe. */
function dropEmptyRows(table: HTMLTableElement): void {
  for (let guard = 0; guard < 100; guard += 1) {
    const map = mapTable(table);
    const r = map.rows.findIndex((tr) => tr.cells.length === 0);
    if (r < 0) return;
    new Set(map.grid[r].filter(Boolean)).forEach((cell) => {
      cell.rowSpan = Math.max(1, cell.rowSpan - 1);
    });
    map.rows[r].remove();
  }
}

/** Exclui as linhas `r1..r2`. Devolve `false` se a tabela inteira sumiu. */
export function deleteRows(table: HTMLTableElement, r1: number, r2: number): boolean {
  const map = mapTable(table);
  for (const cell of uniqueCells(map)) {
    const box = boxOf(map, cell)!;
    const overlap = Math.min(box.rowEnd, r2) - Math.max(box.row, r1) + 1;
    if (overlap <= 0) continue;
    if (box.row >= r1 && box.rowEnd > r2) {
      // Começa numa linha excluída e continua abaixo: desce para a primeira linha que fica.
      cell.rowSpan = box.rowEnd - r2;
      const dest = map.rows[r2 + 1];
      let ref: TableCell | null = null;
      for (const other of Array.from(dest.cells)) {
        const otherBox = boxOf(map, other);
        if (otherBox && otherBox.col > box.col) {
          ref = other;
          break;
        }
      }
      dest.insertBefore(cell, ref);
    } else if (box.row < r1) {
      cell.rowSpan = Math.max(1, cell.rowSpan - overlap);
    }
  }
  for (let r = r2; r >= r1; r -= 1) map.rows[r]?.remove();
  removeEmptySections(table);
  if (table.rows.length === 0) {
    table.remove();
    return false;
  }
  return true;
}

/** Exclui as colunas `c1..c2`. Devolve `false` se a tabela inteira sumiu. */
export function deleteColumns(table: HTMLTableElement, c1: number, c2: number): boolean {
  const map = mapTable(table);
  for (const cell of uniqueCells(map)) {
    const box = boxOf(map, cell)!;
    const overlap = Math.min(box.colEnd, c2) - Math.max(box.col, c1) + 1;
    if (overlap <= 0) continue;
    const span = box.colEnd - box.col + 1;
    if (overlap >= span) cell.remove();
    else cell.colSpan = span - overlap;
  }
  map.rows.forEach((tr) => {
    if (tr.cells.length === 0) tr.remove();
  });
  removeEmptySections(table);
  if (table.rows.length === 0 || !table.querySelector('td,th')) {
    table.remove();
    return false;
  }
  return true;
}

/** O retângulo que contém as células, crescido até não cortar nenhuma célula mesclada ao meio. */
export function boundingBox(map: TableMap, cells: readonly TableCell[]): CellBox | null {
  const boxes = cells.map((c) => boxOf(map, c)).filter((b): b is CellBox => !!b);
  if (!boxes.length) return null;
  let row = Math.min(...boxes.map((b) => b.row));
  let col = Math.min(...boxes.map((b) => b.col));
  let rowEnd = Math.max(...boxes.map((b) => b.rowEnd));
  let colEnd = Math.max(...boxes.map((b) => b.colEnd));
  for (let changed = true, guard = 0; changed && guard < 50; guard += 1) {
    changed = false;
    for (let r = row; r <= rowEnd; r += 1) {
      for (let c = col; c <= colEnd; c += 1) {
        const occupant = map.grid[r]?.[c];
        if (!occupant) continue;
        const b = boxOf(map, occupant)!;
        if (b.row < row || b.col < col || b.rowEnd > rowEnd || b.colEnd > colEnd) {
          row = Math.min(row, b.row);
          col = Math.min(col, b.col);
          rowEnd = Math.max(rowEnd, b.rowEnd);
          colEnd = Math.max(colEnd, b.colEnd);
          changed = true;
        }
      }
    }
  }
  return { row, col, rowEnd, colEnd };
}

function hasCellContent(cell: TableCell): boolean {
  return !!(cell.textContent ?? '').replace(/[\s ​]/g, '') || !!cell.querySelector('img,video,iframe,table,hr');
}

/** Mescla o retângulo das células numa só (a de cima à esquerda), juntando o conteúdo. */
export function mergeCells(table: HTMLTableElement, cells: readonly TableCell[]): TableCell | null {
  const map = mapTable(table);
  const box = boundingBox(map, cells);
  if (!box) return null;
  const keeper = map.grid[box.row][box.col];
  const doc = table.ownerDocument;
  const others = new Set<TableCell>();
  for (let r = box.row; r <= box.rowEnd; r += 1) {
    for (let c = box.col; c <= box.colEnd; c += 1) {
      const occupant = map.grid[r][c];
      if (occupant && occupant !== keeper) others.add(occupant);
    }
  }
  if (!others.size) return keeper;
  if (!hasCellContent(keeper)) keeper.replaceChildren();
  others.forEach((cell) => {
    if (hasCellContent(cell)) {
      if (keeper.childNodes.length) keeper.appendChild(doc.createElement('br'));
      while (cell.firstChild) keeper.appendChild(cell.firstChild);
    }
    cell.remove();
  });
  if (!keeper.childNodes.length) keeper.appendChild(doc.createElement('br'));
  keeper.rowSpan = box.rowEnd - box.row + 1;
  keeper.colSpan = box.colEnd - box.col + 1;
  dropEmptyRows(table);
  return keeper;
}

/** Desfaz a mescla: a célula volta a 1 × 1 e as posições que ela cobria ganham células vazias. */
export function splitCell(table: HTMLTableElement, cell: TableCell): boolean {
  const map = mapTable(table);
  const box = boxOf(map, cell);
  if (!box || (box.row === box.rowEnd && box.col === box.colEnd)) return false;
  const doc = table.ownerDocument;
  cell.removeAttribute('rowspan');
  cell.removeAttribute('colspan');
  for (let r = box.row; r <= box.rowEnd; r += 1) {
    const tr = map.rows[r];
    if (r === box.row) {
      let anchor: Element = cell;
      for (let c = box.col + 1; c <= box.colEnd; c += 1) {
        const created = newCellLike(cell, doc);
        anchor.after(created);
        anchor = created;
      }
      continue;
    }
    const ref = insertionPoint(map, r, box.colEnd + 1);
    for (let c = box.col; c <= box.colEnd; c += 1) tr.insertBefore(newCellLike(cell, doc), ref);
  }
  return true;
}

/** As células entre o início e o fim da seleção (mesma tabela), em retângulo. */
export function cellsInRange(table: HTMLTableElement, from: TableCell, to: TableCell): TableCell[] {
  if (from === to) return [from];
  const map = mapTable(table);
  const box = boundingBox(map, [from, to]);
  if (!box) return [from];
  const cells = new Set<TableCell>();
  for (let r = box.row; r <= box.rowEnd; r += 1) {
    for (let c = box.col; c <= box.colEnd; c += 1) {
      const occupant = map.grid[r][c];
      if (occupant) cells.add(occupant);
    }
  }
  return Array.from(cells);
}
