"use client";

import { Search, Star, Paperclip } from "lucide-react";

const emails = [
    {
        id: 1,
        sender: "Satoshi Nakamoto",
        subject: "Bitcoin: A Peer-to-Peer Electronic Cash System",
        preview: "I've been working on a new electronic cash system that's fully peer-to-peer, with no trusted third party...",
        time: "10:42 AM",
        unread: true,
    },
    {
        id: 2,
        sender: "Vitalik Buterin",
        subject: "Re: Smart Contracts",
        preview: "The idea is to create a decentralized platform that runs smart contracts: applications that run exactly as programmed...",
        time: "Yesterday",
        unread: false,
    },
    {
        id: 3,
        sender: "Alice (alice.eth)",
        subject: "Project Update",
        preview: "Hey, just wanted to share the latest progress on the secure mail app. The encryption module is ready for review.",
        time: "Nov 24",
        unread: false,
        hasAttachment: true,
    },
];

export default function MailPage() {
    return (
        <div className="flex h-full">
            {/* Mail List */}
            <div className="w-96 border-r border-white/10 flex flex-col">
                <div className="p-4 border-b border-white/10">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search"
                            className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-blue-500/50 transition-colors"
                        />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {emails.map((email) => (
                        <div
                            key={email.id}
                            className={`p-4 border-b border-white/5 cursor-pointer hover:bg-white/5 transition-colors ${email.unread ? "bg-blue-900/10" : ""}`}
                        >
                            <div className="flex justify-between items-start mb-1">
                                <span className={`text-sm font-medium ${email.unread ? "text-white" : "text-muted-foreground"}`}>
                                    {email.sender}
                                </span>
                                <span className="text-xs text-muted-foreground">{email.time}</span>
                            </div>
                            <div className="text-sm font-medium mb-1 truncate">{email.subject}</div>
                            <div className="text-xs text-muted-foreground line-clamp-2">{email.preview}</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Mail View (Placeholder for selected email) */}
            <div className="flex-1 flex flex-col bg-zinc-950/50">
                <div className="p-6 border-b border-white/10 flex justify-between items-center">
                    <div>
                        <h2 className="text-xl font-bold mb-2">Bitcoin: A Peer-to-Peer Electronic Cash System</h2>
                        <div className="flex items-center gap-2 text-sm">
                            <span className="font-medium">Satoshi Nakamoto</span>
                            <span className="text-muted-foreground">&lt;satoshi@gmx.com&gt;</span>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                            <Star className="w-5 h-5 text-muted-foreground" />
                        </button>
                    </div>
                </div>
                <div className="flex-1 p-8 overflow-y-auto">
                    <div className="prose prose-invert max-w-none">
                        <p>I've been working on a new electronic cash system that's fully peer-to-peer, with no trusted third party.</p>
                        <p>The paper is available at: <a href="#" className="text-blue-400 hover:underline">http://bitcoin.org/bitcoin.pdf</a></p>
                        <p>The main properties:</p>
                        <ul>
                            <li>Double-spending is prevented with a peer-to-peer network.</li>
                            <li>No mint or other trusted parties.</li>
                            <li>Participants can be anonymous.</li>
                            <li>New coins are made from Hashcash style proof-of-work.</li>
                            <li>The proof-of-work for new coin generation also powers the network to prevent double-spending.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
