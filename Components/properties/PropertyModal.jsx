import React from "react";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Bed,
	Bath,
	Maximize,
	MapPin,
	Star,
	Phone,
	Mail,
	X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function PropertyModal({ property, open, onClose }) {
	if (!property) return null;

	return (
		<Dialog open={open} onOpenChange={onClose}>
			<DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
				<DialogHeader>
					<DialogTitle
						className="text-3xl font-bold"
						style={{ fontFamily: "Playfair Display" }}
					>
						{property.name}
					</DialogTitle>
				</DialogHeader>

				{/* Image Gallery */}
				<div className="grid grid-cols-2 gap-4 mb-6">
					{property.images?.slice(0, 4).map((img, idx) => (
						<img
							key={idx}
							src={img}
							alt={`${property.name} ${idx + 1}`}
							className={`w-full object-cover rounded-xl ${
								idx === 0 ? "col-span-2 h-96" : "h-48"
							}`}
						/>
					))}
				</div>

				{/* Badges */}
				<div className="flex gap-2 flex-wrap mb-4">
					<Badge variant="outline" className="border-[#C9A86A] text-[#C9A86A]">
						{property.type}
					</Badge>
					<Badge className="bg-[#1A1A1A] text-white">{property.status}</Badge>
					{property.orcality_recommended && (
						<Badge className="bg-gradient-to-r from-[#C9A86A] to-[#B8860B] text-white">
							<Star className="w-3 h-3 mr-1" fill="white" />
							Orcality Recommended
						</Badge>
					)}
				</div>

				{/* Location */}
				<div className="flex items-center gap-2 text-[#666666] mb-6">
					<MapPin className="w-5 h-5" />
					<span className="text-lg">{property.location}</span>
				</div>

				{/* Features */}
				<div className="grid grid-cols-3 gap-4 mb-6">
					{property.bedrooms && (
						<div className="text-center p-4 bg-[#F5F5F5] rounded-xl">
							<Bed className="w-6 h-6 mx-auto mb-2 text-[#C9A86A]" />
							<p className="text-2xl font-bold">{property.bedrooms}</p>
							<p className="text-sm text-[#666666]">Bedrooms</p>
						</div>
					)}
					{property.bathrooms && (
						<div className="text-center p-4 bg-[#F5F5F5] rounded-xl">
							<Bath className="w-6 h-6 mx-auto mb-2 text-[#C9A86A]" />
							<p className="text-2xl font-bold">{property.bathrooms}</p>
							<p className="text-sm text-[#666666]">Bathrooms</p>
						</div>
					)}
					{property.area_sqm && (
						<div className="text-center p-4 bg-[#F5F5F5] rounded-xl">
							<Maximize className="w-6 h-6 mx-auto mb-2 text-[#C9A86A]" />
							<p className="text-2xl font-bold">{property.area_sqm}</p>
							<p className="text-sm text-[#666666]">m²</p>
						</div>
					)}
				</div>

				{/* Price */}
				<div className="mb-6 p-6 bg-gradient-to-r from-[#F5F5F5] to-[#E5E5E5] rounded-xl">
					<p className="text-sm text-[#666666] mb-1">Price Range</p>
					<p
						className="text-4xl font-bold luxury-text-gradient"
						style={{ fontFamily: "Playfair Display" }}
					>
						${property.price_min?.toLocaleString()}
						{property.price_max &&
							property.price_max !== property.price_min && (
								<span> - ${property.price_max?.toLocaleString()}</span>
							)}
					</p>
				</div>

				{/* Description */}
				<div className="mb-6">
					<h3
						className="text-xl font-bold mb-3"
						style={{ fontFamily: "Playfair Display" }}
					>
						Description
					</h3>
					<p className="text-[#666666] leading-relaxed">
						{property.description}
					</p>
				</div>

				{/* Features List */}
				{property.features && property.features.length > 0 && (
					<div className="mb-6">
						<h3
							className="text-xl font-bold mb-3"
							style={{ fontFamily: "Playfair Display" }}
						>
							Features & Amenities
						</h3>
						<div className="grid grid-cols-2 gap-2">
							{property.features.map((feature, idx) => (
								<div key={idx} className="flex items-center gap-2">
									<div className="w-2 h-2 bg-[#C9A86A] rounded-full" />
									<span className="text-[#666666]">{feature}</span>
								</div>
							))}
						</div>
					</div>
				)}

				{/* CTA Buttons */}
				<div className="flex gap-3 pt-4 border-t">
					<Link to={createPageUrl("Contact")} className="flex-1">
						<Button className="w-full bg-gradient-to-r from-[#C9A86A] to-[#B8860B] hover:from-[#B8860B] hover:to-[#A67C52] text-white">
							<Mail className="w-4 h-4 mr-2" />
							Schedule Consultation
						</Button>
					</Link>
					<Button
						variant="outline"
						className="flex-1 border-2 border-[#C9A86A] text-[#C9A86A] hover:bg-[#F5F5F5]"
					>
						<Phone className="w-4 h-4 mr-2" />
						Call Us
					</Button>
				</div>
			</DialogContent>
		</Dialog>
	);
}
