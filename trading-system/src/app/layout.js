import './globals.css'

export const metadata = {
  title: 'AI Trading Command Center',
  description: 'Private stock analysis system',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
