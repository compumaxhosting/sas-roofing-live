import BackToTop from "@/components/BackToTop";
import { BlogsOverview } from "@/components/BlogOverview";
import BlogSlideNew from "@/components/BlogSlideNew";
import ContactBar from "@/components/ContactBar";
import Footer from "@/components/Footer";
import FooterTopCTA from "@/components/FooterTopCTA";
import Navbar from "@/components/Navbar/Navbar";
import StickyNavbar from "@/components/StickyNavbar";
import React from "react";

const slides = [
  {
    title: "How to Choose the Best Roofing Company in New York City: 10 Things to Check",
    shortTitle: "Roofing Companies Near NYC",
    description:
      "Compare licensing, insurance, estimates, materials, warranties, and experience before hiring one of the roofing companies near New York, NY.",
    date: "10 Dec 2026",
    image: "/blog/roofing-companies-new-york-ny.jpg",
    link: "roofing-companies-near-new-york-ny",
    initialLikes: 0,
  },
  {
    title: "How to Choose the Best Waterproofing Company in New York City",
    shortTitle: "Best Waterproofing Company in NYC",
    description:
      "Learn how to choose a reliable waterproofing company in NYC by comparing experience, licensing, insurance, materials, estimates, and professional services.",
    date: "25 Nov 2026",
    image: "/blog/basement-waterproofing-work.png",
    link: "how-to-choose-best-waterproofing-company-new-york-city",
    initialLikes: 0,
  },
  {
    title:
      "How Waterproofing Can Save Your NYC PropertyHow to Protect Your Property from Damage in Manhattan: A Complete Guide",
    shortTitle:
      "How to Protect Your Property from Damage in Manhattan | SAS Roofing",
    description:
      "Learn how to protect your property from damage in Manhattan with expert roofing, waterproofing, masonry repairs, and preventive maintenance tips",
    date: "20 Nov 2026",
    image: "/blog/protect-your-property-from-damage-in-manhattan.png",
    link: "how-to-protect-your-property-from-damage-in-manhattan",
    initialLikes: 0,
  },
  {
    title:
      "What Makes a Waterproofing Contractor Reliable? 8 Qualities to Look For",
    shortTitle: "Reliable Waterproofing Contractor: 8 Qualities",
    description:
      "Discover 8 qualities of a reliable waterproofing contractor in Brooklyn, NY. Compare experience, licensing, insurance, warranties, and workmanship.",
    date: "04 Nov 2026",
    image: "/blog/reliable-waterproofing-contractor-brooklyn.webp",
    link: "qualities-of-a-reliable-waterproofing-contractor",
    initialLikes: 0,
  },
  {
    title: "How Do I Protect My Property From Damage in Manhattan?",
    shortTitle: "Protect Your Manhattan Property",
    description:
      "Learn how to protect your Manhattan property from roof leaks, water damage, storms, and structural issues with expert roofing and waterproofing tips.",
    date: "28 Oct 2026",
    image: "/blog/manhattan-roofing-waterproofing.webp",
    link: "protect-property-from-damage-manhattan",
    initialLikes: 0,
  },
  {
    title:
      "Expert Masonry Services in Brooklyn, NY: Brick Repair and Restoration",
    shortTitle: "Expert Masonry Services Brooklyn",
    description:
      "Discover expert masonry services in Brooklyn, NY, including brick repair, repointing, brownstone restoration, and professional masonry maintenance.",
    date: "20 Oct 2026",
    image: "/blog/expert-masonry-services-brooklyn-ny.webp",
    link: "expert-masonry-services-brooklyn-ny",
    initialLikes: 0,
  },
  {
    title:
      "Waterproofing Cost in NYC: 2026 Guide for Brooklyn, Manhattan & Queens",
    shortTitle: "Waterproofing Cost in NYC 2026",
    description:
      "Discover waterproofing cost in NYC for 2026, including basement and foundation waterproofing prices in Brooklyn, Manhattan, and Queens.",
    date: "05 Oct 2026",
    image: "/blog/waterproofing-cost-nyc-2026.webp",
    link: "waterproofing-cost-nyc-2026",
    initialLikes: 0,
  },
  {
    title: "Roof Leak Repair in Manhattan: Common Causes & Prevention Tips",
    shortTitle: "Roof Leak Repair in Manhattan",
    description:
      "Learn common causes of roof leaks in Manhattan, warning signs, prevention tips, and professional roofing solutions.",
    date: "21 Sep 2026",
    image: "/blog/roof-leak-repair-manhattan.webp",
    link: "roof-leak-repair-manhattan",
    initialLikes: 0,
  },
  {
    title: "How to Choose a Reliable Masonry Contractor in Brooklyn, New York",
    shortTitle: "Reliable Brooklyn Masonry Contractor",
    description:
      "Learn how to compare masonry contractors in Brooklyn, verify credentials, understand repair costs, identify common brick and mortar problems, and protect your property.",
    date: "02 Sep 2026",
    image: "/blog/masonry-services-brooklyn.webp",
    link: "reliable-masonry-contractor-brooklyn-ny",
    initialLikes: 0,
  },
  {
    title:
      "How to Choose the Best Waterproofing Contractor in NYC: 10 Questions to Ask Before Hiring",
    shortTitle: "Choosing a Waterproofing Contractor in NYC",
    description:
      "Learn how to choose the best waterproofing contractor in NYC. Discover 10 essential questions about experience, leak diagnosis, pricing, warranties, credentials, and waterproofing solutions for Brooklyn, Queens, and Manhattan properties.",
    date: "25 Aug 2026",
    image: "/blog/waterproofing-contractor-nyc.jpeg",
    link: "how-to-choose-waterproofing-contractor-nyc",
    initialLikes: 0,
  },
  {
    title:
      "Roofing Services in Brooklyn, Queens & Manhattan: Complete 2026 Guide to Roof Repair & Replacement",
    shortTitle: "NYC Roofing Guide: Repair & Replacement",
    description:
      "A comprehensive 2026 guide to roofing services in Brooklyn, Queens, and Manhattan. Learn about roof repair vs. replacement, flat roof solutions, common NYC roofing problems, costs, and maintenance tips.",
    date: "18 Aug 2026",
    image: "/blog/roofing-services-brooklyn-queens-manhattan.webp",
    link: "roofing-services-brooklyn-queens-manhattan",
    initialLikes: 0,
  },
  {
    title:
      "Masonry Contractor Brooklyn NY: 10 Expert Services Every Property Owner Should Know",
    shortTitle: "10 Expert Masonry Services NYC",
    description:
      "A comprehensive guide to masonry services in Brooklyn NY, Manhattan, and Queens. Learn about brick repair, repointing, stone masonry, brownstone restoration, facade repair, and chimney work.",
    date: "12 Aug 2026",
    image: "/blog/masonry-contractor-brooklyn-ny-expert-services.webp",
    link: "masonry-contractor-brooklyn-ny-expert-services",
    initialLikes: 185,
  },
  {
    title:
      "Basement Waterproofing Brooklyn: 10 Warning Signs Every Homeowner Should Never Ignore",
    shortTitle: "Basement Waterproofing Brooklyn",
    description:
      "Basement Waterproofing Brooklyn: 10 Warning Signs Every Homeowner Should Never Ignore.",
    date: "21 July 2026",
    image: "/blog/Basement Waterproofing Brooklyn.jpg",
    link: "basement-waterproofing-brooklyn-warning-signs",
    initialLikes: 0,
  },
  {
    title:
      "What Makes a Great Roofing Contractor in Brooklyn, Queens & Manhattan in 2026",
    shortTitle: "NYC Roofing Guide 2026",
    description:
      "Discover what separates great roofing contractors in Brooklyn, Queens & Manhattan in 2026—licensing, warranties, local expertise, and red flags to avoid.",
    date: "01 May 2026",
    image: "/blog/roofing-contractors.webp",
    link: "best-roofing-contractor-nyc",
    initialLikes: 0,
  },
  {
    title:
      "Terrace Waterproofing vs Roof Waterproofing – What’s the Difference?",
    shortTitle: "Terrace vs Roof Waterproofing",
    description:
      "Understand the difference between terrace waterproofing and roof waterproofing, their uses, materials, and which solution is right for your property.",
    date: "13 Mar 2026",
    image: "/blog/terrace.png",
    link: "terrace-waterproofing-vs-roof-waterproofing-difference",
  },
  {
    title: "How Long Does a Roof Last in NYC Weather Conditions?",
    shortTitle: "Roof Lifespan in NYC Weather",
    description:
      "Learn how long roofs last in NYC weather, signs of damage, and when to call local roofing experts in Brooklyn, Queens, and Manhattan.",
    date: "27 Feb 2026",
    image: "/blog/blog-roof-last.png",
    link: "professional-roof-inspections",
  },
  {
    title:
      "How to Choose the Right Waterproofing Contractor in NYC | SAS Roofing & Waterproofing",
    shortTitle: "NYC Waterproofing Contractor Guide",
    description:
      "Learn how to choose the best waterproofing contractor in NYC. Understand services, warranties, red flags, and expert tips to protect your property long-term.",
    date: "30 DEC 2025",
    image: "/blog/water-proofing.png",
    link: "how-to-choose-right-waterproofing-contractor",
  },
  {
    title: "Winter Roof Challenges in Brooklyn | SAS Roofing & Waterproofing",
    shortTitle: "Brooklyn Winter Roof Guide",
    description:
      "Discover how snow, ice, and freeze-thaw cycles affect Brooklyn roofs. Learn winter roof problems, safety tips, and when to call a roofing professional.",
    date: "30 DEC 2025",
    image: "/blog/blog-damage.png",
    link: "brooklyn-weather-roof-damage-guide",
  },
  {
    title:
      "Full-Spectrum Waterproofing Services in NYC | Residential & Commercial Solutions",
    shortTitle: "Waterproofing Services NYC",
    description:
      "Water damage can quickly compromise the safety and value of your property. From Brooklyn brownstones to Manhattan high-rises....",
    date: "19 DEC 2025",
    image: "/blog/residential-blog.jpg",
    link: "residential-commercial-waterproofing-nyc",
  },
  {
    title: "10 Signs You Need Roofing Services Immediately",
    shortTitle: "Signs You Need Roofing",
    description:
      "If you live in Brooklyn (11201, 11205, 11206, 11215, 11216, 11217, 11218, 11221, 11231, 11233, 11238) or Manhattan (10004, 10005, 10006, 10007, 10012, 10013, 10014, 10038, 10280)....",
    date: "16 DEC 2025",
    image: "/blog/signs-roofing.jpeg",
    link: "signs-you-need-roofing-services-right-now",
  },
  {
    title: "What Makes a Roofing Contractor Trustworthy in NYC?",
    shortTitle: "Best Waterproofing Contractors in New York ",
    description:
      "The best roofing contractors in Brooklyn are those who understand local building codes, typical weather damage, and the unique roofing styles found in brownstones and mixed-use buildings.",
    date: "4 DEC 2025",
    image: "/blog/roofing-new-blog.jpg",
    link: "roofing-contractors-brooklyn-queens-manhattan",
  },
  {
    title:
      "Top Waterproofing Challenges in Brooklyn, Manhattan & Queens (Expert Solutions for NYC Homeowners)",
    shortTitle:
      "Most common waterproofing challenges NYC homeowners face — and how to fix them.",
    description:
      "Discover the most common waterproofing problems faced by Brooklyn, Manhattan, and Queens homeowners. Learn expert solutions for foundation cracks, roof leaks...",
    date: "27 OCT 2025",
    image: "/blog/waterproofing.webp",
    link: "nyc-waterproofing-challenges-and-solutions",
  },
  {
    title:
      "How to Choose the Best Roofing Company in Brooklyn Without Overpaying",
    shortTitle: "Find Trusted Brooklyn Roofers Without Overpaying.",
    description: `When it comes to protecting your home or business, your roof plays the most important role. It shields everything beneath it from harsh weather, enhances curb appeal, and adds long-term value to your property.`,
    date: "27 OCT 2025",
    image: "/blog/roofing-blog.jpeg",
    link: "best-roofing-company-in-brooklyn",
  },
  {
    title:
      "Best Waterproofing Contractors in New York — Protect Your Property from Water Damage",
    shortTitle:
      "Trusted waterproofing contractors across NYC — Brooklyn, Manhattan, Queens, and The Bronx.",
    description: `Water damage is a costly issue for New Yorkers. Learn how SAS Roofing & Waterproofing protects homes and buildings with expert basement, foundation, wall, and roof waterproofing solutions across NYC.`,
    date: "27 OCT 2025",
    image: "/blog/blogImage.jpg",
    link: "best-waterproofing-contractors-in-new-york-protect-your-property-from-water-damage",
  },
  {
    title: "How to Choose the Best Roofing Contractor in Brooklyn",
    shortTitle: "Protect your NYC property with expert roofing solutions.",
    description: `A complete guide on finding the best roofing contractor in Brooklyn. Learn what to look for, the right questions to ask, red flags to avoid, and why SAS Roofing & Waterproofing is NYC’s trusted choice for roofing, waterproofing, and masonry services.`,
    date: "27 OCT 2025",
    image: "/blog/roofing-contractors.jpg",
    link: "how-to-choose-the-best-roofing-contractor-in-brooklyn",
  },
  {
    title: "How Waterproofing Can Save Your NYC Property from Costly Damage",
    shortTitle: "Shield your NYC property from costly water damage.",
    description: `Reliable waterproofing specialists protecting NYC properties from leaks, mold, and structural damage across Brooklyn, Manhattan, Queens, and The Bronx...`,
    date: "27 OCT 2025",
    image: "/blog/waterproofing.webp",
    link: "how-waterproofing-can-save-your-nyc-property-from-costly-damage",
  },
  {
    title:
      "Trusted Roofing Contractors Serving Brooklyn, Manhattan, Queens & The Bronx",
    shortTitle: "Licensed Roofers Proudly Serving Brooklyn to The Bronx",
    description: `Dependable roofing experts providing quality installations, repairs, and waterproofing solutions across Brooklyn, Manhattan, Queens, and The Bronx...`,
    date: "27 OCT 2025",
    image: "/blog/roofing_blog.jpg",
    link: "top-roofing-contractors-brooklyn-manhattan-queens-bronx-sas-roofing-nyc",
    initialLikes: 150,
  },
  {
    title:
      "The Satisfaction Factor: Why Certified Roofing Contractors in Brooklyn Are a Smart Choice",
    shortTitle: "Certified Roofing Contractors You Can Trust",
    description: `Hiring certified roofing contractors in Brooklyn ensures quality, safety, and long-lasting protection for your property, making it a truly smart investment...`,
    date: "27 OCT 2025",
    image: "/blog/roofing-contractors.jpg",
    link: "the-satisfaction-factor-why-certified-roofing-contractors-in-brooklyn-are-a-smart-choice",
    initialLikes: 200,
  },
  {
    title:
      "How This NYC Waterproofing Contractor is Revolutionizing Home Protection",
    shortTitle: "NYC Waterproofing Innovator",
    description: `Discover how a leading NYC waterproofing contractor is transforming home protection with innovative techniques and comprehensive services, ensuring long-lasting safety and dryness for properties across the city...`,
    date: "27 OCT 2025",
    image: "/blog/blogImage.jpg",
    link: "How-This-NYC-Waterproofing-Contractor-is-Revolutionizing-Home-Protection",
    initialLikes: 260,
  },
  {
    title:
      "Why SAS Roofing and Waterproofing Is Brooklyn's Most Trusted Roofing Expert?",
    shortTitle: "Trusted Roofing Expert",
    description: `Trusted by New Yorkers for over 30 years, SAS Roofing &
    Waterproofing is known for dependable service, certified
    expertise, and lasting results...`,
    date: "27 OCT 2025",
    image: "/blog/roofing.jpg",
    link: "Why-SAS-Roofing-and-Waterproofing-Is-Brooklyns-Most-Trusted-Roofing-Expert",
    initialLikes: 220,
  },
];

const page = () => {
  return (
    <>
      <Navbar />
      <StickyNavbar />
      <ContactBar />
      <BlogsOverview />
      <div className="text-center px-5 mt-10">
        <h1 className="text-2xl md:text-4xl font-bold text-[#003269]">
          Roofing, Waterproofing & Masonry Blogs
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-3 px-5 py-5 lg:max-w-4xl xl:max-w-7xl xl:gap-8 mx-auto">
        {slides.map((slide, index) => (
          <BlogSlideNew key={index} slide={slide} />
        ))}
      </div>
      <FooterTopCTA />
      <Footer />
      <BackToTop />
    </>
  );
};

export default page;
