import '../globals.css'
import { Inter } from 'next/font/google'
import type { Metadata } from 'next'

const inter = Inter({ subsets: ['latin'] })

// Same saved preference and 7am–7pm daylight rule as the rest of the site.
const themeScript = `(() => {
  let override;
  try { override = localStorage.getItem('themeOverride'); } catch {}
  const hour = new Date().getHours();
  const dark = override === 'dark' || (override !== 'light' && (hour < 7 || hour >= 19));
  document.documentElement.classList.toggle('dark', dark);
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
})();`

export const metadata: Metadata = {
  title: 'Forsey Family',
  robots: { index: false, follow: false },
  icons: { icon: [{ url: '/favicon.ico', sizes: '32x32' }] },
}

export default function FamilyLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}
