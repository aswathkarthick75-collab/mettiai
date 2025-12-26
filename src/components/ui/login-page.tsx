import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Mail, Lock, LogIn, Github, Twitter } from 'lucide-react';

interface LoginPageProps {
    onLogin: () => void;
}

const LoginPage = ({ onLogin }: LoginPageProps) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onLogin();
    };

    return (
        <div className="w-full max-w-md mx-auto p-8 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
                <p className="text-blue-100/60">Enter your details to access the dashboard</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium text-blue-100/80 ml-1">Email</label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-100/40" />
                        <input
                            type="email"
                            placeholder="name@example.com"
                            className="w-full h-12 pl-12 pr-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-blue-100/80 ml-1">Password</label>
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-100/40" />
                        <input
                            type="password"
                            placeholder="••••••••"
                            className="w-full h-12 pl-12 pr-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 group"
                >
                    Sign In
                    <LogIn className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
            </form>

            <div className="mt-8 flex items-center gap-4">
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-xs text-white/30 uppercase tracking-wider font-semibold">Or continue with</span>
                <div className="h-px flex-1 bg-white/10" />
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
                <Button variant="outline" className="h-12 bg-white/5 border-white/10 text-white hover:bg-white/10 rounded-xl">
                    <Github className="w-5 h-5 mr-2" />
                    Github
                </Button>
                <Button variant="outline" className="h-12 bg-white/5 border-white/10 text-white hover:bg-white/10 rounded-xl">
                    <Twitter className="w-5 h-5 mr-2" />
                    Twitter
                </Button>
            </div>

            <p className="mt-10 text-center text-sm text-blue-100/40">
                Don't have an account?{' '}
                <span className="text-blue-400 font-semibold cursor-pointer hover:underline">Sign Up</span>
            </p>
        </div>
    );
};

export default LoginPage;
