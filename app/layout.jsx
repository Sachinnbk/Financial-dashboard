import './globals.css'
export const metadata = {
  title: 'Financial Dashboard',
  description: 'Assignment dashboard'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
