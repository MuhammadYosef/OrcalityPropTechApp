import React, { useState, useEffect } from "react";
import propertiesData from "@/entities/properties.data.json";
import { Button } from "@/Components/ui/button";
import { createPageUrl } from "@/utils";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Bed, Bath, Maximize, MapPin, Star, ArrowRight } from "lucide-react";

export default function FeaturedProperties() {
	const [properties, setProperties] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		loadFeaturedProperties();
	}, []);

	const loadFeaturedProperties = async () => {
		// Filter only recommended properties (max 6)
		const data = propertiesData.filter((p) => p.recommended).slice(0, 6);
		setProperties(data);
		setLoading(false);
	};

	if (loading) {
		return (
			<section className="py-20 bg-[#F5F5F5]">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
						{[1, 2, 3].map((i) => (
							<div
								key={i}
								className="bg-white rounded-2xl overflow-hidden animate-pulse h-96"
							/>
						))}
					</div>
				</div>
			</section>
		);
	}

	return (
		<section className="py-20 bg-[#F5F5F5]">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Section header */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					className="text-center mb-16"
				>
					<div className="flex items-center justify-center gap-3 mb-4">
						<Star className="w-6 h-6 text-[#C9A86A]" fill="#C9A86A" />
						<span className="text-sm font-semibold text-[#C9A86A] uppercase tracking-wider">
							Curated Selection
						</span>
						<Star className="w-6 h-6 text-[#C9A86A]" fill="#C9A86A" />
					</div>
					<h2
						className="text-4xl md:text-5xl font-bold mb-4"
						style={{ fontFamily: "Playfair Display" }}
					>
						Orcality Recommended
					</h2>
					<p className="text-lg text-[#666666] max-w-2xl mx-auto">
						Handpicked premium properties selected by our expert consultants for
						exceptional value and quality
					</p>
				</motion.div>

				{/* Cards grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
					{properties.map((property, index) => (
						<motion.div
							key={property.id}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: index * 0.1 }}
						>
							<Link
								to={`${createPageUrl("Properties")}?id=${property.id}`}
								className="group block"
							>
								<div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl smooth-transition">
									{/* Image */}
									<div className="relative h-64 overflow-hidden">
										<img
											src={
												property.images?.[0] ||
												"https://images.pexels.com/photos/7031409/pexels-photo-7031409.jpeg?auto=compress&cs=tinysrgb&w=1600"
											}
											alt={property.name}
											className="w-full h-full object-cover group-hover:scale-110 smooth-transition"
										/>
										<div className="absolute top-4 left-4 flex gap-2">
											{property.recommended && (
												<span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#C9A86A] to-[#B8860B] text-white text-sm font-semibold flex items-center gap-1 shadow-md">
													<Star className="w-3 h-3 fill-white" />
													Recommended
												</span>
											)}
											{property.status && (
												<span className="px-3 py-1 rounded-full bg-white/90 text-[#1A1A1A] text-sm font-semibold shadow">
													{property.status}
												</span>
											)}
										</div>
									</div>

									{/* Content */}
									<div className="p-6">
										<div className="mb-3">
											{/* Outlined Type Badge */}
											{property.type && (
												<span className="inline-block rounded-full border border-[#C9A86A] text-[#C9A86A] bg-transparent px-3 py-1 text-sm font-semibold mb-2">
													{property.type}
												</span>
											)}
											<h3
												className="text-xl font-bold mb-2 group-hover:text-[#C9A86A] smooth-transition"
												style={{ fontFamily: "Playfair Display" }}
											>
												{property.name}
											</h3>
											<div className="flex items-center gap-2 text-[#666666] mb-4">
												<MapPin className="w-4 h-4" />
												<span className="text-sm">{property.location}</span>
											</div>
										</div>

										{/* Features */}
										<div className="flex items-center gap-4 mb-4 text-sm text-[#666666]">
											{property.bedrooms && (
												<div className="flex items-center gap-1">
													<Bed className="w-4 h-4" />
													<span>{property.bedrooms}</span>
												</div>
											)}
											{property.bathrooms && (
												<div className="flex items-center gap-1">
													<Bath className="w-4 h-4" />
													<span>{property.bathrooms}</span>
												</div>
											)}
											{property.area_m2 && (
												<div className="flex items-center gap-1">
													<Maximize className="w-4 h-4" />
													<span>{property.area_m2} m²</span>
												</div>
											)}
										</div>

										{/* Price */}
										<div className="flex items-center justify-between pt-4 border-t border-gray-100">
											<p
												className="text-2xl font-bold text-[#C9A86A]"
												style={{ fontFamily: "Playfair Display" }}
											>
												${property.price_min?.toLocaleString()}
												{property.price_max &&
													property.price_max !== property.price_min && (
														<span className="text-lg">
															{" "}
															- ${property.price_max?.toLocaleString()}
														</span>
													)}
											</p>
											<ArrowRight className="w-5 h-5 text-[#C9A86A] group-hover:translate-x-2 smooth-transition" />
										</div>
									</div>
								</div>
							</Link>
						</motion.div>
					))}
				</div>

				{/* View All Button */}
				<div className="text-center mt-12">
					<Link to={createPageUrl("Properties")}>
						<Button
							className="inline-flex items-center justify-center gap-2
										px-6 sm:px-8 py-5 sm:py-6
										text-base sm:text-lg
										bg-[#1A1A1A] hover:bg-[#C9A86A]
										text-white smooth-transition group"
						>
							<span className="leading-none whitespace-nowrap">
								View All Properties
							</span>
							<ArrowRight className="w-5 h-5 shrink-0 translate-y-[1px] group-hover:translate-x-2 smooth-transition" />
						</Button>
					</Link>
				</div>
			</div>
		</section>
	);
}
