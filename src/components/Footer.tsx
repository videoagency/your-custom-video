import { BrandLogo } from "./LandingNav";
import { scrollToSection } from "@/lib/section-navigation";
const Footer = () => (
  <footer className="border-t border-border py-5">
    <div className="page-container flex flex-col items-center justify-between gap-3 sm:flex-row">
      <a href="#top" onClick={scrollToSection} aria-label="CustomVideos.AI home"><BrandLogo /></a>
      <p className="text-center text-sm text-muted-foreground">© {new Date().getFullYear()} CustomVideos.AI. All rights reserved.</p>
    </div>
  </footer>
);
export default Footer;
