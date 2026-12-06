import Link from 'next/link';
import { LogoutButton } from '@/components/LogoutButton';
import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { template: '%s | My Blog', default: 'My Blog' },
  description: 'บล็อกส่วนตัว สร้างด้วย Next.js + TypeScript',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body className="bg-gray-50 min-h-screen">
        <nav className="bg-blue-900 text-white px-8 py-4 flex items-center justify-between gap-4 shadow-lg">
          <div className="flex items-center gap-6 flex-wrap">
            <Link href="/" className="text-xl font-bold text-white hover:text-blue-300 shrink-0">
              📝 My Blog
            </Link>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/posts" className="hover:text-blue-300 transition-colors">
                บทความ
              </Link>
              <Link href="/courses" className="hover:text-blue-300 transition-colors">
                courses
              </Link>
              <Link href="/users" className="hover:text-blue-300 transition-colors">
                ผู้ใช้
              </Link>
              <Link href="/about" className="hover:text-blue-300 transition-colors">
                เกี่ยวกับ
              </Link>

              {/* ลิงก์ที่ทำวันนี้ */}
              <Link href="/calculator" className="hover:text-blue-300 transition-colors">
                Calculator
              </Link>
              <Link href="/blog-spa" className="hover:text-blue-300 transition-colors">
                blog-spa
              </Link>
              <Link href="/my-posts" className="hover:text-blue-300 transition-colors">
                โพสต์ของฉัน
              </Link>
              <Link href="/contact" className="hover:text-blue-300 transition-colors">
                Contact
              </Link>
              <Link href="/blog-spa/new" className="hover:text-blue-300 transition-colors">
                โพสต์ใหม่
              </Link>
              <Link href="/dashboard" className="hover:text-blue-300 transition-colors">
                Dashboard
              </Link>
              <Link href="/login" className="hover:text-blue-300 transition-colors">
                Login
              </Link>
            </div>
          </div>

          <LogoutButton />
        </nav>

        <div className="max-w-4xl mx-auto py-8 px-4">
          {children}
        </div>
        <footer className="text-center py-6 text-gray-400 text-sm border-t mt-8">
          <p>© 2026 My Blog — สร้างด้วย Next.js + TypeScript</p>
          <p className="mt-1">0214321 Web App Design &amp; Development</p>
        </footer>
      </body>
    </html>
  );
}