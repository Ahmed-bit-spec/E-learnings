import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  reactStrictMode: true,

  images: {


    remotePatterns: [

      {

        protocol: "https",
        hostname: "ap-south-1.graphassets.com",
        port: '',
        pathname: "/**"
      }
    ]
  }
};

export default nextConfig;
