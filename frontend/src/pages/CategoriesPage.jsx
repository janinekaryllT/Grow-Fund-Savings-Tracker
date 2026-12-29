import { CategoryList } from '../components/CategoryList'
import { useCategories } from '../hooks/useCategories'

export function CategoriesPage() {
  const { data: categories, error } = useCategories()

  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Categories</h1>
      {!categories && error && <p className="alert alert-error" role="alert">{error.message}</p>}
      {!categories && !error && <p role="status">Loading your categories...</p>}
      {categories && <CategoryList categories={categories} />}
    </>
  )
}
