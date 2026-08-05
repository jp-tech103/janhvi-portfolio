import './globals.css';

export const metadata = {
  title: 'Janhvi Patel — Frontend Engineer',
  description:
    'Frontend Engineer with 4 years of experience building scalable Web & Mobile apps with React.js, Next.js, React Native and Flutter.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" /> 
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-base text-slate-200 antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}
