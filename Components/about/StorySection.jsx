import React from "react";
import { motion } from "framer-motion";

export default function StorySection() {
	return (
		<section className="py-20 bg-white">
			<div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="grid md:grid-cols-2 gap-12 items-center">
					<motion.div
						initial={{ opacity: 0, x: -30 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
					>
						<h2
							className="text-4xl font-bold mb-6"
							style={{ fontFamily: "Playfair Display" }}
						>
							Our <span className="luxury-text-gradient">Philosophy</span>
						</h2>
						<p className="text-lg text-[#666666] leading-relaxed mb-6">
							At Orcality, we believe that finding the perfect property is not
							just about location and price—it's about understanding your unique
							vision, lifestyle aspirations, and long-term goals.
						</p>
						<p className="text-lg text-[#666666] leading-relaxed mb-6">
							Our consultative approach sets us apart. We don't just show
							properties; we become your trusted advisors, offering expert
							insights, market intelligence, and personalized recommendations
							that align with your dreams.
						</p>
						<p className="text-lg text-[#666666] leading-relaxed">
							Every property in our portfolio is carefully curated, and our
							"Orcality Recommended" selections represent homes we would be
							proud to own ourselves.
						</p>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, x: 30 }}
						whileInView={{ opacity: 1, x: 0 }}
						viewport={{ once: true }}
						className="relative"
					>
						<img
							src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1973&auto=format&fit=crop"
							alt="Orcality Philosophy"
							className="rounded-2xl shadow-2xl"
						/>
						<div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gradient-to-br from-[#C9A86A] to-[#B8860B] rounded-2xl -z-10" />
					</motion.div>
				</div>
			</div>
		</section>
	);
}
