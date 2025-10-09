import React from "react";
import { Badge } from "@/components/ui/badge";
import { Bed, Bath, Maximize, MapPin, Star } from "lucide-react";
import { motion } from "framer-motion";

const FALLBACK_IMG = "/images/property-fallback.jpg"; // put any local jpg in /public/images/

export default function PropertyCard({ property, onClick }) {
	const mainImg =
		property?.images?.[0] ||
		"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop";

	const handleImgError = (e) => {
		if (e.currentTarget.dataset.fallbackApplied) return;
		e.currentTarget.dataset.fallbackApplied = "true";
		e.currentTarget.src = FALLBACK_IMG;
	};

	return (
		<motion.div
			whileHover={{ y: -8 }}
			onClick={onClick}
			className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl smooth-transition cursor-pointer"
		>
			{/* Image */}
			<div className="relative h-64 overflow-hidden">
				<img
					src={mainImg}
					alt={property?.name || "Property"}
					onError={handleImgError}
					className="w-full h-full object-cover hover:scale-110 smooth-transition"
					loading="lazy"
				/>

				{/* top chips */}
				<div className="absolute top-4 left-4 flex gap-2">
					{property?.recommended && (
						<span className="px-3 py-1 rounded-full bg-[#C9A86A] text-white text-sm font-semibold flex items-center gap-1 shadow-md">
							<Star className="w-4 h-4 fill-white" />
							Recommended
						</span>
					)}

					{property?.status && (
						<span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur text-[#1A1A1A] text-sm font-semibold shadow-md">
							{property.status}
						</span>
					)}
				</div>

				{/* bottom gradient for readability (optional) */}
				<div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/40 to-transparent" />
			</div>

			{/* Content */}
			<div className="p-6 space-y-4">
				{/* type chip */}
				{property?.type && (
					<span
						className="inline-block rounded-full border border-[#C9A86A] text-[#C9A86A] bg-transparent px-3 py-1 text-sm font-semibold"
						style={{ fontFamily: "Inter, sans-serif" }}
					>
						{property.type}
					</span>
				)}

				{/* title */}
				<h3
					className="text-2xl font-bold"
					style={{ fontFamily: "Playfair Display" }}
				>
					{property?.name}
				</h3>

				{/* location */}
				{property?.location && (
					<div className="flex items-center gap-2 text-[#666666]">
						<MapPin className="w-4 h-4" />
						<span>{property.location}</span>
					</div>
				)}

				{/* facts row */}
				<div className="flex items-center gap-8 text-[#1A1A1A]">
					<div className="flex items-center gap-2">
						<Bed className="w-5 h-5" />
						<span>{property?.bedrooms ?? "-"}</span>
					</div>
					<div className="flex items-center gap-2">
						<Bath className="w-5 h-5" />
						<span>{property?.bathrooms ?? "-"}</span>
					</div>
					<div className="flex items-center gap-2">
						<Maximize className="w-5 h-5" />
						<span>{property?.area_m2 ? `${property.area_m2} m²` : "-"}</span>
					</div>
				</div>

				<hr className="border-t border-gray-100 my-2" />

				{/* price */}
				<p
					className="text-3xl font-extrabold text-[#C9A86A]"
					style={{ fontFamily: "Playfair Display" }}
				>
					${property?.price_min?.toLocaleString()}
					{property?.price_max && property.price_max !== property.price_min && (
						<span className="text-xl">
							{" "}
							— ${property.price_max.toLocaleString()}
						</span>
					)}
				</p>
			</div>
		</motion.div>
	);
}
