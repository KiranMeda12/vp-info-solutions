import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us & Departmental Enquiry | Bengaluru Offices",
  description:
    "Contact Vinoda Prabhakar Info Solutions Pvt. Ltd. at our Registered Office (NRI Layout) or Branch Office (HRBR Layout), Bengaluru. Reach our Tally Prime, Audit, Law Firm, HR & Media desks.",
  keywords: [
    "VP Info Solutions Contact",
    "Vinoda Prabhakar Info Solutions NRI Layout",
    "Vinoda Prabhakar Info Solutions HRBR Layout",
    "careeratvpinfo@vpinfosolutions.com",
    "hrmanager@vpinfosolutions.com",
    "Tally Prime Support Bengaluru Contact",
  ],
  alternates: {
    canonical: "/contact-us",
  },
};

export default function ContactUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
