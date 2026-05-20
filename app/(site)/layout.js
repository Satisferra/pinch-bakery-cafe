import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Layout for all main site pages — includes navbar and footer
// The menu-board route is outside this group and runs full-screen
export default function SiteLayout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
