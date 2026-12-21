import { createServerFn } from '@tanstack/react-start'

export const getBooks = createServerFn({
  method: 'GET',
}).handler(async () => {
  return [
    {
      id: 'book-1',
      title: 'Atomic Habits',
      author: 'James Clear',
      src: '/images/books/atomic-habits.jpg',
    },
    {
      id: 'book-2',
      title: 'The 7 Habits of Highly Effective People',
      author: 'Stephen R. Covey',
      src: '/images/books/the-7-habits-of-highly-effective-people.jpg',
    },
    {
      id: 'book-3',
      title: 'The Art of Thinking Clearly',
      author: 'Rolf Dobelli',
      src: '/images/books/the-art-of-thinking-clearly.jpg',
    },
  ]
})
