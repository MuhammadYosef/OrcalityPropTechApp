import React from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const contactDetails = [
	{
		icon: MapPin,
		title: "Visit Us",
		content: "123 Luxury Avenue\nPremium District",
	},
	{
		icon: Phone,
		title: "Call Us",
		content: "+972-50-679-9906",
	},
	{
		icon: Mail,
		title: "Email Us",
		content: "info@orcality.com",
	},
	{
		icon: Clock,
		title: "Working Hours",
		content: "Sun - Sat: 9:00 AM - 6:00 PM",
	},
];

export default function ContactInfo() {
	return (
		<div className="space-y-6">
			{contactDetails.map((detail, index) => (
				<div
					key={index}
					className="bg-[#F5F5F5] rounded-2xl p-6 hover:shadow-lg smooth-transition"
				>
					<div className="flex items-start gap-4">
						<div className="w-12 h-12 bg-gradient-to-br from-[#C9A86A] to-[#B8860B] rounded-xl flex items-center justify-center flex-shrink-0">
							<detail.icon className="w-6 h-6 text-white" />
						</div>
						<div>
							<h3
								className="font-bold text-lg mb-2"
								style={{ fontFamily: "Playfair Display" }}
							>
								{detail.title}
							</h3>
							<p className="text-[#666666] whitespace-pre-line leading-relaxed">
								{detail.content}
							</p>
						</div>
					</div>
				</div>
			))}
		</div>
	);
}
