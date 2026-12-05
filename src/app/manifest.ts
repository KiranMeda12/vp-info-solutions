import type { MetadataRoute } from "next";
import { COMPANY_INFO } from "@/lib/constants";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: COMPANY_INFO.name,
    short_name: COMPANY_INFO.shortName,
    description:
      "Authorized Tally Prime Partner, Audit & Accounting, Vinoda Prabhakar Law Firm, HR & Staffing Services, and Sakkat Suddi Media House in Bengaluru.",
    start_url: "/",
    display: "standalone",
    background_color: "#061224",
    theme_color: "#0d766e",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
