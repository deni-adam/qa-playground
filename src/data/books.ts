export type Book = {
  id: string
  slug: string
  title: string
  authors: string[]
  coverUrl: string
  price: number
  discountPercent: number
  stockQuantity: number
  isBestseller: boolean
}

export const books: Book[] = [
  {
    id: '00000000-0000-4000-8000-000000000201',
    slug: 'atomic-habits',
    title: 'Atomic Habits',
    authors: ['James Clear'],
    coverUrl: '/images/books/atomic-habits.jpg',
    price: 19.99,
    discountPercent: 10,
    stockQuantity: 15,
    isBestseller: true,
  },
  {
    id: '00000000-0000-4000-8000-000000000202',
    slug: 'the-7-habits-of-highly-effective-people',
    title: 'The 7 Habits of Highly Effective People',
    authors: ['Stephen R. Covey'],
    coverUrl: '/images/books/the-7-habits-of-highly-effective-people.jpg',
    price: 24.99,
    discountPercent: 0,
    stockQuantity: 3,
    isBestseller: true,
  },
  {
    id: '00000000-0000-4000-8000-000000000203',
    slug: 'the-art-of-thinking-clearly',
    title: 'The Art of Thinking Clearly',
    authors: ['Rolf Dobelli'],
    coverUrl: '/images/books/the-art-of-thinking-clearly.jpg',
    price: 16.99,
    discountPercent: 0,
    stockQuantity: 0,
    isBestseller: false,
  },
]
