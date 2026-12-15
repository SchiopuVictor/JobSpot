export function getImageUrl(path) {
    if (!path) return "/placeholder.png";
    if (path.startsWith("https")) return path;
    return `${import.meta.env.VITE_API_URL}${path}`;
}