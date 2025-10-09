import React, { useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Badge } from "@/components/ui/badge";

// Fix for default marker icons in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
	iconRetinaUrl:
		"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
	iconUrl:
		"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
	shadowUrl:
		"https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export default function MapView({ properties, onPropertyClick }) {
	const defaultCenter = [25.2048, 55.2708]; // Dubai coordinates

	// Calculate center based on properties with coordinates
	const propertiesWithCoords = properties.filter(
		(p) => p.latitude && p.longitude
	);
	const center =
		propertiesWithCoords.length > 0
			? [
					propertiesWithCoords.reduce((sum, p) => sum + p.latitude, 0) /
						propertiesWithCoords.length,
					propertiesWithCoords.reduce((sum, p) => sum + p.longitude, 0) /
						propertiesWithCoords.length,
			  ]
			: defaultCenter;

	return (
		<div className="h-[600px] w-full rounded-2xl overflow-hidden shadow-lg">
			<MapContainer
				center={center}
				zoom={12}
				style={{ height: "100%", width: "100%" }}
			>
				<TileLayer
					url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
					attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
				/>
				{propertiesWithCoords.map((property) => (
					<Marker
						key={property.id}
						position={[property.latitude, property.longitude]}
						eventHandlers={{
							click: () => onPropertyClick(property),
						}}
					>
						<Popup>
							<div className="p-2">
								<h3 className="font-bold mb-1">{property.name}</h3>
								<p className="text-sm text-gray-600 mb-2">
									{property.location}
								</p>
								<Badge className="bg-[#C9A86A] text-white">
									${property.price_min?.toLocaleString()}
								</Badge>
							</div>
						</Popup>
					</Marker>
				))}
			</MapContainer>
		</div>
	);
}
