import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images:{
    remotePatterns:[
      {hostname:"science.nasa.gov"}
    ]
  }
};

export default nextConfig;
