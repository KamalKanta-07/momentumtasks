import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Momentum Tasks | Mindful Task Management',
  description: 'A modern and efficient to-do list for managing daily tasks with focus and tranquility.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground selection:bg-accent/30 selection:text-primary">
        {children}
      </body>
    </html>
  );
}