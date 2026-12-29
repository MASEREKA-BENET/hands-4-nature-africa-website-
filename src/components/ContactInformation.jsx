import { Clock3, ExternalLink, MapPin, Phone } from 'lucide-react';
import { contactInfo } from '../content/siteContent';

const information = [
  { icon: MapPin, title: 'Location', text: contactInfo.location, href: contactInfo.mapLink, external: true },
  { icon: Phone, title: 'Telephone', text: contactInfo.telephone, href: contactInfo.telephoneLink },
  { icon: Clock3, title: 'Working hours', text: contactInfo.hours },
];

export default function ContactInformation({ variant = 'cards' }) {
  return <div className={`contact-information contact-information-${variant}`}>
    {information.map(({ icon: Icon, title, text, href, external }) => <div className="contact-information-item" key={title}>
      <span className="contact-information-icon"><Icon size={variant === 'footer' ? 16 : 20} aria-hidden="true" /></span>
      <div><span className="contact-information-label">{title}</span>{href ? <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>{text}{external && <ExternalLink size={13} aria-hidden="true" />}</a> : <p>{text}</p>}</div>
    </div>)}
  </div>;
}
