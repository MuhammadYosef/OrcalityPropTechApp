import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Search, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
	return (
		<div className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
			{/* Background Image with Overlay */}
			<div className="absolute inset-0">
				<img
					src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop"
					alt="Luxury Property"
					className="w-full h-full object-cover"
				/>
				<div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
			</div>

			{/* Content */}
			<div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
				>
					<h1
						className="text-5xl md:text-7xl font-bold text-white mb-6"
						style={{ fontFamily: "Playfair Display" }}
					>
						Discover Your
						<span className="luxury-text-gradient-bright block mt-2">
							Dream Property
						</span>
					</h1>
					<p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto font-light">
						Expert guidance in luxury real estate. Let us help you make the
						perfect choice.
					</p>

					<div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
						<Link to={createPageUrl("Properties")}>
							<Button className="bg-gradient-to-r from-[#C9A86A] to-[#B8860B] hover:from-[#B8860B] hover:to-[#A67C52] text-white px-8 py-6 text-lg smooth-transition shadow-2xl hover:shadow-3xl group inline-flex items-center gap-2 whitespace-nowrap">
								<Search className="w-5 h-5 shrink-0 group-hover:scale-110 smooth-transition" />
								<span className="leading-none">Explore Properties</span>
							</Button>
						</Link>

						<Link to={createPageUrl("Contact")}>
							<Button
								variant="outline"
								className="border-2 border-white text-white hover:bg-white hover:text-[#1A1A1A] px-8 py-6 text-lg smooth-transition group inline-flex items-center gap-2 whitespace-nowrap"
							>
								<span className="leading-none">Consult an Expert</span>
								<ArrowRight className="w-5 h-5 shrink-0 group-hover:translate-x-1 smooth-transition" />
							</Button>
						</Link>
					</div>
				</motion.div>
			</div>

			{/* Scroll Indicator */}
			<motion.div
				className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
				animate={{ y: [0, 10, 0] }}
				transition={{ duration: 2, repeat: Infinity }}
			>
				<div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
					<div className="w-1 h-3 bg-white/60 rounded-full" />
				</div>
			</motion.div>
		</div>
	);
}
