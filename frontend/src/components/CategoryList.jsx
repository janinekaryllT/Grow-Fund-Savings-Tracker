import { AddCategoryForm } from './AddCategoryForm'
import { CategoryRow } from './CategoryRow'

export function CategoryList({ categories }) {
  return (
    <section className="card max-w-2xl bg-base-100">
      <div className="card-body gap-4">
        <h2 className="card-title">Expense categories</h2>
        {categories.length === 0 ? (
          <p>No categories yet.</p>
        ) : (
          <ul className="divide-y divide-base-300">
            {categories.map((category) => <CategoryRow key={category.id} category={category} />)}
          </ul>
        )}
        <AddCategoryForm />
      </div>
    </section>
  )
}
