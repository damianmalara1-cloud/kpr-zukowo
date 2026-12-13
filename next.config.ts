import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "rozgrywki.zprp.pl",
      },
      {
        // herby klubów w tabeli i w widżecie najbliższego meczu
        protocol: "https",
        hostname: "baza.zprp.pl",
        pathname: "/klub_logo/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/turniej-mistrzow",
        destination: "/",
        permanent: true,
      },
      // Podstrony schowane do czasu danych na sezon 2026/2027 (kod w src/app/_ukryte).
      // Przekierowania tymczasowe, bo te adresy wrócą.
      { source: "/druzyna", destination: "/o-klubie", permanent: false },
      { source: "/sponsorzy", destination: "/kontakt", permanent: false },
      { source: "/mecenasi", destination: "/kontakt", permanent: false },
      { source: "/wspolpraca", destination: "/kontakt", permanent: false },
      { source: "/sezon-zasadniczy", destination: "/mecze", permanent: false },
      { source: "/mecze/:id", destination: "/mecze", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
