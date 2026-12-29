import { Link } from 'react-router-dom';
import { ArrowRight, Sprout } from 'lucide-react';
import ContactInformation from './ContactInformation';
import { organisation, programmeLinks } from '../content/siteContent';

const quickLinks = [
  ['Home', '/'], ['About Us', '/who-we-are'], ['Programmes', '/programmes'], ['Projects', '/projects'],
  ['News & Updates', '/media-centre'], ['Get Involved', '/get-involved'], ['Resources', '/resources'], ['Contact Us', '/contact-us'],
];

export default function SiteFooter() {
  return <footer className="footer premium-footer">
    <div className="wrap footer-grid">
      <div className="footer-org">
        <Link className="footer-logo" to="/" aria-label="Hands 4 Nature Africa home"><span className="footer-logo-mark"><Sprout size={25} strokeWidth={1.8} /></span><span><b>HANDS 4 NATURE</b><small>AFRICA</small></span></Link>
        <p>{organisation.description}</p>
        <span className="footer-registration">{organisation.registration}</span>
      </div>
      <nav className="footer-links" aria-label="Quick links"><h2>Quick links</h2>{quickLinks.map(([label, to]) => <Link to={to} key={to}>{label}</Link>)}</nav>
      <nav className="footer-links footer-programmes" aria-label="Our programmes"><h2>Our programmes</h2>{programmeLinks.map(([label, to]) => <Link to={to} key={to}>{label}</Link>)}</nav>
      <div className="footer-contact-list"><h2>Contact</h2><ContactInformation variant="footer" /><Link className="footer-contact-cta" to="/contact-us">Contact our team <ArrowRight size={15} /></Link></div>
    </div>
    <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} {organisation.name}. All rights reserved.</span><span>Uganda · Africa</span></div>
  </footer>;
}
