import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { CheckCircle, Send } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactForm() {
	const [formData, setFormData] = useState({
		full_name: "",
		email: "",
		phone: "",
		preferred_property_type: "Any",
		budget_range: "",
		message: "",
	});
	const [errors, setErrors] = useState({});
	const [loading, setLoading] = useState(false);
	const [success, setSuccess] = useState(false);
	const [serverError, setServerError] = useState("");

	const validateForm = () => {
		const e = {};
		if (!formData.full_name.trim()) e.full_name = "Full name is required.";
		if (!formData.email.trim()) e.email = "Email is required.";
		if (!formData.phone.trim()) e.phone = "Phone number is required.";
		if (!formData.budget_range.trim())
			e.budget_range = "Please provide a budget range.";
		if (!formData.message.trim()) e.message = "Message cannot be empty.";
		return e;
	};

	const handleChange = (field, value) => {
		setFormData((p) => ({ ...p, [field]: value }));
		setErrors((p) => ({ ...p, [field]: "" }));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setServerError("");
		const validationErrors = validateForm();
		if (Object.keys(validationErrors).length) {
			setErrors(validationErrors);
			return;
		}

		setLoading(true);
		try {
			const payload = {
				access_key: "d8bc49e7-d455-4132-a110-2b7c66f1a019",
				// Helpful metadata for the email you receive:
				from_name: "Orcality Website",
				subject: "New Orcality Inquiry",
				reply_to: formData.email, // you can reply directly from your inbox
				page: window?.location?.href,

				// Your fields
				...formData,
			};

			const res = await fetch("https://api.web3forms.com/submit", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Accept: "application/json",
				},
				body: JSON.stringify(payload),
			});

			const result = await res.json();
			console.log("Web3Forms result:", result);

			if (result.success) {
				setSuccess(true);
				setFormData({
					full_name: "",
					email: "",
					phone: "",
					preferred_property_type: "Any",
					budget_range: "",
					message: "",
				});
				// (Optional) hide success after 5s
				setTimeout(() => setSuccess(false), 5000);
			} else {
				setServerError(result.message || "Submission failed.");
			}
		} catch (err) {
			console.error(err);
			setServerError("Network error. Please try again.");
		} finally {
			setLoading(false);
		}
	};

	if (success) {
		return (
			<motion.div
				initial={{ opacity: 0, scale: 0.95 }}
				animate={{ opacity: 1, scale: 1 }}
				className="bg-gradient-to-br from-[#C9A86A]/10 to-[#B8860B]/10 rounded-2xl p-12 text-center"
			>
				<CheckCircle className="w-20 h-20 text-[#C9A86A] mx-auto mb-6" />
				<h3
					className="text-3xl font-bold mb-4"
					style={{ fontFamily: "Playfair Display" }}
				>
					Thank You!
				</h3>
				<p className="text-lg text-[#666666] mb-2">
					Your inquiry has been received successfully.
				</p>
				<p className="text-[#666666]">
					Our expert consultants will contact you within 24 hours.
				</p>
			</motion.div>
		);
	}

	const inputStyle =
		"h-12 border-2 text-black placeholder:text-gray-400 focus:border-[#C9A86A] focus:ring-0";
	const errorStyle = "border-red-500";

	return (
		<form onSubmit={handleSubmit} className="space-y-6">
			<div className="grid md:grid-cols-2 gap-6">
				{/* Full Name */}
				<div>
					<Label
						htmlFor="full_name"
						className="text-sm font-semibold mb-2 block"
					>
						Full Name *
					</Label>
					<Input
						id="full_name"
						value={formData.full_name}
						onChange={(e) => handleChange("full_name", e.target.value)}
						className={`${inputStyle} ${errors.full_name ? errorStyle : ""}`}
						placeholder="Adam Adam"
					/>
					{errors.full_name && (
						<p className="text-red-500 text-sm mt-1">{errors.full_name}</p>
					)}
				</div>

				{/* Email */}
				<div>
					<Label htmlFor="email" className="text-sm font-semibold mb-2 block">
						Email Address *
					</Label>
					<Input
						id="email"
						value={formData.email}
						onChange={(e) => handleChange("email", e.target.value)}
						className={`${inputStyle} ${errors.email ? errorStyle : ""}`}
						placeholder="adam@email.com"
					/>
					{errors.email && (
						<p className="text-red-500 text-sm mt-1">{errors.email}</p>
					)}
				</div>

				{/* Phone */}
				<div>
					<Label htmlFor="phone" className="text-sm font-semibold mb-2 block">
						Phone Number *
					</Label>
					<Input
						id="phone"
						value={formData.phone}
						onChange={(e) => handleChange("phone", e.target.value)}
						className={`${inputStyle} ${errors.phone ? errorStyle : ""}`}
						placeholder="+971 4 567-890"
					/>
					{errors.phone && (
						<p className="text-red-500 text-sm mt-1">{errors.phone}</p>
					)}
				</div>

				{/* Property Type (optional) */}
				<div>
					<Label className="text-sm font-semibold mb-2 block">
						Preferred Property Type (optional)
					</Label>

					<Select
						value={formData.preferred_property_type} // 👈 controlled
						onValueChange={(value) =>
							setFormData((p) => ({ ...p, preferred_property_type: value }))
						}
					>
						<SelectTrigger className="h-12 border-2 text-black placeholder:text-gray-400 focus:border-[#C9A86A] focus:ring-0">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="Any">Any</SelectItem>
							<SelectItem value="Apartment">Apartment</SelectItem>
							<SelectItem value="Villa">Villa</SelectItem>
							<SelectItem value="Land">Land</SelectItem>
							<SelectItem value="Penthouse">Penthouse</SelectItem>
							<SelectItem value="Townhouse">Townhouse</SelectItem>
						</SelectContent>
					</Select>
				</div>

				{/* Budget */}
				<div className="md:col-span-2">
					<Label
						htmlFor="budget_range"
						className="text-sm font-semibold mb-2 block"
					>
						Budget Range *
					</Label>
					<Input
						id="budget_range"
						value={formData.budget_range}
						onChange={(e) => handleChange("budget_range", e.target.value)}
						className={`${inputStyle} ${errors.budget_range ? errorStyle : ""}`}
						placeholder="e.g., $500,000 - $1,000,000"
					/>
					{errors.budget_range && (
						<p className="text-red-500 text-sm mt-1">{errors.budget_range}</p>
					)}
				</div>

				{/* Message */}
				<div className="md:col-span-2">
					<Label htmlFor="message" className="text-sm font-semibold mb-2 block">
						Message / Requirements *
					</Label>
					<Textarea
						id="message"
						value={formData.message}
						onChange={(e) => handleChange("message", e.target.value)}
						className={`min-h-32 border-2 text-black placeholder:text-gray-400 focus:border-[#C9A86A] focus:ring-0 ${
							errors.message ? errorStyle : ""
						}`}
						placeholder="Tell us about your ideal property..."
					/>
					{errors.message && (
						<p className="text-red-500 text-sm mt-1">{errors.message}</p>
					)}
				</div>
			</div>

			{serverError && <p className="text-red-600 text-sm">{serverError}</p>}

			<Button
				type="submit"
				disabled={loading}
				className="w-full h-14 inline-flex items-center justify-center gap-2
             px-6 sm:px-8 py-5 sm:py-6
             text-base sm:text-lg
             bg-gradient-to-r from-[#C9A86A] to-[#B8860B]
             hover:from-[#B8860B] hover:to-[#A67C52]
             text-white smooth-transition shadow-lg group"
			>
				{loading ? (
					"Sending..."
				) : (
					<>
						<Send className="w-5 h-5 shrink-0 translate-y-[1px] group-hover:translate-x-1 smooth-transition" />
						<span className="leading-none whitespace-nowrap">
							Submit Inquiry
						</span>
					</>
				)}
			</Button>
		</form>
	);
}
