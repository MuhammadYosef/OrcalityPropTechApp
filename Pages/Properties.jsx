import React, { useState, useEffect } from "react";
import Property from "@/Entities/properties.data.json";
import { Button } from "@/components/ui/button";
import { Grid3x3, Map as MapIcon } from "lucide-react";
import { motion } from "framer-motion";

import SearchBar from "../Components/properties/SearchBar";
import FilterPanel from "../components/properties/FilterPanel";
import PropertyCard from "../components/properties/PropertyCard";
import PropertyModal from "../components/properties/PropertyModal";
import MapView from "../Components/properties/MapView";

export default function Properties() {
	const [properties, setProperties] = useState([]);
	const [filteredProperties, setFilteredProperties] = useState([]);
	const [loading, setLoading] = useState(true);
	const [showFilters, setShowFilters] = useState(false);
	const [viewMode, setViewMode] = useState("grid"); // "grid" or "map"
	const [selectedProperty, setSelectedProperty] = useState(null);
	const [showModal, setShowModal] = useState(false);
	const [filters, setFilters] = useState({
		type: "",
		status: "",
		bedrooms: "",
		location: "",
		minPrice: "",
		maxPrice: "",
		recommended: false,
	});
	const [searchTerm, setSearchTerm] = useState("");

	useEffect(() => {
		loadProperties();
	}, []);

	useEffect(() => {
		applyFilters();
	}, [properties, filters, searchTerm]);

	const loadProperties = async () => {
		const data = Property;
		setProperties(data);
		setLoading(false);
	};

	const applyFilters = () => {
		let filtered = [...properties];

		// Search term
		if (searchTerm) {
			const term = searchTerm.toLowerCase();
			filtered = filtered.filter(
				(p) =>
					p.name?.toLowerCase().includes(term) ||
					p.location?.toLowerCase().includes(term) ||
					p.type?.toLowerCase().includes(term)
			);
		}

		// Type filter
		if (filters.type) {
			filtered = filtered.filter((p) => p.type === filters.type);
		}

		// Status filter
		if (filters.status) {
			filtered = filtered.filter((p) => p.status === filters.status);
		}

		// Bedrooms filter
		if (filters.bedrooms) {
			filtered = filtered.filter(
				(p) => p.bedrooms >= parseInt(filters.bedrooms)
			);
		}

		// Location filter
		if (filters.location) {
			filtered = filtered.filter((p) =>
				p.location?.toLowerCase().includes(filters.location.toLowerCase())
			);
		}

		// Price filters
		if (filters.minPrice) {
			filtered = filtered.filter(
				(p) => p.price_min >= parseInt(filters.minPrice)
			);
		}
		if (filters.maxPrice) {
			filtered = filtered.filter(
				(p) => p.price_max <= parseInt(filters.maxPrice)
			);
		}

		// Recommended filter
		if (filters.recommended) {
			filtered = filtered.filter((p) => p.orcality_recommended);
		}

		setFilteredProperties(filtered);
	};

	const handleFilterChange = (key, value) => {
		setFilters((prev) => ({ ...prev, [key]: value }));
	};

	const handleClearFilters = () => {
		setFilters({
			type: "",
			status: "",
			bedrooms: "",
			location: "",
			minPrice: "",
			maxPrice: "",
			recommended: false,
		});
	};

	const handlePropertyClick = (property) => {
		setSelectedProperty(property);
		setShowModal(true);
	};

	return (
		<div className="min-h-screen bg-[#F5F5F5]">
			{/* Hero Section */}
			<div className="bg-gradient-to-r from-[#1A1A1A] to-[#2A2A2A] py-16">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
					>
						<h1
							className="text-4xl md:text-5xl font-bold text-white mb-4"
							style={{ fontFamily: "Playfair Display" }}
						>
							Explore Our{" "}
							<span className="luxury-text-gradient">Premium Properties</span>
						</h1>
						<p className="text-xl text-white/80 mb-8">
							Discover {filteredProperties.length} exceptional properties
							tailored to your lifestyle
						</p>

						<SearchBar
							onSearch={setSearchTerm}
							onToggleFilters={() => setShowFilters(!showFilters)}
							showFilters={showFilters}
						/>
					</motion.div>
				</div>
			</div>

			{/* Filters */}
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
				<FilterPanel
					filters={filters}
					onFilterChange={handleFilterChange}
					onClearFilters={handleClearFilters}
					show={showFilters}
				/>
			</div>

			{/* View Toggle & Results */}
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				<div className="flex items-center justify-between mb-8">
					<p className="text-lg text-[#666666]">
						Showing{" "}
						<span className="font-bold text-[#1A1A1A]">
							{filteredProperties.length}
						</span>{" "}
						properties
					</p>
					<div className="flex gap-2">
						<Button
							variant={viewMode === "grid" ? "default" : "outline"}
							onClick={() => setViewMode("grid")}
							className={
								viewMode === "grid" ? "bg-[#C9A86A] hover:bg-[#B8860B]" : ""
							}
						>
							<Grid3x3 className="w-4 h-4 mr-2" />
							Grid
						</Button>
						<Button
							variant={viewMode === "map" ? "default" : "outline"}
							onClick={() => setViewMode("map")}
							className={
								viewMode === "map" ? "bg-[#C9A86A] hover:bg-[#B8860B]" : ""
							}
						>
							<MapIcon className="w-4 h-4 mr-2" />
							Map
						</Button>
					</div>
				</div>

				{loading ? (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
						{[1, 2, 3, 4, 5, 6].map((i) => (
							<div
								key={i}
								className="bg-white rounded-2xl overflow-hidden animate-pulse h-96"
							/>
						))}
					</div>
				) : viewMode === "grid" ? (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
						{filteredProperties.map((property) => (
							<PropertyCard
								key={property.id}
								property={property}
								onClick={() => handlePropertyClick(property)}
							/>
						))}
					</div>
				) : (
					<MapView
						properties={filteredProperties}
						onPropertyClick={handlePropertyClick}
					/>
				)}

				{!loading && filteredProperties.length === 0 && (
					<div className="text-center py-20">
						<p className="text-2xl text-[#666666] mb-4">No properties found</p>
						<p className="text-[#666666] mb-8">
							Try adjusting your filters or search criteria
						</p>
						<Button
							onClick={handleClearFilters}
							className="bg-[#C9A86A] hover:bg-[#B8860B]"
						>
							Clear All Filters
						</Button>
					</div>
				)}
			</div>

			{/* Property Modal */}
			<PropertyModal
				property={selectedProperty}
				open={showModal}
				onClose={() => setShowModal(false)}
			/>
		</div>
	);
}
