import { getCategories, getCategoryById, createCategory, updateCategory, deleteCategory } from '../src/services/categories.js'

const mockCategories = [
  { id: 1, name: 'Literature', description: 'Novels and short stories' },
  { id: 2, name: 'Science', description: 'Science books' }
]

const makeMockDB = () => ({
  prepare: (sql) => ({
    all: async () => ({ results: mockCategories }),
    bind: function (...args) { return this },
    run: async () => ({ success: true }),
    first: async () => mockCategories[0]
  })
})

describe('Categories Service', () => {
  test('getCategories returns the list of categories', async () => {
    const result = await getCategories(makeMockDB())
    expect(result).toHaveLength(2)
  })

  test('getCategoryById returns a category', async () => {
    const result = await getCategoryById(makeMockDB(), 1)
    expect(result.name).toBe('Literature')
  })

  test('createCategory returns success', async () => {
    const result = await createCategory(makeMockDB(), { name: 'History', description: 'History books' })
    expect(result.success).toBe(true)
  })

  test('updateCategory returns success', async () => {
    const result = await updateCategory(makeMockDB(), 1, { name: 'Classic Literature', description: 'Updated' })
    expect(result.success).toBe(true)
  })

  test('deleteCategory returns success', async () => {
    const result = await deleteCategory(makeMockDB(), 1)
    expect(result.success).toBe(true)
  })
})
