import React from "react";
import { motion } from "framer-motion";

export default function HeroSection() {
	return (
		<div className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
			<div className="absolute inset-0">
				<img
					src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop"
					alt="About Orcality"
					className="w-full h-full object-cover"
				/>
				<div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A]/80 via-[#1A1A1A]/60 to-[#1A1A1A]/80" />
			</div>

			<div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
				>
					<h1
						className="text-5xl md:text-6xl font-bold text-white mb-6"
						style={{ fontFamily: "Playfair Display" }}
					>
						About <span className="luxury-text-gradient">Orcality</span>
					</h1>
					<p className="text-xl md:text-2xl text-white/90 leading-relaxed">
						Your Strategic Partner in Luxury Real Estate Excellence
					</p>
				</motion.div>
			</div>
		</div>
	);
}
