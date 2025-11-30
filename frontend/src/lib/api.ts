const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export const api = {
    auth: {
        register: async (username: string, password: string, publicKey: string) => {
            const res = await fetch(`${API_BASE_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password, publicKey }), // Note: In real app, publicKey should be part of registration
            });
            if (!res.ok) throw new Error(await res.text());
            return res.json();
        },
        login: async (username: string, password: string) => {
            const res = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });
            if (!res.ok) throw new Error(await res.text());
            return res.json();
        },
    },
    mail: {
        send: async (senderId: string, recipientUsername: string, encryptedSubject: string, encryptedBody: string) => {
            const res = await fetch(`${API_BASE_URL}/mail/send`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ senderId, recipientUsername, encryptedSubject, encryptedBody }),
            });
            if (!res.ok) throw new Error(await res.text());
            return res.json();
        },
        getInbox: async (userId: string) => {
            const res = await fetch(`${API_BASE_URL}/mail/inbox/${userId}`);
            if (!res.ok) throw new Error(await res.text());
            return res.json();
        },
        toggleStar: async (emailId: number, isStarred: boolean) => {
            const res = await fetch(`${API_BASE_URL}/mail/${emailId}/star`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ isStarred }),
            });
            if (!res.ok) throw new Error("Failed to toggle star");
            return res.json();
        },
    },
    keys: {
        getPublicKey: async (username: string) => {
            const res = await fetch(`${API_BASE_URL}/mail/keys/${username}`);
            if (!res.ok) throw new Error(await res.text());
            return res.json();
        }
    }
};

