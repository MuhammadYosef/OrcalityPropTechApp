import React from "react";
import HeroSection from "../components/home/HeroSection";
import FeaturedProperties from "../Components/home/FeaturedProperties.jsx";
import WhyChooseUs from "../components/home/WhyChooseUs";
import CTASection from "../components/home/CTASection";

export default function Home() {
	return (
		<div>
			<HeroSection />
			<FeaturedProperties />
			<WhyChooseUs />
			<CTASection />
		</div>
	);
}
