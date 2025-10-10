// src/pages/Home.jsx
import React, { Suspense, lazy } from "react";
import HeroSection from "@/components/home/HeroSection";
const FeaturedProperties = lazy(() =>
	import("@/components/home/FeaturedProperties")
);
const WhyChooseUs = lazy(() => import("@/components/home/WhyChooseUs"));
const CTASection = lazy(() => import("@/components/home/CTASection"));

export default function Home() {
	return (
		<>
			<HeroSection />
			<Suspense fallback={<div className="h-40" />}>
				<FeaturedProperties />
				<WhyChooseUs />
				<CTASection />
			</Suspense>
		</>
	);
}
