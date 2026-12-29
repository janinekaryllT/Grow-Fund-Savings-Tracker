import { AddCategoryForm } from './AddCategoryForm'
import { CategoryRow } from './CategoryRow'

export function CategoryGroup({ title, kind, categories }) {
  const group = categories.filter((category) => category.kind === kind)

  return (
    <section className="card bg-base-100">
      <div className="card-body gap-4">
        <h2 className="card-title">{title}</h2>
        {group.length === 0 ? (
          <p>No {kind} categories yet.</p>
        ) : (
          <ul className="divide-y divide-base-300">
            {group.map((category) => <CategoryRow key={category.id} category={category} />)}
          </ul>
        )}
        <AddCategoryForm kind={kind} />
      </div>
    </section>
  )
}
