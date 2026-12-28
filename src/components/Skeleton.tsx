import React from "react";

// Loading placeholders shown while the API (Render free tier) wakes up.

export function Skeleton({ className = "" }: { className?: string }) {
    return (
        <div
            aria-hidden="true"
            className={`animate-pulse rounded-md bg-gray-200 ${className}`}
        />
    );
}

function SrLoading({ label }: { label: string }) {
    return <span className="sr-only">{label}</span>;
}

// Matches the 270x200 image cards used on projects, blogs and team pages.
export function CardGridSkeleton({
    count = 8,
    label = "Loading…",
}: {
    count?: number;
    label?: string;
}) {
    return (
        <div className="flex justify-center mt-8 mb-4" role="status" aria-live="polite">
            <SrLoading label={label} />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 lg:gap-10 xl:gap-12 2xl:gap-16 mx-auto">
                {Array.from({ length: count }).map((_, i) => (
                    <div
                        key={i}
                        className="w-[286px] rounded-xl bg-white p-2 shadow-sm"
                    >
                        <Skeleton className="h-[200px] w-full rounded-lg" />
                        <div className="space-y-2 px-1 pt-4 pb-2">
                            <Skeleton className="h-4 w-3/4" />
                            <Skeleton className="h-3 w-1/2" />
                            <Skeleton className="h-5 w-20 rounded-full" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function PartnerGridSkeleton({ count = 8 }: { count?: number }) {
    return (
        <div className="flex justify-center mt-8 mb-4" role="status" aria-live="polite">
            <SrLoading label="Loading partners…" />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 place-items-center">
                {Array.from({ length: count }).map((_, i) => (
                    <div
                        key={i}
                        className="flex h-[320px] w-[280px] flex-col items-center justify-between rounded-lg bg-white px-4 py-4 shadow-sm"
                    >
                        <Skeleton className="h-[200px] w-[200px]" />
                        <div className="w-full space-y-2 pb-4">
                            <Skeleton className="mx-auto h-4 w-3/4" />
                            <Skeleton className="mx-auto h-4 w-1/2" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function YearButtonsSkeleton({ count = 3 }: { count?: number }) {
    return (
        <div className="flex flex-wrap justify-center gap-3 mt-6 mb-6">
            {Array.from({ length: count }).map((_, i) => (
                <Skeleton key={i} className="h-10 w-20 rounded-xl" />
            ))}
        </div>
    );
}

export function ReportListSkeleton({ count = 3 }: { count?: number }) {
    return (
        <div className="mt-6 space-y-4" role="status" aria-live="polite">
            <SrLoading label="Loading reports…" />
            {Array.from({ length: count }).map((_, i) => (
                <div
                    key={i}
                    className="flex flex-col gap-3 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                    <div className="flex-1 space-y-2">
                        <Skeleton className="h-5 w-2/3" />
                        <Skeleton className="h-3 w-1/3" />
                        <Skeleton className="h-3 w-5/6" />
                    </div>
                    <Skeleton className="h-9 w-28 shrink-0" />
                </div>
            ))}
        </div>
    );
}

// Single project / blog page.
export function DetailSkeleton() {
    return (
        <div className="py-6" role="status" aria-live="polite">
            <SrLoading label="Loading…" />
            <Skeleton className="h-10 w-3/4 sm:w-1/2" />
            <Skeleton className="mt-4 h-5 w-1/3" />
            <Skeleton className="mt-8 h-[40vh] w-full rounded-xl" />
            <div className="mt-8 space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-11/12" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-2/3" />
            </div>
        </div>
    );
}

// Full-bleed band used for the home page image carousel.
export function CarouselSkeleton() {
    return (
        <section
            className="bg-offWhite w-screen relative left-1/2 right-1/2 -mx-[50vw]"
            role="status"
            aria-live="polite"
        >
            <SrLoading label="Loading projects…" />
            <div className="px-4 py-10 sm:px-6 lg:px-8 xl:px-12">
                <Skeleton className="h-[40vh] sm:h-[55vh] w-full rounded-2xl" />
                <div className="mt-4 flex justify-center gap-2">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <Skeleton key={i} className="h-2.5 w-2.5 rounded-full" />
                    ))}
                </div>
            </div>
        </section>
    );
}

export function TestimonialSkeleton() {
    return (
        <section
            className="bg-[#f8f1df] w-screen relative left-1/2 right-1/2 -mx-[50vw]"
            role="status"
            aria-live="polite"
        >
            <SrLoading label="Loading testimonials…" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
                <div className="mx-auto flex max-w-3xl flex-col items-center">
                    <Skeleton className="h-3 w-28 bg-[#e9dfc4]" />
                    <Skeleton className="mt-4 h-10 w-3/4 bg-[#e9dfc4]" />
                    <Skeleton className="mt-4 h-4 w-2/3 bg-[#e9dfc4]" />
                </div>
                <div className="mx-auto mt-12 max-w-4xl rounded-2xl bg-white px-6 py-10 sm:px-10">
                    <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                        <Skeleton className="mx-auto h-24 w-24 shrink-0 rounded-full sm:mx-0" />
                        <div className="flex-1 space-y-3">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-3/4" />
                            <div className="border-t border-gray-100 pt-4">
                                <Skeleton className="h-4 w-32" />
                                <Skeleton className="mt-2 h-3 w-24" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

// Used by the dynamic (API-driven) home page while /data/Main loads.
export function HomeSectionsSkeleton() {
    return (
        <div role="status" aria-live="polite">
            <SrLoading label="Loading…" />
            {[0, 1, 2].map((s) => (
                <div
                    key={s}
                    className={`${s % 2 === 0 ? "bg-white" : "bg-gray-100"} w-screen relative left-1/2 right-1/2 -mx-[50vw] flex items-center`}
                    style={{ minHeight: s === 0 ? "70vh" : "40vh" }}
                >
                    <div className="px-4 sm:px-6 lg:px-8 xl:px-12 py-10 w-full max-w-7xl mx-auto">
                        <div className="flex flex-col sm:flex-row items-center gap-8">
                            <div className="w-full sm:flex-1 space-y-4">
                                <Skeleton className="h-12 w-2/3" />
                                {s === 0 && <Skeleton className="h-6 w-1/3" />}
                                <div className="space-y-3 pt-2">
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-11/12" />
                                    <Skeleton className="h-4 w-4/5" />
                                </div>
                            </div>
                            {s === 0 && (
                                <Skeleton className="h-64 w-64 shrink-0 rounded-full" />
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
