export default function NotFound() {
	return (
		<div className="min-h-[60vh] grid place-items-center text-center px-6">
			<div>
				<h1
					className="text-5xl font-bold mb-3"
					style={{ fontFamily: "Playfair Display" }}
				>
					Page not found
				</h1>
				<p className="text-gray-600 mb-6">
					The page you’re looking for doesn’t exist.
				</p>
				<a
					href="/"
					className="inline-block px-6 py-3 rounded-lg text-white bg-[#1A1A1A] hover:bg-[#C9A86A] smooth-transition"
				>
					Back to Home
				</a>
			</div>
		</div>
	);
}
