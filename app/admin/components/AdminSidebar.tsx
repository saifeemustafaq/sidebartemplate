'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navigation = [
  {
    name: 'Sidebar Management',
    href: '/admin/sidebar-management',
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
      </svg>
    ),
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <div className="bg-red-900 text-white w-64 min-h-screen flex flex-col">
      <div className="p-4 border-b border-red-800">
        <Link href="/admin" className="block">
          <h2 className="text-lg font-semibold text-white">Admin Panel</h2>
          <p className="text-sm text-red-200">Portal Management</p>
        </Link>
      </div>
      
      <nav className="flex-1 px-4 py-4 space-y-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`
                flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200
                ${
                  isActive
                    ? 'bg-red-600 text-white'
                    : 'text-red-200 hover:bg-red-800 hover:text-white'
                }
              `}
            >
              <span className="mr-3">
                {item.icon}
              </span>
              {item.name}
            </Link>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-red-800">
        <Link 
          href="/"
          className="flex items-center text-sm text-red-200 hover:text-white transition-colors"
        >
          <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Main Site
        </Link>
        <div className="text-xs text-red-300 mt-2">
          © 2024 Admin Panel
        </div>
      </div>
    </div>
  );
}
