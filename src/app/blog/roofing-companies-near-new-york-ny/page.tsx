import BackToTop from "@/components/BackToTop";
import { BlogsOverview } from "@/components/BlogOverview";
import ContactBar from "@/components/ContactBar";
import Footer from "@/components/Footer";
import FooterTopCTA from "@/components/FooterTopCTA";
import Navbar from "@/components/Navbar/Navbar";
import RoofingCompaniesNearNewYork from "@/components/RoofingCompaniesNearNewYork";
import StickyNavbar from "@/components/StickyNavbar";

export default function RoofingCompaniesNearNewYorkPage() {
  return (
    <>
      <Navbar />
      <StickyNavbar />
      <ContactBar />
      <BlogsOverview />
      <RoofingCompaniesNearNewYork />
      <FooterTopCTA />
      <Footer />
      <BackToTop />
    </>
  );
}
