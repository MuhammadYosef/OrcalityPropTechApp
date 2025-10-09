import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal } from "lucide-react";

export default function SearchBar({ onSearch, onToggleFilters, showFilters }) {
	const [searchTerm, setSearchTerm] = useState("");

	const handleSubmit = (e) => {
		e.preventDefault();
		onSearch(searchTerm);
	};

	return (
		<form onSubmit={handleSubmit} className="w-full">
			<div className="flex gap-3">
				<div className="flex-1">
					<div className="relative">
						{/* Centered search icon */}
						<span className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
							<Search className="w-5 h-5 text-[#C9A86A]" />{" "}
							{/* gold accent for visibility */}
						</span>

						<Input
							type="text"
							placeholder="Search by name, location, or type..."
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							className="pl-12 h-14 py-0 text-lg !text-white placeholder:text-gray-400 border-2 border-[#C9A86A]/50 focus:border-[#C9A86A] rounded-xl bg-transparent focus:outline-none"
						/>
					</div>
				</div>

				<Button
					type="button"
					onClick={onToggleFilters}
					variant="outline"
					className={`h-14 px-6 border-2 rounded-xl smooth-transition ${
						showFilters
							? "border-[#C9A86A] text-[#C9A86A] bg-[#F5F5F5]"
							: "border-gray-200 hover:border-[#C9A86A]"
					}`}
				>
					<SlidersHorizontal className="w-5 h-5 mr-2" />
					<span className="hidden sm:inline">Filters</span>
				</Button>
				<Button
					type="submit"
					className="h-14 px-8 bg-gradient-to-r from-[#C9A86A] to-[#B8860B] hover:from-[#B8860B] hover:to-[#A67C52] text-white rounded-xl smooth-transition shadow-lg"
				>
					Search
				</Button>
			</div>
		</form>
	);
}
