import logo from "@/assets/custom_video_logo.png";
import { Button } from "@/components/ui/button";
import { scrollToSection } from "@/lib/section-navigation";

export const BrandLogo = () => <span className="brand-logo"><img src={logo} alt="CustomVideos.AI" /></span>;

const LandingNav = () => (
  <header className="border-b border-border">
    <nav aria-label="Main navigation" className="page-container flex h-20 items-center justify-between gap-4">
      <a href="#top" onClick={scrollToSection} aria-label="CustomVideos.AI home"><BrandLogo /></a>
      <Button asChild className="h-11 px-5 text-base font-semibold"><a href="#pricing" onClick={scrollToSection}>Get my video</a></Button>
    </nav>
  </header>
);
export default LandingNav;
