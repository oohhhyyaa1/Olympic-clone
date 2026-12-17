import type { NextConfig } from "next";
const isGitHubPages=process.env.GITHUB_PAGES==="true";const basePath=isGitHubPages?"/Olympic-clone":"";
const nextConfig:NextConfig={output:"export",trailingSlash:true,images:{unoptimized:true},basePath,assetPrefix:basePath,poweredByHeader:false,env:{NEXT_PUBLIC_BASE_PATH:basePath}};export default nextConfig;
