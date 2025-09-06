import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // webpack: (config, { isServer }) => {
  //   if (!isServer) {
  //     // Exclure Prisma du bundle client
  //     config.resolve.fallback = {
  //       ...config.resolve.fallback,
  //       fs: false,
  //       net: false,
  //       tls: false,
  //       crypto: false,
  //     };

  //     // Ignorer les modules Prisma côté client
  //     config.externals = [...(config.externals || []), {
  //       '@prisma/client': 'PrismaClient',
  //       'prisma': 'prisma',
  //     }];
  //   }
  //   return config;
  // },
  // experimental: {
  //   serverComponentsExternalPackages: ['@prisma/client'],
  // },
};

export default nextConfig;

