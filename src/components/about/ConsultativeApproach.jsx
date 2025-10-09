import React from "react";
import { motion } from "framer-motion";
import { Users, Target, TrendingUp, Heart } from "lucide-react";

const steps = [
	{
		icon: Users,
		title: "Personal Consultation",
		description:
			"We begin by understanding your needs, preferences, and lifestyle goals through in-depth conversations.",
	},
	{
		icon: Target,
		title: "Strategic Selection",
		description:
			"Our experts curate a personalized list of properties that match your specific criteria and aspirations.",
	},
	{
		icon: TrendingUp,
		title: "Market Insights",
		description:
			"Benefit from our deep market knowledge, investment potential analysis, and future value projections.",
	},
	{
		icon: Heart,
		title: "Ongoing Support",
		description:
			"From viewing to closing and beyond, we're with you every step, ensuring a seamless experience.",
	},
];

export default function ConsultativeApproach() {
	return (
		<section className="py-20 bg-[#F5F5F5]">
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
						Our Consultative{" "}
						<span className="luxury-text-gradient">Approach</span>
					</h2>
					<p className="text-lg text-[#666666] max-w-3xl mx-auto">
						A proven methodology that has helped hundreds of clients find their
						ideal properties
					</p>
				</motion.div>

				<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
					{steps.map((step, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: index * 0.1 }}
							className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl smooth-transition"
						>
							<div className="w-16 h-16 bg-gradient-to-br from-[#C9A86A] to-[#B8860B] rounded-2xl flex items-center justify-center mb-6">
								<step.icon className="w-8 h-8 text-white" />
							</div>
							<div className="w-12 h-1 bg-gradient-to-r from-[#C9A86A] to-[#B8860B] mb-4" />
							<h3
								className="text-xl font-bold mb-3"
								style={{ fontFamily: "Playfair Display" }}
							>
								{step.title}
							</h3>
							<p className="text-[#666666] leading-relaxed">
								{step.description}
							</p>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
