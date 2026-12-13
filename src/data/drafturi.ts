export interface DrafturiArticle {
  id: number
  title: string
  date: string
  excerpt: string
  content: string
}

export const articles: DrafturiArticle[] = [
  {
    id: 1,
    title: 'Primul text',
    date: '2026-12-11',
    excerpt: 'Fragment introductiv al textului.',
    content: 'Textul integral va fi disponibil în curând.'
  },
  {
    id: 2,
    title: 'Al doilea text',
    date: '2026-12-10',
    excerpt: 'Fragment introductiv al textului.',
    content: 'Textul integral va fi disponibil în curând.'
  }
]