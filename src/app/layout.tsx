import React from 'react';
import type { Metadata } from 'next';
import { Montserrat } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import Navbar from '@/components/Navbar';
import Registration from '@/components/Registration';
import DonateFooterCta from '@/components/DonateFooterCta';
import Footer from '@/components/Footer';
import ConsentBanner from '@/components/ConsentBanner';
import { GA_MEASUREMENT_ID, getGtagInitScript } from '@/lib/analytics';
import { API_BASE_URL } from '@/config/api';
import {
	absoluteUrl,
	getOrganizationSchema,
	getWebsiteSchema,
	siteConfig,
} from '@/lib/seo';

const montserrat = Montserrat({
	subsets: ['latin'],
	weight: ['400', '500', '600', '700', '800'],
	variable: '--font-montserrat',
	display: 'swap',
});

export const metadata: Metadata = {
	metadataBase: new URL(siteConfig.url),
	title: {
		default: siteConfig.name,
		template: `%s | ${siteConfig.name}`,
	},
	description: siteConfig.description,
	keywords: siteConfig.keywords,
	applicationName: siteConfig.name,
	category: 'nonprofit',
	alternates: {
		canonical: '/',
	},
	openGraph: {
		title: siteConfig.name,
		description: siteConfig.description,
		url: siteConfig.url,
		siteName: siteConfig.name,
		locale: 'en_US',
		type: 'website',
		images: [
			{
				url: absoluteUrl(siteConfig.ogImage),
				alt: `${siteConfig.name} logo`,
			},
		],
	},
	twitter: {
		card: 'summary_large_image',
		title: siteConfig.name,
		description: siteConfig.description,
		images: [absoluteUrl(siteConfig.ogImage)],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-image-preview': 'large',
			'max-snippet': -1,
			'max-video-preview': -1,
		},
	},
	icons: {
		icon: '/icon.svg',
		shortcut: '/icon.svg',
		apple: '/images/YANLOGO.png',
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	const organizationSchema = getOrganizationSchema();
	const websiteSchema = getWebsiteSchema();

	return (
		<html lang="en">
			<head>
				<link rel="preconnect" href={API_BASE_URL} crossOrigin="anonymous" />
				{/* Wake the Render backend as early as possible (free tier sleeps when idle). */}
				<script
					dangerouslySetInnerHTML={{
						__html: `try{fetch(${JSON.stringify(`${API_BASE_URL}/health`)},{mode:"no-cors",cache:"no-store"}).catch(function(){})}catch(e){}`,
					}}
				/>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(organizationSchema),
					}}
				/>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(websiteSchema),
					}}
				/>
			</head>
			<body className={`${montserrat.variable} bg-offWhite`}>
				<Navbar />
				{/* <Registration /> */}
				{children}
				<DonateFooterCta />
				<Footer />
				<ConsentBanner />
				{/* Google tag (gtag.js) with Consent Mode defaults */}
				<Script id="google-analytics" strategy="afterInteractive">
					{getGtagInitScript()}
				</Script>
				<Script
					src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
					strategy="afterInteractive"
				/>
			</body>
		</html>
	);
}
