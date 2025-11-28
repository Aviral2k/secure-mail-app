"use client";

import Link from "next/link";
import { Shield, Wallet, Mail, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginPage() {
    return (
        <div className="min-h-screen bg-black text-white flex">
            {/* Left Side - Form */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 md:px-24 relative z-10">
                <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 font-semibold text-xl">
                    <Shield className="w-6 h-6 text-blue-500" />
                    <span>SecureMail</span>
                </Link>

                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="text-4xl font-bold mb-2">Welcome Back</h1>
                    <p className="text-muted-foreground mb-10">Access your encrypted vault.</p>

                    <div className="space-y-4">
                        <button className="w-full py-4 rounded-xl bg-white text-black font-bold flex items-center justify-center gap-3 hover:bg-gray-200 transition-colors">
                            <Wallet className="w-5 h-5" />
                            Connect Wallet
                        </button>

                        <div className="relative py-4">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-white/10"></div>
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-black px-2 text-muted-foreground">Or continue with email</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <input
                                type="email"
                                placeholder="name@securemail.com"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500/50 transition-colors"
                            />
                            <input
                                type="password"
                                placeholder="Password"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500/50 transition-colors"
                            />
                            <Link href="/mail">
                                <button className="w-full mt-4 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold flex items-center justify-center gap-2 transition-colors">
                                    <Mail className="w-5 h-5" />
                                    Sign In
                                    <ArrowRight className="w-4 h-4" />
                                </button>
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Right Side - Visual */}
            <div className="hidden lg:block w-1/2 relative overflow-hidden bg-zinc-900">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/40 via-black to-black" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" />
                </div>
                <div className="relative z-10 h-full flex items-center justify-center p-12">
                    <div className="glass p-8 rounded-3xl max-w-md">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600" />
                            <div>
                                <div className="font-bold">Alice.eth</div>
                                <div className="text-xs text-muted-foreground">0x71C...9A2</div>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="h-4 bg-white/10 rounded w-3/4" />
                            <div className="h-4 bg-white/10 rounded w-full" />
                            <div className="h-4 bg-white/10 rounded w-5/6" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
