import Link from "next/link";
import { Shield, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/50 backdrop-blur-md">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 font-semibold text-xl tracking-tight">
                    <Shield className="w-6 h-6 text-blue-500" />
                    <span>SecureMail</span>
                </Link>

                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
                    <Link href="#features" className="hover:text-foreground transition-colors">Features</Link>
                    <Link href="#pricing" className="hover:text-foreground transition-colors">Pricing</Link>
                    <Link href="#domains" className="hover:text-foreground transition-colors">Domains</Link>
                </div>

                <div className="flex items-center gap-4">
                    <Link href="/login" className="text-sm font-medium hover:text-primary/80 transition-colors">
                        Log in
                    </Link>
                    <button className="bg-white text-black px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors">
                        Get Started
                    </button>
                </div>
            </div>
        </nav>
    );
}
