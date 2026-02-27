import MomentumTasks from '@/components/MomentumTasks';

export default function Home() {
  return (
    <main className="min-h-screen bg-background py-12 px-4 md:px-6">
      <div className="max-w-2xl mx-auto space-y-8">
        <header className="text-center space-y-2 animate-fade-in">
          <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">
            Momentum Tasks
          </h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Manage your daily tasks with focus and tranquility.
          </p>
        </header>
        
        <MomentumTasks />

        <footer className="text-center pt-8 text-sm text-muted-foreground/60 animate-fade-in [animation-delay:400ms]">
          <p>© {new Date().getFullYear()} Momentum Tasks. Your space for efficiency.</p>
        </footer>
      </div>
    </main>
  );
}