import React from "react";
import { motion } from "framer-motion";
import { Award, Users, TrendingUp, Shield } from "lucide-react";

const features = [
	{
		icon: Award,
		title: "Expert Consultation",
		description:
			"Personalized guidance from experienced real estate professionals who understand your unique needs",
	},
	{
		icon: Users,
		title: "Client-Centric Approach",
		description:
			"We prioritize your satisfaction and work tirelessly to find properties that match your vision",
	},
	{
		icon: TrendingUp,
		title: "Market Expertise",
		description:
			"Deep knowledge of luxury real estate markets and emerging investment opportunities",
	},
	{
		icon: Shield,
		title: "Trusted Partnership",
		description:
			"Transparent processes and dedicated support throughout your property journey",
	},
];

export default function WhyChooseUs() {
	return (
		<section className="py-20 bg-white">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="text-center mb-16"
				>
					<h2
						className="text-4xl md:text-5xl font-bold mb-4"
						style={{ fontFamily: "Playfair Display" }}
					>
						Why Choose <span className="luxury-text-gradient">Orcality</span>
					</h2>
					<p className="text-lg text-[#666666] max-w-2xl mx-auto">
						More than just listings – we're your strategic partners in finding
						the perfect property
					</p>
				</motion.div>

				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
					{features.map((feature, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: index * 0.1 }}
							className="text-center group"
						>
							<div className="mb-6 inline-flex">
								<div className="w-20 h-20 bg-gradient-to-br from-[#F5F5F5] to-[#E5E5E5] rounded-2xl flex items-center justify-center group-hover:from-[#C9A86A] group-hover:to-[#B8860B] smooth-transition shadow-lg">
									<feature.icon className="w-10 h-10 text-[#1A1A1A] group-hover:text-white smooth-transition" />
								</div>
							</div>
							<h3
								className="text-xl font-bold mb-3"
								style={{ fontFamily: "Playfair Display" }}
							>
								{feature.title}
							</h3>
							<p className="text-[#666666] leading-relaxed">
								{feature.description}
							</p>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
