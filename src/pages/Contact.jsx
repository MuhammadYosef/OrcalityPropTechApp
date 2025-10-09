import React from "react";
import { motion } from "framer-motion";
import ContactForm from "../components/contact/ContactForm";
import ContactInfo from "../components/contact/ContactInfo";

export default function Contact() {
	return (
		<div className="min-h-screen bg-[#F5F5F5]">
			{/* Hero */}
			<div className="bg-gradient-to-r from-[#1A1A1A] to-[#2A2A2A] py-16">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
					>
						<h1
							className="text-4xl md:text-5xl font-bold text-white mb-4"
							style={{ fontFamily: "Playfair Display" }}
						>
							Get in <span className="luxury-text-gradient">Touch</span>
						</h1>
						<p className="text-xl text-white/80">
							Start your journey to finding the perfect property today
						</p>
					</motion.div>
				</div>
			</div>

			{/* Content */}
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
				<div className="grid lg:grid-cols-3 gap-12">
					{/* Form */}
					<motion.div
						initial={{ opacity: 0, x: -30 }}
						animate={{ opacity: 1, x: 0 }}
						className="lg:col-span-2"
					>
						<div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
							<h2
								className="text-3xl font-bold mb-3"
								style={{ fontFamily: "Playfair Display" }}
							>
								Schedule a Consultation
							</h2>
							<p className="text-[#666666] mb-8 text-lg">
								Fill out the form below and our expert consultants will reach
								out to you within 24 hours
							</p>
							<ContactForm />
						</div>
					</motion.div>

					{/* Contact Info */}
					<motion.div
						initial={{ opacity: 0, x: 30 }}
						animate={{ opacity: 1, x: 0 }}
					>
						<h2
							className="text-2xl font-bold mb-6"
							style={{ fontFamily: "Playfair Display" }}
						>
							Contact Information
						</h2>
						<ContactInfo />
					</motion.div>
				</div>
			</div>
		</div>
	);
}
