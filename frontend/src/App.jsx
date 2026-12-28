import { useNotification } from './hooks/useNotification'

function App() {
  const notify = useNotification()

  return (
    <main className="min-h-screen bg-base-200 p-8">
      <h1 className="text-3xl font-bold">Grow Fund</h1>
      <div className="card mt-6 max-w-sm bg-base-100">
        <div className="card-body">
          <h2 className="card-title">Family trip</h2>
          <progress className="progress progress-primary" value="20" max="100" />
          <button className="btn btn-primary" onClick={() => notify('Money added.')}>
            Add money
          </button>
        </div>
      </div>
    </main>
  )
}

export default App
