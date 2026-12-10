import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

const url = "https://www.sasroofingwaterproofing.com/blog/roofing-companies-near-new-york-ny";
const imageUrl = "https://www.sasroofingwaterproofing.com/blog/roofing-companies-new-york-ny.jpg";
const title = "Roofing Companies Near New York, NY | SAS Roofing";
const description = "Looking for roofing companies near New York, NY? Compare roofing contractors, roof repair, flat roofing and waterproofing services with SAS Roofing.";

export const viewport: Viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
  title,
  description,
  keywords: ["roofing companies near New York NY", "roofing contractors NYC", "roofing companies NYC", "roof repair NYC", "flat roofing NYC", "waterproofing contractors NYC", "Brooklyn roofing contractors"],
  authors: [{ name: "SAS Roofing & Waterproofing" }],
  creator: "SAS Roofing & Waterproofing",
  publisher: "SAS Roofing & Waterproofing",
  robots: { index: true, follow: true },
  alternates: { canonical: url },
  openGraph: {
    type: "article",
    title,
    description: "Learn how to choose reliable roofing companies near New York, NY. Explore roofing services, contractor selection tips and expert guidance from SAS Roofing.",
    url,
    siteName: "SAS Roofing & Waterproofing",
    images: [{ url: imageUrl, width: 1200, height: 628, alt: "Roofing contractor discussing essential questions and roof repair services" }],
  },
  twitter: { card: "summary_large_image", title, description: "Find out how to choose reliable NYC roofing contractors for roof repair, flat roofing, replacement and waterproofing.", images: [imageUrl] },
  referrer: "strict-origin-when-cross-origin",
};

const schemaGraphData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      url,
      headline: "How to Choose the Best Roofing Company in New York City: 10 Things to Check Before Hiring",
      description,
      image: imageUrl,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      author: { "@type": "Organization", name: "SAS Roofing & Waterproofing", url: "https://www.sasroofingwaterproofing.com/" },
      publisher: {
        "@type": "Organization",
        "@id": "https://www.sasroofingwaterproofing.com/#organization",
        name: "SAS Roofing & Waterproofing",
        logo: { "@type": "ImageObject", url: "https://www.sasroofingwaterproofing.com/Navbar/Logo.webp" },
      },
      datePublished: "2026-12-10",
      dateModified: "2026-12-10",
      inLanguage: "en-US",
      articleSection: "Roofing",
      keywords: ["roofing companies near New York NY", "NYC roofing contractors", "flat roofing NYC", "roof repair NYC", "waterproofing contractors NYC"],
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: [
        { "@type": "Question", name: "How do I find reliable roofing companies near New York, NY?", acceptedAnswer: { "@type": "Answer", text: "Check required licenses, insurance, customer feedback, comparable project photos, and written estimates. Compare materials, scope, warranties, cleanup responsibilities, and payment terms." } },
        { "@type": "Question", name: "How much does a roofing contractor charge in NYC?", acceptedAnswer: { "@type": "Answer", text: "Cost depends on roof size, materials, access, existing damage, labor, and whether the project involves repair or replacement." } },
        { "@type": "Question", name: "Do roofing contractors in NYC need a license?", acceptedAnswer: { "@type": "Answer", text: "Certain home improvement contractors working on private residences in NYC must hold a DCWP Home Improvement Contractor license. Other construction work may have different requirements." } },
        { "@type": "Question", name: "Do I need a permit for roof repair in New York City?", acceptedAnswer: { "@type": "Answer", text: "Not every roofing project requires a work permit. Structural alterations and other construction work may have additional requirements. Confirm applicable rules with the NYC Department of Buildings." } },
      ],
    },
  ],
};

export default function RoofingCompaniesLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraphData) }} />
    </>
  );
}
