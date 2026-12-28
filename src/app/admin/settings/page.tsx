"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { adminFetch, getAdminToken } from "@/lib/adminClient";
import { Skeleton } from "@/components/Skeleton";

type SiteSettings = {
    show_remote_images: boolean;
};

export default function AdminSettingsPage() {
    const router = useRouter();
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(null);

    useEffect(() => {
        if (!getAdminToken()) {
            router.replace("/admin/login");
            return;
        }

        (async () => {
            try {
                setLoading(true);
                setError(null);
                const res = await adminFetch("/admin/settings", { method: "GET" });
                if (!res.ok) throw new Error(`Failed to load settings (${res.status})`);
                setSettings((await res.json()) as SiteSettings);
            } catch (err: any) {
                setError(err.message || "Failed to load settings");
            } finally {
                setLoading(false);
            }
        })();
    }, [router]);

    const toggleImages = async () => {
        if (!settings || saving) return;
        const next = { ...settings, show_remote_images: !settings.show_remote_images };

        try {
            setSaving(true);
            setError(null);
            setMessage(null);
            const res = await adminFetch("/admin/settings", {
                method: "PUT",
                body: JSON.stringify(next),
            });
            if (!res.ok) throw new Error(`Failed to save settings (${res.status})`);
            const saved = (await res.json()) as SiteSettings;
            setSettings(saved);
            setMessage(
                saved.show_remote_images
                    ? "Images are now shown on the website."
                    : "Images are now hidden; the website shows the YAN logo."
            );
        } catch (err: any) {
            setError(err.message || "Failed to save settings");
        } finally {
            setSaving(false);
        }
    };

    const on = settings?.show_remote_images ?? false;

    return (
        <main className="mx-auto max-w-3xl px-4 py-10">
            <h1 className="text-3xl font-black text-textBlue">Settings</h1>
            <p className="mt-2 text-sm text-textBlue/70">
                Site-wide switches. Changes apply to the public website immediately.
            </p>

            {error && (
                <p className="mt-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                </p>
            )}

            <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
                {loading ? (
                    <div className="flex items-center justify-between gap-6">
                        <div className="flex-1 space-y-2">
                            <Skeleton className="h-5 w-40" />
                            <Skeleton className="h-4 w-full" />
                        </div>
                        <Skeleton className="h-7 w-12 rounded-full" />
                    </div>
                ) : settings ? (
                    <div className="flex items-center justify-between gap-6">
                        <div>
                            <h2 className="font-bold text-textBlue">Show images</h2>
                            <p className="mt-1 text-sm text-textBlue/70">
                                Show the stored images for projects, blogs, team,
                                partners and testimonials. Turn off if the image host
                                is down; the website then shows the YAN logo instead.
                            </p>
                        </div>
                        <button
                            type="button"
                            role="switch"
                            aria-checked={on}
                            aria-label="Show images"
                            onClick={toggleImages}
                            disabled={saving}
                            className={[
                                "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors disabled:opacity-60",
                                on ? "bg-primaryRed" : "bg-gray-300",
                            ].join(" ")}
                        >
                            <span
                                className={[
                                    "inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform",
                                    on ? "translate-x-6" : "translate-x-1",
                                ].join(" ")}
                            />
                        </button>
                    </div>
                ) : null}

                {message && <p className="mt-4 text-sm text-green-700">{message}</p>}
            </section>
        </main>
    );
}
