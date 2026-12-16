"use client";

import Script from 'next/script';
import { usePathname } from 'next/navigation';

export default function AnalyticsScripts() {
    const pathname = usePathname();

    // Exclude /admin and /orders from all third-party tracking
    if (pathname?.startsWith('/admin') || pathname?.startsWith('/orders')) {
        return null;
    }

    return (
        <>
            {/* Google Tag Manager */}
            <Script
                src="https://www.googletagmanager.com/gtm.js?id=GTM-N64CNWL2"
                strategy="lazyOnload"
            />
            <Script id="google-tag-manager" strategy="lazyOnload">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                `}
            </Script>
            {/* Microsoft Clarity */}
            <Script id="microsoft-clarity" strategy="lazyOnload">
                {`
                    (function(c,l,a,r,i,t,y){
                        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                    })(window, document, "clarity", "script", "zsj3lomnbj");
                `}
            </Script>
        </>
    );
}
