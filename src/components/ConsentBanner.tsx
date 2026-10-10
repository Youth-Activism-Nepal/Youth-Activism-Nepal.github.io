"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    OPEN_CONSENT_EVENT,
    getStoredConsent,
    isLikelyConsentRegion,
    saveConsent,
    type ConsentChoice,
} from "@/lib/analytics";

export default function ConsentBanner() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (!getStoredConsent() && isLikelyConsentRegion()) {
            setIsOpen(true);
        }

        const open = () => setIsOpen(true);
        window.addEventListener(OPEN_CONSENT_EVENT, open);
        return () => window.removeEventListener(OPEN_CONSENT_EVENT, open);
    }, []);

    if (!isOpen) return null;

    const choose = (choice: ConsentChoice) => {
        saveConsent(choice);
        setIsOpen(false);
    };

    return (
        <div
            role="dialog"
            aria-labelledby="consent-title"
            className="fixed inset-x-0 bottom-0 z-[100] p-4 sm:p-6"
        >
            <div className="mx-auto max-w-3xl rounded-2xl bg-white p-5 text-textBlue shadow-2xl ring-1 ring-black/10 sm:flex sm:items-center sm:gap-6 sm:p-6">
                <div className="flex-1">
                    <h2 id="consent-title" className="font-bold">
                        Cookies and analytics
                    </h2>
                    <p className="mt-1 text-sm text-textBlue/80">
                        With your permission, we use Google Analytics cookies
                        to understand how visitors use our website. You can
                        change your choice at any time from &ldquo;Cookie
                        settings&rdquo; in the footer. Read our{" "}
                        <Link href="/privacy-policy/" className="underline">
                            Privacy Policy
                        </Link>
                        .
                    </p>
                </div>
                <div className="mt-4 flex gap-3 sm:mt-0 sm:shrink-0">
                    <button
                        type="button"
                        onClick={() => choose("denied")}
                        className="flex-1 rounded-md border border-textBlue px-4 py-2 text-sm font-semibold text-textBlue hover:bg-textBlue/5"
                    >
                        Reject
                    </button>
                    <button
                        type="button"
                        onClick={() => choose("granted")}
                        className="flex-1 rounded-md border border-textBlue bg-textBlue px-4 py-2 text-sm font-semibold text-white hover:bg-textBlue/90"
                    >
                        Accept
                    </button>
                </div>
            </div>
        </div>
    );
}
