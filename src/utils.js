export function createPageUrl(name) {
	const slug = String(name || "").toLowerCase();
	if (slug === "home") return "/";
	return `/${slug}`;
}
