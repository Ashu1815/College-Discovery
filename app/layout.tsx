import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: 'CollegeFinder — Discover & Compare Colleges',
  description: 'Search, explore, and decide on the right college for you.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col text-slate-900">
        <header className="border-b border-slate-200 bg-white sticky top-0 z-30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
            <Link href="/colleges" className="text-lg font-bold text-brand-600">
              College<span className="text-slate-900">Finder</span>
            </Link>
            <nav className="text-sm text-slate-600">
              <Link href="/colleges" className="hover:text-brand-600 transition-colors">
                Explore Colleges
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-400">
          Built as a demo project — data is sample/seeded, not live.
        </footer>
      </body>
    </html>
  )
}
