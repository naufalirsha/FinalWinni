import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

type RegisterForm = {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
};

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm<Required<RegisterForm>>({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <Head title="Register" />
            <div className="min-h-screen flex">
                {/* Kiri: Full Foto */}
                <div className="hidden md:flex flex-1">
                    <img
                        src="/regisfoto.png"
                        alt="Register Illustration"
                        className="object-cover w-full h-full"
                        style={{ minHeight: '100vh' }}
                    />
                </div>
                {/* Kanan: Form Register */}
                <div className="flex-1 flex items-center justify-center bg-white">
                    <div className="w-full max-w-md rounded-xl shadow-lg p-8">
                        <h2 className="text-2xl font-bold text-center mb-2 text-neutral-900">Create your account</h2>
                        <p className="text-center text-neutral-500 mb-6">Sign up to get started</p>
                        <form onSubmit={submit} className="space-y-5">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-1">Name</label>
                                <input
                                    id="name"
                                    type="text"
                                    required
                                    autoFocus
                                    autoComplete="name"
                                    value={data.name}
                                    onChange={e => setData('name', e.target.value)}
                                    disabled={processing}
                                    placeholder="Full name"
                                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-neutral-900"
                                />
                                {errors.name && <div className="text-red-500 text-xs mt-1">{errors.name}</div>}
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1">Email address</label>
                                <input
                                    id="email"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    value={data.email}
                                    onChange={e => setData('email', e.target.value)}
                                    disabled={processing}
                                    placeholder="email@example.com"
                                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-neutral-900"
                                />
                                {errors.email && <div className="text-red-500 text-xs mt-1">{errors.email}</div>}
                            </div>
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-neutral-700 mb-1">Password</label>
                                <input
                                    id="password"
                                    type="password"
                                    required
                                    autoComplete="new-password"
                                    value={data.password}
                                    onChange={e => setData('password', e.target.value)}
                                    disabled={processing}
                                    placeholder="Password"
                                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-neutral-900"
                                />
                                {errors.password && <div className="text-red-500 text-xs mt-1">{errors.password}</div>}
                            </div>
                            <div>
                                <label htmlFor="password_confirmation" className="block text-sm font-medium text-neutral-700 mb-1">Confirm password</label>
                                <input
                                    id="password_confirmation"
                                    type="password"
                                    required
                                    autoComplete="new-password"
                                    value={data.password_confirmation}
                                    onChange={e => setData('password_confirmation', e.target.value)}
                                    disabled={processing}
                                    placeholder="Confirm password"
                                    className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-neutral-900"
                                />
                                {errors.password_confirmation && <div className="text-red-500 text-xs mt-1">{errors.password_confirmation}</div>}
                            </div>
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full py-2 bg-neutral-900 text-white rounded font-semibold hover:bg-neutral-800 transition"
                            >
                                {processing ? 'Processing...' : 'Create account'}
                            </button>
                        </form>
                        <div className="text-center text-sm text-neutral-500 mt-6">
                            Already have an account?{' '}
                            <a href={route('login')} className="text-blue-600 hover:underline">
                                Log in
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}