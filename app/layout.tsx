import './globals.css'

export const metadata = {
  title: 'Dominoes',
  description: 'A domino cards application',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}