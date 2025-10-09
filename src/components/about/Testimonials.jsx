import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
	{
		name: "Sarah Mitchell",
		role: "Property Investor",
		content:
			"Orcality's consultative approach was game-changing. They didn't just show me properties—they helped me understand the market and make an informed investment decision. Highly recommend!",
		rating: 5,
	},
	{
		name: "Michael Chen",
		role: "Villa Owner",
		content:
			"The team at Orcality went above and beyond to find our dream villa. Their attention to detail and market expertise made the entire process smooth and stress-free.",
		rating: 5,
	},
	{
		name: "Emma Rodriguez",
		role: "First-time Buyer",
		content:
			"As a first-time buyer, I was overwhelmed. Orcality's experts guided me every step of the way with patience and professionalism. I couldn't be happier with my new apartment!",
		rating: 5,
	},
];

export default function Testimonials() {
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
						Client <span className="luxury-text-gradient">Testimonials</span>
					</h2>
					<p className="text-lg text-[#666666] max-w-2xl mx-auto">
						Don't just take our word for it—hear from our satisfied clients
					</p>
				</motion.div>

				<div className="grid md:grid-cols-3 gap-8">
					{testimonials.map((testimonial, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: index * 0.1 }}
							className="bg-[#F5F5F5] rounded-2xl p-8 relative"
						>
							<Quote className="absolute top-6 right-6 w-12 h-12 text-[#C9A86A] opacity-20" />
							<div className="flex gap-1 mb-4">
								{[...Array(testimonial.rating)].map((_, i) => (
									<Star
										key={i}
										className="w-5 h-5 text-[#C9A86A] fill-[#C9A86A]"
									/>
								))}
							</div>
							<p className="text-[#666666] leading-relaxed mb-6 italic">
								"{testimonial.content}"
							</p>
							<div className="border-t border-gray-300 pt-4">
								<p className="font-bold text-[#1A1A1A]">{testimonial.name}</p>
								<p className="text-sm text-[#666666]">{testimonial.role}</p>
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
