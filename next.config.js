/** @type {import('next').NextConfig} */
const nextConfig = {
	reactStrictMode: true,
	output: process.env.GITHUB_ACTIONS ? "export" : undefined,
	swcMinify: true,
	typescript: {
		ignoreBuildErrors: true,
	},
	eslint: {
        ignoreDuringBuilds: true,
    },
	webpack(config) {
		config.module.rules.push({
			test: /\.svg$/,
			use: [
				{
					loader: "@svgr/webpack",
					options: {
						typescript: true,
						ext: "tsx",
					},
				},
			],
		});
		return config;
	},
};
module.exports = nextConfig;
