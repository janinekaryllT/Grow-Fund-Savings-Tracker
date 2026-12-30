export function PageButtons({ data, page, setPage, isLoading }) {
  if (!data?.previous && !data?.next) return null

  return (
    <nav className="flex items-center justify-between gap-4" aria-label="Pages">
      <button className="btn btn-sm" type="button" onClick={() => setPage(page - 1)} disabled={!data.previous || isLoading}>Previous</button>
      <span>Page {page}</span>
      <button className="btn btn-sm" type="button" onClick={() => setPage(page + 1)} disabled={!data.next || isLoading}>Next</button>
    </nav>
  )
}
