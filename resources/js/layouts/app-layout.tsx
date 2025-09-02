import AppLayoutTemplate from '@/layouts/app/app-sidebar-layout';
import NavAtas from '@/components/nav-atas';
import { type BreadcrumbItem } from '@/types';
import { type ReactNode } from 'react';

interface AppLayoutProps {
    children: ReactNode;
    breadcrumbs?: BreadcrumbItem[];
}

export default function AppLayout({ children, breadcrumbs }: { children: React.ReactNode; breadcrumbs?: any }) {
    return (
        <div className="min-h-screen bg-neutral-50">
            <NavAtas />
            <main>
                {/* Jika ingin menampilkan breadcrumbs */}
                {breadcrumbs && (
                    <div className="max-w-7xl mx-auto px-4 py-2 text-sm text-neutral-500">
                        {breadcrumbs.map((item: any, idx: number) => (
                            <span key={idx}>
                                {idx > 0 && ' / '}
                                <a href={item.href} className="hover:underline">{item.title}</a>
                            </span>
                        ))}
                    </div>
                )}
                {children}
            </main>
        </div>
    );
}

