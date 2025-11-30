"use client";

import { Search, Star, Paperclip, PenSquare, Send, Loader2, RefreshCw, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { api } from "@/lib/api";
import { importPrivateKey, decryptMessage, importPublicKey, encryptMessage } from "@/lib/security";

interface Email {
    id: number;
    senderId: string;
    senderUsername?: string; // We might need to fetch this or just show ID for now
    encryptedSubject: string;
    encryptedBody: string;
    createdAt: string;
    subject?: string; // Decrypted
    preview?: string; // Decrypted
    body?: string; // Decrypted
    unread?: boolean;
    isStarred?: boolean;
}

export default function MailPage() {
    const router = useRouter();
    const [emails, setEmails] = useState<Email[]>([]);
    const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
    const [loading, setLoading] = useState(true);
    const [privateKey, setPrivateKey] = useState<CryptoKey | null>(null);
    const [username, setUsername] = useState("");

    // Compose State
    const [isComposing, setIsComposing] = useState(false);
    const [recipient, setRecipient] = useState("");
    const [subject, setSubject] = useState("");
    const [body, setBody] = useState("");
    const [sending, setSending] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    const handleLogout = () => {
        localStorage.clear();
        router.push("/login");
    };

    const toggleStar = async (e: React.MouseEvent, email: Email) => {
        e.stopPropagation();
        try {
            const newStatus = !email.isStarred;
            // Optimistic update
            setEmails(emails.map(em => em.id === email.id ? { ...em, isStarred: newStatus } : em));
            if (selectedEmail?.id === email.id) {
                setSelectedEmail({ ...selectedEmail, isStarred: newStatus });
            }
            await api.mail.toggleStar(email.id, newStatus);
        } catch (err) {
            console.error("Failed to toggle star", err);
            // Revert on failure
            setEmails(emails.map(em => em.id === email.id ? { ...em, isStarred: !email.isStarred } : em));
        }
    };

    const filteredEmails = emails.filter(email =>
        email.subject?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        email.senderId.toLowerCase().includes(searchQuery.toLowerCase())
    );

    useEffect(() => {
        const loadData = async () => {
            const storedUserId = localStorage.getItem("userId");
            const storedUsername = localStorage.getItem("username");
            const storedPrivateKeyStr = localStorage.getItem("privateKey");

            if (!storedUserId || !storedPrivateKeyStr) {
                router.push("/login");
                return;
            }

            setUsername(storedUsername || "");

            try {
                const key = await importPrivateKey(storedPrivateKeyStr);
                setPrivateKey(key);
                await fetchInbox(storedUserId, key);
            } catch (err) {
                console.error("Failed to load keys or inbox", err);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, [router]);

    const fetchInbox = async (userId: string, key: CryptoKey) => {
        try {
            const rawEmails = await api.mail.getInbox(userId);

            // Decrypt emails
            const decryptedEmails = await Promise.all(rawEmails.map(async (email: any) => {
                try {
                    const subject = await decryptMessage(key, email.encryptedSubject);
                    const body = await decryptMessage(key, email.encryptedBody);
                    return {
                        ...email,
                        subject,
                        preview: body.substring(0, 100) + "...",
                        body, // Store full decrypted body
                        unread: true // For prototype, assume all fetched are unread or just don't track state
                    };
                } catch (e) {
                    console.error("Failed to decrypt email", email.id, e);
                    return {
                        ...email,
                        subject: "Decryption Failed",
                        preview: "Could not decrypt message",
                        body: "Could not decrypt message"
                    };
                }
            }));

            setEmails(decryptedEmails);
        } catch (err) {
            console.error("Failed to fetch inbox", err);
        }
    };

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        setSending(true);
        try {
            const storedUserId = localStorage.getItem("userId");
            if (!storedUserId) throw new Error("Not logged in");

            // 1. Get Recipient Public Key
            const { publicKey: recipientPublicKeyStr } = await api.keys.getPublicKey(recipient);
            const recipientKey = await importPublicKey(recipientPublicKeyStr);

            // 2. Encrypt
            const encryptedSubject = await encryptMessage(recipientKey, subject);
            const encryptedBody = await encryptMessage(recipientKey, body);

            // 3. Send
            await api.mail.send(storedUserId, recipient, encryptedSubject, encryptedBody);

            setIsComposing(false);
            setRecipient("");
            setSubject("");
            setBody("");
            alert("Encrypted message sent!");
        } catch (err: any) {
            alert("Failed to send: " + err.message);
        } finally {
            setSending(false);
        }
    };

    if (loading) {
        return <div className="h-screen flex items-center justify-center bg-black text-white"><Loader2 className="w-8 h-8 animate-spin" /></div>;
    }

    return (
        <div className="flex h-screen bg-black text-white overflow-hidden">
            {/* Mail List */}
            <div className="w-96 border-r border-white/10 flex flex-col bg-zinc-900/50">
                <div className="p-4 border-b border-white/10 space-y-4">
                    <div className="flex justify-between items-center">
                        <h1 className="font-bold text-lg">Inbox</h1>
                        <button
                            onClick={() => setIsComposing(true)}
                            className="p-2 bg-blue-600 rounded-lg hover:bg-blue-500 transition-colors"
                        >
                            <PenSquare className="w-5 h-5" />
                        </button>
                        <button
                            onClick={handleLogout}
                            className="p-2 bg-red-600/20 text-red-500 rounded-lg hover:bg-red-600/30 transition-colors"
                            title="Logout"
                        >
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-blue-500/50 transition-colors"
                        />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {emails.length === 0 ? (
                        <div className="p-8 text-center text-muted-foreground text-sm">No emails found</div>
                    ) : (
                        filteredEmails.map((email) => (
                            <div
                                key={email.id}
                                onClick={() => setSelectedEmail(email)}
                                className={`p-4 border-b border-white/5 cursor-pointer hover:bg-white/5 transition-colors ${selectedEmail?.id === email.id ? "bg-white/10" : ""}`}
                            >
                                <div className="flex justify-between items-start mb-1">
                                    <span className="text-sm font-medium text-white">
                                        {email.senderId}
                                    </span>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs text-muted-foreground">{new Date(email.createdAt).toLocaleDateString()}</span>
                                        <button
                                            onClick={(e) => toggleStar(e, email)}
                                            className={`hover:text-yellow-400 transition-colors ${email.isStarred ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground"}`}
                                        >
                                            <Star className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                                <div className="text-sm font-medium mb-1 truncate">{email.subject}</div>
                                <div className="text-xs text-muted-foreground line-clamp-2">{email.preview}</div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Mail View */}
            <div className="flex-1 flex flex-col bg-black relative">
                {selectedEmail ? (
                    <>
                        <div className="p-6 border-b border-white/10 flex justify-between items-center">
                            <div>
                                <h2 className="text-xl font-bold mb-2">{selectedEmail.subject}</h2>
                                <div className="flex items-center gap-2 text-sm">
                                    <span className="font-medium">From: {selectedEmail.senderId}</span>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={(e) => selectedEmail && toggleStar(e, selectedEmail)}
                                    className={`p-2 hover:bg-white/10 rounded-lg transition-colors ${selectedEmail.isStarred ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground"}`}
                                >
                                    <Star className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                        <div className="flex-1 p-8 overflow-y-auto">
                            <div className="prose prose-invert max-w-none whitespace-pre-wrap">
                                {selectedEmail.body}
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex items-center justify-center text-muted-foreground">
                        Select an email to read
                    </div>
                )}

                {/* Compose Modal Overlay */}
                {isComposing && (
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="bg-zinc-900 border border-white/10 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden"
                        >
                            <div className="p-4 border-b border-white/10 flex justify-between items-center bg-zinc-800/50">
                                <h3 className="font-bold">Compose Encrypted Message</h3>
                                <button onClick={() => setIsComposing(false)} className="text-muted-foreground hover:text-white">✕</button>
                            </div>
                            <form onSubmit={handleSend} className="p-6 space-y-4">
                                <div>
                                    <label className="block text-xs font-medium text-muted-foreground mb-1">To (Username)</label>
                                    <input
                                        type="text"
                                        value={recipient}
                                        onChange={(e) => setRecipient(e.target.value)}
                                        className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                                        placeholder="alice"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-muted-foreground mb-1">Subject</label>
                                    <input
                                        type="text"
                                        value={subject}
                                        onChange={(e) => setSubject(e.target.value)}
                                        className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500"
                                        placeholder="Secret Project"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-medium text-muted-foreground mb-1">Message</label>
                                    <textarea
                                        value={body}
                                        onChange={(e) => setBody(e.target.value)}
                                        className="w-full h-64 bg-black/50 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-blue-500 resize-none"
                                        placeholder="Write your encrypted message..."
                                        required
                                    />
                                </div>
                                <div className="flex justify-end gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setIsComposing(false)}
                                        className="px-4 py-2 rounded-lg hover:bg-white/10 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={sending}
                                        className="px-6 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg font-medium flex items-center gap-2 disabled:opacity-50"
                                    >
                                        {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                                        Encrypt & Send
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </div>
        </div>
    );
}
