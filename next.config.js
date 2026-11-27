const path = require("path");

/** @type {import("next").NextConfig} */
const nextConfig = {
  images: { unoptimized: true }, // sprite/pixel art must not be resampled
  turbopack: {
    root: path.resolve(__dirname),
  },
};
module.exports = nextConfig;
