import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

type LoginForm = {
    email: string;
    password: string;
    remember: boolean;
};

export default function Login() {
    const { data, setData, post, processing, errors, reset } = useForm<Required<LoginForm>>({
        email: '',
        password: '',
        remember: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="Login" />
            <div className="min-h-screen flex">
                {/* Kiri: Full Foto */}
                <div className="hidden md:flex flex-1">
                    <img
                        src="/loginfoto.png"
                        alt="Login Illustration"
                        className="object-cover w-full h-full"
                        style={{ minHeight: '100vh' }}
                    />
                </div>
                {/* Kanan: form login */}
                <div className="flex-1 flex flex-col items-center justify-center bg-[#f4f4f4]">
                    <h2 className="text-3xl font-bold mb-2 text-neutral-800 text-center">Welcome Back</h2>
                    <p className="mb-8 text-center text-neutral-500">Please sign in to your account</p>
                    <form onSubmit={submit} className="bg-white rounded-lg shadow p-8 w-full max-w-md space-y-5">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1">Email Address</label>
                            <input
                                id="email"
                                type="email"
                                required
                                autoFocus
                                autoComplete="email"
                                value={data.email}
                                onChange={e => setData('email', e.target.value)}
                                placeholder="your@gmail.com"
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
                                autoComplete="current-password"
                                value={data.password}
                                onChange={e => setData('password', e.target.value)}
                                placeholder="Password"
                                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-neutral-900"
                            />
                            {errors.password && <div className="text-red-500 text-xs mt-1">{errors.password}</div>}
                        </div>
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full py-2 bg-[#151a23] text-white rounded font-semibold hover:bg-neutral-800 transition"
                        >
                            {processing ? 'Processing...' : 'Sign In'}
                        </button>
                    </form>
                    <div className="text-center text-sm text-neutral-500 mt-6">
                        Don't have an account?{' '}
                        <a href={route('register')} className="text-blue-600 hover:underline">
                            Sign Up
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
}