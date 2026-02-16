import type {NextConfig} from "next"

const ContentSecurityPolicy = `
  frame-src 'self' https://www.youtube.com https://youtube.com https://www.youtu.be https://youtu.be https://www.youtube-nocookie.com https://youtube-nocookie.com;
`

const nextConfig: NextConfig = {
	/* config options here */
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "**.googleusercontent.com",
			},
			{
				protocol: "https",
				hostname: "papirastorage.b-cdn.net",
			},
			{
				protocol: "https",
				hostname: "papira.b-cdn.net",
			},
		],
	},

	async headers() {
		return [
			{
				source: "/:path*",
				headers: [
					{
						key: "X-Frame-Options",
						value: "SAMEORIGIN",
					},
					{
						key: "Referrer-Policy",
						value: "strict-origin-when-cross-origin",
					},
					{
						key: "Content-Security-Policy",
						value: ContentSecurityPolicy.replace(/\s{2,}/g, " ").trim(),
					},
				],
			},
		]
	},
}

export default nextConfig
