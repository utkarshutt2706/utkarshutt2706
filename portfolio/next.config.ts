import type { NextConfig } from 'next';

// GitHub Pages serves this repo from /utkarshutt2706; local dev runs at the root.
const basePath = process.env.NODE_ENV === 'production' ? '/utkarshutt2706' : '';

const nextConfig: NextConfig = {
    reactCompiler: true,
    output: 'export',
    basePath,
    env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
