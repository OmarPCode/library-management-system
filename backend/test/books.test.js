import { getBooks, getBookById, getAvailableBooks, createBook, updateBook, deleteBook } from '../src/services/books.js'

const mockBooks = [
  { id: 1, title: 'One Hundred Years of Solitude', author: 'Gabriel Garcia Marquez', isbn: '978-0-06-088328-7', year: 1967, available: 1, category: 'Literature' },
  { id: 2, title: 'The Little Prince', author: 'Saint-Exupéry', isbn: '978-0-15-601219-5', year: 1943, available: 0, category: 'Children' }
]

const makeMockDB = (overrides = {}) => ({
  prepare: (sql) => ({
    all: overrides.all ?? (async () => ({ results: mockBooks })),
    bind: function (...args) { return this },
    run: overrides.run ?? (async () => ({ success: true })),
    first: overrides.first ?? (async () => mockBooks[0])
  })
})

describe('Books Service', () => {
  test('getBooks returns the list of books', async () => {
    const result = await getBooks(makeMockDB())
    expect(result).toHaveLength(2)
    expect(result[0].title).toBe('One Hundred Years of Solitude')
  })

  test('getBookById returns a book by id', async () => {
    const book = await getBookById(makeMockDB(), 1)
    expect(book).toBeDefined()
    expect(book.id).toBe(1)
  })

  test('getAvailableBooks returns only available books', async () => {
    const available = mockBooks.filter(b => b.available === 1)
    const db = makeMockDB({ all: async () => ({ results: available }) })
    const result = await getAvailableBooks(db)
    expect(result.every(b => b.available === 1)).toBe(true)
  })

  test('createBook returns success', async () => {
    const result = await createBook(makeMockDB(), {
      title: 'Don Quixote', author: 'Cervantes', isbn: '978-0-14-243723-4', year: 1605, categoryId: 1
    })
    expect(result.success).toBe(true)
  })

  test('updateBook returns success', async () => {
    const result = await updateBook(makeMockDB(), 1, {
      title: 'One Hundred Years of Solitude (2nd ed.)', author: 'Gabriel Garcia Marquez', isbn: '978-0-06-088328-7', year: 1967, categoryId: 1
    })
    expect(result.success).toBe(true)
  })

  test('deleteBook returns success', async () => {
    const result = await deleteBook(makeMockDB(), 1)
    expect(result.success).toBe(true)
  })
})
