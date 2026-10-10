"use client";
import React from "react";
import { Link, Button } from "@nextui-org/react";
import Image from "next/image";
import { SocialIcon } from "react-social-icons";
import NextLink from "next/link";
import CookieSettingsButton from "@/components/CookieSettingsButton";

export default function FooterSection() {
    return (
        <div className="top-12 relative bg-[#DB1920] text-white">
            <section className="py-10 bg-[#DB1920] sm:pt-16 lg:pt-24">
                <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
                    <div className="grid grid-cols-3 md:col-span-3 lg:grid-cols-3 gap-y-16 gap-x-12">
                        <div className="col-span-3 sm:col-span-2 lg:pr-8">
                            <div className="col-span-1 md:col-span-1 lg:col-span-1 lg:pr-8 flex justify-center sm:justify-start">
                                <Link href="/">
                                    <Image
                                        src="/icon.svg"
                                        alt="CS50xNepal Logo"
                                        width={80}
                                        height={30}
                                    />
                                </Link>
                            </div>
                            <div className="col-span-1 md:col-span-1 lg:col-span-1 lg:pr-8">
                                <p className="text-sm leading-relaxed text-white mt-7 text-center sm:text-left">
                                    Youth Activism Nepal is dedicated to
                                    fostering excellence, innovation, and
                                    entrepreneurial spirit in youth
                                    activism—equipping students with the
                                    mindset, skills, and confidence to become
                                    self-reliant leaders, advance open ideas,
                                    and drive voluntary, bottom-up solutions for
                                    a freer and more prosperous future.
                                </p>
                            </div>
                        </div>

                        <div className="col-span-3 sm:col-span-1 lg:col-span-1 lg:pr-8 text-center sm:text-right">
                            <h2 className="text-xl font-semibold text-white">
                                Contact Us
                            </h2>
                            <p className="text-sm mt-4">
                                <strong>Email:</strong>{" "}
                                <a
                                    href="mailto:info@youthactivismnepal.org.np"
                                    className="text-white underline"
                                >
                                    info@youthactivismnepal.org.np
                                </a>
                            </p>
                            <p className="text-sm">
                                <strong>Phone:</strong> +977 9860563625
                            </p>
                            <p className="text-sm">
                                <strong>Address:</strong> Kanchanpur, Saptari,
                                Nepal
                            </p>
                            <ul className="flex items-center justify-end space-x-3 mt-9">
                                {[
                                    [
                                        "facebook",
                                        "https://www.facebook.com/youthactivismnepal",
                                    ],
                                    [
                                        "linkedin",
                                        "https://www.linkedin.com/company/youth-activism-nepal/",
                                    ],
                                    [
                                        "instagram",
                                        "https://www.instagram.com/youthactivismnepal",
                                    ],
                                    // ["discord", "#"],
                                ].map(([network, url], index) => (
                                    <li key={index}>
                                        <SocialIcon
                                            url={url}
                                            className="flex items-center justify-center text-white transition-all duration-200 rounded-full w-7 h-7 hover:bg-primaryRed focus:bg-primaryRed hover:cursor-pointer"
                                            network={network}
                                            bgColor="#141E46"
                                            style={{ height: 30, width: 30 }}
                                        />
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            <div className="flex items-center justify-center gap-4 text-sm text-white">
                <NextLink href="/privacy-policy/" className="underline">
                    Privacy Policy
                </NextLink>
                <span aria-hidden="true">·</span>
                <CookieSettingsButton className="underline" />
            </div>
            <p className="text-sm text-center text-white py-4">
                © Copyright 2024, Youth Activism Nepal. All rights reserved.
                <br />
                Designed, Developed and Maintained by{" "}
                <a
                    href="https://dhirajkc195.com.np"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                >
                    DKC195
                </a>
            </p>
        </div>
    );
}
