import React from "react";

export default function Terms() {
	return (
		<div className="max-w-4xl mx-auto px-6 py-16 text-gray-700 leading-relaxed">
			<h1
				className="text-4xl font-bold mb-6"
				style={{ fontFamily: "Playfair Display" }}
			>
				Terms of Service
			</h1>
			<p>Last updated: October 2025</p>

			<h2 className="text-2xl font-semibold mt-8 mb-3">
				1. Acceptance of Terms
			</h2>
			<p>
				By using this website, you agree to these Terms of Service. If you
				disagree with any part, please discontinue use of our site.
			</p>

			<h2 className="text-2xl font-semibold mt-8 mb-3">2. Use of Content</h2>
			<p>
				All text, images, and media on this website are the property of
				Orcality. You may not copy, reproduce, or distribute them without
				written permission.
			</p>

			<h2 className="text-2xl font-semibold mt-8 mb-3">3. Disclaimer</h2>
			<p>
				Orcality strives for accuracy, but we make no guarantees about the
				completeness or reliability of information on this site. Property
				details are subject to change.
			</p>

			<h2 className="text-2xl font-semibold mt-8 mb-3">
				4. Limitation of Liability
			</h2>
			<p>
				Orcality shall not be liable for any damages resulting from your use of
				our site or services.
			</p>

			<h2 className="text-2xl font-semibold mt-8 mb-3">5. Contact</h2>
			<p>
				For questions about these Terms, please contact us at{" "}
				<a href="mailto:info@orcality.com" className="text-[#C9A86A]">
					info@orcality.com
				</a>
				.
			</p>
		</div>
	);
}
