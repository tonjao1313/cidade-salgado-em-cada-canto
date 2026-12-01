import rawContents from '../data/conteudos.json';
import type { Category, Content } from '../types';

export const categories: {
  id: Category;
  label: string;
  description: string;
}[] = [
  {
    id: 'historia',
    label: 'História',
    description: 'Lugares e acontecimentos que fazem parte da história de Salgado.',
  },
  {
    id: 'turismo',
    label: 'Turismo',
    description: 'Espaços de lazer e paisagens para conhecer em Salgado.',
  },
  {
    id: 'memoria-local',
    label: 'Memória Local',
    description: 'Lugares, tradições e lembranças que compõem a identidade salgadense.',
  },
];

const categoryIds = new Set<string>(categories.map(({ id }) => id));

// JSON mantém o catálogo editável. Esta conferência evita categorias e IDs inválidos.
const ids = new Set<string>();
for (const item of rawContents) {
  if (!item.id || ids.has(item.id) || !categoryIds.has(item.category)) {
    throw new Error(`Registro inválido no catálogo: ${item.id || 'sem id'}`);
  }
  ids.add(item.id);
}

export const contents: Content[] = rawContents as Content[];

function normalize(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim();
}

export function filterContents(items: Content[], category: Category | 'todas', query: string): Content[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    if (category !== 'todas' && item.category !== category) return false;
    const label = categories.find(({ id }) => id === item.category)?.label ?? item.category;
    const text = normalize(`${item.title} ${item.summary} ${label}`);
    return terms.every((term) => text.includes(term));
  });
}

export function getContent(id: string): Content | undefined {
  return contents.find((item) => item.id === id);
}
