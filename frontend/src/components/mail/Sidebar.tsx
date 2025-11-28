"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Inbox, Send, File, AlertOctagon, Trash2,
    Plus, Settings, Shield
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
    { icon: Inbox, label: "Inbox", href: "/mail", count: 3 },
    { icon: Send, label: "Sent", href: "/mail/sent" },
    { icon: File, label: "Drafts", href: "/mail/drafts", count: 1 },
    { icon: AlertOctagon, label: "Spam", href: "/mail/spam" },
    { icon: Trash2, label: "Trash", href: "/mail/trash" },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="w-64 border-r border-white/10 bg-black h-screen flex flex-col p-4">
            <div className="flex items-center gap-2 px-2 mb-8">
                <Shield className="w-6 h-6 text-blue-500" />
                <span className="font-bold text-lg">SecureMail</span>
            </div>

            <button className="w-full bg-blue-600 hover:bg-blue-500 text-white rounded-xl py-3 px-4 flex items-center justify-center gap-2 font-medium mb-6 transition-colors">
                <Plus className="w-5 h-5" />
                New Message
            </button>

            <nav className="flex-1 space-y-1">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                                isActive
                                    ? "bg-white/10 text-white"
                                    : "text-muted-foreground hover:text-white hover:bg-white/5"
                            )}
                        >
                            <div className="flex items-center gap-3">
                                <item.icon className="w-4 h-4" />
                                {item.label}
                            </div>
                            {item.count && (
                                <span className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full">
                                    {item.count}
                                </span>
                            )}
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto pt-4 border-t border-white/10">
                <Link
                    href="/mail/settings"
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-white hover:bg-white/5 transition-colors"
                >
                    <Settings className="w-4 h-4" />
                    Settings
                </Link>
            </div>
        </div>
    );
}
