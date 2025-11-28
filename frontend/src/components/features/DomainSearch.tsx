"use client";

import { useState } from "react";
import { Search, Loader2, Check, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function DomainSearch() {
    const [query, setQuery] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<{ available: boolean; price?: string; eth?: string } | null>(null);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query) return;

        setLoading(true);
        setResult(null);

        // Simulate API delay
        setTimeout(() => {
            const isAvailable = Math.random() > 0.3;
            setLoading(false);
            setResult({
                available: isAvailable,
                price: isAvailable ? "$19.99" : undefined,
                eth: isAvailable ? "0.012 ETH" : undefined,
            });
        }, 1500);
    };

    return (
        <div className="w-full max-w-2xl mx-auto">
            <form onSubmit={handleSearch} className="relative flex items-center">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Find your identity (e.g. satoshi.eth)"
                    className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-6 pr-14 text-lg focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all"
                />
                <button
                    type="submit"
                    disabled={loading}
                    className="absolute right-2 p-2 bg-blue-600 rounded-full hover:bg-blue-500 disabled:opacity-50 transition-colors"
                >
                    {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Search className="w-6 h-6" />}
                </button>
            </form>

            <AnimatePresence>
                {result && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="mt-4 p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md flex items-center justify-between"
                    >
                        <div className="flex items-center gap-3">
                            {result.available ? (
                                <div className="bg-green-500/20 p-2 rounded-full">
                                    <Check className="w-5 h-5 text-green-500" />
                                </div>
                            ) : (
                                <div className="bg-red-500/20 p-2 rounded-full">
                                    <X className="w-5 h-5 text-red-500" />
                                </div>
                            )}
                            <div>
                                <div className="font-medium text-lg">{query}</div>
                                <div className={`text-sm ${result.available ? "text-green-400" : "text-red-400"}`}>
                                    {result.available ? "Available" : "Taken"}
                                </div>
                            </div>
                        </div>

                        {result.available && (
                            <div className="text-right">
                                <div className="text-xl font-bold">{result.price}</div>
                                <div className="text-xs text-muted-foreground">{result.eth}</div>
                                <button className="mt-1 text-xs bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full transition-colors">
                                    Register
                                </button>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
