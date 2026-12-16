import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(req: Request) {
    try {
        const { pathname, sessionId } = await req.json().catch(() => ({}));

        // Ignore admin and orders pages from visitor tracking
        if (!pathname || pathname.startsWith('/admin') || pathname.startsWith('/orders')) {
            return NextResponse.json({ skipped: true });
        }

        const supabase = createClient(
            process.env.NEXT_PUBLIC_SUPABASE_URL!,
            process.env.SUPABASE_SERVICE_ROLE_KEY!
        );

        // Get IP and User-Agent
        const forwarded = req.headers.get('x-forwarded-for');
        const ip = forwarded ? forwarded.split(',')[0].trim() : (req.headers.get('x-real-ip') || 'unknown');
        const userAgent = req.headers.get('user-agent') || 'unknown';

        // Simple hash/identifier combining IP + User Agent or fallback to client sessionId
        const visitorId = sessionId || `${ip}-${userAgent.slice(0, 30)}`;
        const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD

        // Insert into site_visits
        await supabase.from('site_visits').insert([{
            visitor_id: visitorId,
            visit_date: today,
            pathname: pathname,
            user_agent: userAgent.slice(0, 200),
        }]);

        return NextResponse.json({ success: true });
    } catch {
        // Fail silently so visitor experience is never affected
        return NextResponse.json({ success: false }, { status: 200 });
    }
}
