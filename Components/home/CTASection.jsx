import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Phone, Calendar } from "lucide-react";

export default function CTASection() {
	return (
		<section className="py-20 relative overflow-hidden">
			<div className="absolute inset-0">
				<img
					src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop"
					alt="Consultation"
					className="w-full h-full object-cover"
				/>
				<div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/95 to-[#1A1A1A]/85" />
			</div>

			<div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="text-center max-w-3xl mx-auto"
				>
					<h2
						className="text-4xl md:text-5xl font-bold text-white mb-6"
						style={{ fontFamily: "Playfair Display" }}
					>
						Ready to Find Your
						<span className="luxury-text-gradient-bright block mt-2">
							Perfect Property?
						</span>
					</h2>
					<p className="text-xl text-white/90 mb-10 leading-relaxed">
						Schedule a personalized consultation with our expert advisors and
						discover properties tailored to your aspirations
					</p>

					<div className="flex flex-col sm:flex-row gap-4 justify-center">
						<Link to={createPageUrl("Contact")}>
							<Button
								className="inline-flex items-center justify-center gap-2 whitespace-nowrap
                 bg-gradient-to-r from-[#C9A86A] to-[#B8860B]
                 hover:from-[#B8860B] hover:to-[#A67C52]
                 text-white px-6 sm:px-8 py-5 sm:py-6 text-lg
                 smooth-transition shadow-2xl hover:shadow-3xl group"
							>
								<Calendar className="w-5 h-5 shrink-0 translate-y-[0.5px] group-hover:scale-110 smooth-transition" />
								<span className="leading-none">Book a Consultation</span>
							</Button>
						</Link>

						<Button
							variant="outline"
							className="inline-flex items-center justify-center gap-2 whitespace-nowrap
									border-2 border-white text-white
									hover:bg-white hover:text-[#1A1A1A]
									px-6 sm:px-8 py-5 sm:py-6 text-lg
									smooth-transition group"
						>
							<Phone className="w-5 h-5 shrink-0 translate-y-[0.5px]" />
							<span className="leading-none">Call Us Now</span>
						</Button>
					</div>
				</motion.div>
			</div>
		</section>
	);
}
