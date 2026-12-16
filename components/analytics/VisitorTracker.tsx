"use client";

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function VisitorTracker() {
    const pathname = usePathname();

    useEffect(() => {
        // Do not track visits on admin or orders pages
        if (!pathname || pathname.startsWith('/admin') || pathname.startsWith('/orders')) return;

        try {
            // Keep a consistent visitor session token in sessionStorage (or localStorage)
            let sessionId = localStorage.getItem('shapes_visitor_id');
            if (!sessionId) {
                sessionId = 'v_' + Math.random().toString(36).substring(2) + Date.now().toString(36);
                localStorage.setItem('shapes_visitor_id', sessionId);
            }

            // Ping the tracking endpoint (fire and forget)
            fetch('/api/track-visit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ pathname, sessionId }),
                keepalive: true,
            }).catch(() => {
                // Silently ignore errors
            });
        } catch {
            // Silently ignore in private browsing / blocked storage
        }
    }, [pathname]);

    return null;
}
