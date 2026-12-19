import { Link } from "react-router-dom";
import Wordmark from "./Wordmark";

const Footer = () => (
  <footer className="border-t border-border px-5 py-16">
    <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
      <div>
        <p><Wordmark className="text-5xl" /></p>
        <p className="mt-3 text-sm text-muted-foreground">Singer. Vocal coach. Linguist. <br />"Don't wait for perfect. Take the leap."</p>
      </div>
      <div className="space-y-2 text-sm">
        <p className="label-mono text-muted-foreground">Explore</p>
        <Link to="/coaching" className="block hover:text-sun">Coaching & courses</Link>
        <Link to="/music" className="block hover:text-sun">Music & performances</Link>
        <Link to="/events" className="block hover:text-sun">Events & live experiences</Link>
        <Link to="/about" className="block hover:text-sun">Anna's story</Link>
        <a href="/#book" className="block hover:text-sun">Book</a>
      </div>
      <div className="text-xs text-muted-foreground md:text-right">
        <p>© {new Date().getFullYear()} Amadivine. All rights reserved.</p>
        <p className="mt-2">Not affiliated with BBC Proms, Royal Albert Hall, Britain's Got Talent or UGCY.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
