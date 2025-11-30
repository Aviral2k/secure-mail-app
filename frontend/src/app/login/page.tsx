"use client";

import Link from "next/link";
import { Shield, Wallet, Mail, ArrowRight, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { generateKeyPair, exportKey, exportPrivateKey } from "@/lib/security";

declare global {
    interface Window {
        ethereum: any;
    }
}

export default function LoginPage() {
    const router = useRouter();
    const [isLogin, setIsLogin] = useState(true);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const connectWallet = async () => {
        if (typeof window.ethereum !== 'undefined') {
            try {
                const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
                if (accounts.length > 0) {
                    setUsername(accounts[0]); // Use address as username
                    setIsLogin(false); // Switch to registration to create account with this address
                }
            } catch (err: any) {
                setError("Failed to connect wallet: " + err.message);
            }
        } else {
            setError("Please install MetaMask!");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            if (isLogin) {
                const res = await api.auth.login(username, password);
                // In a real app, we would decrypt the private key here or prompt user to import it.
                // For this prototype, we assume the user is on the same device or we just warn them.
                localStorage.setItem("userId", String(res.user.id));
                localStorage.setItem("username", res.user.username);
                // Note: We don't have the private key if they logged in on a new device!
                // This is a known limitation of this prototype.
                router.push("/mail");
            } else {
                // Registration
                const keys = await generateKeyPair();
                const publicKeyStr = await exportKey(keys.publicKey);
                const privateKeyStr = await exportPrivateKey(keys.privateKey);

                const res = await api.auth.register(username, password, publicKeyStr);

                localStorage.setItem("userId", String(res.id));
                localStorage.setItem("username", res.username);
                localStorage.setItem("privateKey", privateKeyStr); // Storing securely in local storage for prototype

                router.push("/mail");
            }
        } catch (err: any) {
            setError(err.message || "An error occurred");
        } finally {
            setLoading(false);
        }
    };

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
                    <h1 className="text-4xl font-bold mb-2">{isLogin ? "Welcome Back" : "Create Account"}</h1>
                    <p className="text-muted-foreground mb-10">
                        {isLogin ? "Access your encrypted vault." : "Generate your military-grade identity."}
                    </p>

                    <div className="space-y-4">
                        <button
                            onClick={connectWallet}
                            className="w-full py-4 rounded-xl bg-white text-black font-bold flex items-center justify-center gap-3 hover:bg-gray-200 transition-colors"
                        >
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

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input
                                type="text"
                                placeholder="Username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500/50 transition-colors"
                                required
                            />
                            <input
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500/50 transition-colors"
                                required
                            />

                            {error && <p className="text-red-500 text-sm">{error}</p>}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full mt-4 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                            >
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Mail className="w-5 h-5" />}
                                {isLogin ? "Sign In" : "Create Account"}
                                {!loading && <ArrowRight className="w-4 h-4" />}
                            </button>
                        </form>

                        <p className="text-center text-sm text-muted-foreground mt-4">
                            {isLogin ? "Don't have an account? " : "Already have an account? "}
                            <button
                                onClick={() => setIsLogin(!isLogin)}
                                className="text-blue-400 hover:underline"
                            >
                                {isLogin ? "Sign Up" : "Sign In"}
                            </button>
                        </p>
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
