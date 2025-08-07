import { useState } from 'react'

function Home() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-foreground">
          Home Page
        </h1>
        <div className="card">
          <button 
            onClick={() => setCount((count) => count + 1)}
            className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
          >
            count is {count}
          </button>
          <p className="mt-4 text-muted-foreground">
            Edit <code className="bg-muted px-1 py-0.5 rounded">src/pages/Home.tsx</code> and save to test HMR
          </p>
        </div>
        <p className="text-muted-foreground">
          Welcome to the Home page!
        </p>
      </div>
    </div>
  )
}

export default Home
