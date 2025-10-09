import React from "react";
import HeroSection from "../components/about/HeroSection";
import StorySection from "../components/about/StorySection";
import ConsultativeApproach from "../components/about/ConsultativeApproach";
import Testimonials from "../components/about/Testimonials";

export default function About() {
	return (
		<div>
			<HeroSection />
			<StorySection />
			<ConsultativeApproach />
			<Testimonials />
		</div>
	);
}
