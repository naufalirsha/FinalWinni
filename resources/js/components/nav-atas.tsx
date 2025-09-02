import { Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function NavAtas() {
    const [search, setSearch] = useState('');
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const handleLogout = () => {
        router.post(route('logout'), {}, {
            onFinish: () => {
                router.visit(route('login'));
            },
        });
    };

    return (
        <header className="bg-white border-b shadow-sm">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
                {/* Logo */}
                                <span className="font-bold text-lg">
                                    <span className="text-purple-400">Echoe</span><span className="text-gray-400">Z</span>
                                </span>
                {/* Menu */}
                <nav className="flex gap-6 text-neutral-700 text-sm">
                    <Link href="/dashboard" className="hover:underline">Home</Link>
                    <Link href="/politics" className="hover:underline">Politics</Link>
                    <Link href="/business" className="hover:underline">Business</Link>
                    <Link href="/sports" className="hover:underline">Sports</Link>
                </nav>
                {/* Dropdown User */}
                <div className="flex items-center gap-4 relative">
                    <div className="relative">
                        <button
                            type="button"
                            className="text-neutral-700 text-sm hover:underline cursor-pointer px-2 py-1 rounded"
                            onClick={() => setDropdownOpen((open) => !open)}
                        >
                            user
                        </button>
                        {dropdownOpen && (
                            <div className="absolute right-0 mt-2 w-32 bg-white border rounded shadow-lg z-10">
                                <Link
                                    href="/user"
                                    className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
                                    onClick={() => setDropdownOpen(false)}
                                >
                                    Profile
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="block w-full text-left px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100"
                                >
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}