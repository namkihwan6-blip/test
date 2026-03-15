/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://goldspoon02.vercel.app", // ← 배포 후 실제 도메인으로 교체
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [{ userAgent: "*", allow: "/" }],
  },
  outDir: "./public",
};
