import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FilterPanel({
	filters,
	onFilterChange,
	onClearFilters,
	show,
}) {
	return (
		<AnimatePresence>
			{show && (
				<motion.div
					initial={{ opacity: 0, height: 0 }}
					animate={{ opacity: 1, height: "auto" }}
					exit={{ opacity: 0, height: 0 }}
					className="overflow-hidden"
				>
					<div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
						<div className="flex items-center justify-between mb-6">
							<h3
								className="text-xl font-bold"
								style={{ fontFamily: "Playfair Display" }}
							>
								Advanced Filters
							</h3>
							<Button
								variant="ghost"
								size="sm"
								onClick={onClearFilters}
								className="text-[#666666] hover:text-[#C9A86A]"
							>
								<X className="w-4 h-4 mr-1" />
								Clear All
							</Button>
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
							{/* Property Type */}
							<div>
								<Label className="text-sm font-semibold mb-2 block">
									Property Type
								</Label>
								<Select
									value={filters.type || "all"}
									onValueChange={(value) =>
										onFilterChange("type", value === "all" ? "" : value)
									}
								>
									<SelectTrigger className="h-12 border-2">
										<SelectValue placeholder="All Types" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="all">All Types</SelectItem>
										<SelectItem value="Apartment">Apartment</SelectItem>
										<SelectItem value="Villa">Villa</SelectItem>
										<SelectItem value="Land">Land</SelectItem>
										<SelectItem value="Penthouse">Penthouse</SelectItem>
										<SelectItem value="Townhouse">Townhouse</SelectItem>
									</SelectContent>
								</Select>
							</div>

							{/* Status */}
							<div>
								<Label className="text-sm font-semibold mb-2 block">
									Status
								</Label>
								<Select
									value={filters.status || "all"}
									onValueChange={(value) =>
										onFilterChange("status", value === "all" ? "" : value)
									}
								>
									<SelectTrigger className="h-12 border-2">
										<SelectValue placeholder="All Status" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="all">All Status</SelectItem>
										<SelectItem value="For Sale">For Sale</SelectItem>
										<SelectItem value="Rented">Rented</SelectItem>
										<SelectItem value="Coming Soon">Coming Soon</SelectItem>
									</SelectContent>
								</Select>
							</div>

							{/* Bedrooms */}
							<div>
								<Label className="text-sm font-semibold mb-2 block">
									Bedrooms
								</Label>
								<Select
									value={filters.bedrooms || "all"}
									onValueChange={(value) =>
										onFilterChange("bedrooms", value === "all" ? "" : value)
									}
								>
									<SelectTrigger className="h-12 border-2">
										<SelectValue placeholder="Any" />
									</SelectTrigger>
									<SelectContent>
										<SelectItem value="all">Any</SelectItem>
										<SelectItem value="1">1+</SelectItem>
										<SelectItem value="2">2+</SelectItem>
										<SelectItem value="3">3+</SelectItem>
										<SelectItem value="4">4+</SelectItem>
										<SelectItem value="5">5+</SelectItem>
									</SelectContent>
								</Select>
							</div>

							{/* Location */}
							<div>
								<Label className="text-sm font-semibold mb-2 block">
									Location
								</Label>
								<Input
									type="text"
									placeholder="Enter area..."
									value={filters.location || ""}
									onChange={(e) => onFilterChange("location", e.target.value)}
									className="h-12 border-2 text-black placeholder:text-gray-400"
								/>
							</div>

							{/* Min Price */}
							<div>
								<Label className="text-sm font-semibold mb-2 block">
									Min Price
								</Label>
								<Input
									type="number"
									placeholder="No min"
									value={filters.minPrice || ""}
									onChange={(e) => onFilterChange("minPrice", e.target.value)}
									className="h-12 border-2 text-black placeholder:text-gray-400"
								/>
							</div>

							{/* Max Price */}
							<div>
								<Label className="text-sm font-semibold mb-2 block">
									Max Price
								</Label>
								<Input
									type="number"
									placeholder="No max"
									value={filters.maxPrice || ""}
									onChange={(e) => onFilterChange("maxPrice", e.target.value)}
									className="h-12 border-2 text-black placeholder:text-gray-400"
								/>
							</div>

							{/* Orcality Recommended */}
							<div className="flex items-end">
								<label className="flex items-center gap-3 cursor-pointer h-12">
									<input
										type="checkbox"
										checked={filters.recommended || false}
										onChange={(e) =>
											onFilterChange("recommended", e.target.checked)
										}
										className="w-5 h-5 accent-[#C9A86A]"
									/>
									<span className="text-sm font-semibold">
										Orcality Recommended
									</span>
								</label>
							</div>
						</div>
					</div>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
