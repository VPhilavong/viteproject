function About() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center space-y-6 max-w-2xl px-4">
        <h1 className="text-4xl font-bold text-foreground">
          About Us
        </h1>
        <div className="space-y-4 text-muted-foreground">
          <p className="text-lg">
            Welcome to our amazing project! This is a modern React application built with cutting-edge technologies.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
            <div className="p-6 bg-muted rounded-lg">
              <h3 className="text-xl font-semibold text-foreground mb-2">🚀 Technologies</h3>
              <ul className="text-left space-y-1">
                <li>• React 18</li>
                <li>• TypeScript</li>
                <li>• Vite</li>
                <li>• Tailwind CSS</li>
                <li>• shadcn/ui</li>
              </ul>
            </div>
            <div className="p-6 bg-muted rounded-lg">
              <h3 className="text-xl font-semibold text-foreground mb-2">✨ Features</h3>
              <ul className="text-left space-y-1">
                <li>• Fast development</li>
                <li>• Modern UI components</li>
                <li>• Type safety</li>
                <li>• Responsive design</li>
                <li>• Hot module reload</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="pt-4">
          <button className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
            Get Started
          </button>
        </div>
      </div>
    </div>
  )
}

export default About
