export const metadata = {
  title: 'Quantal Bot - Advanced AI Agent',
  description: 'The most advanced AI agent for everyone.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
