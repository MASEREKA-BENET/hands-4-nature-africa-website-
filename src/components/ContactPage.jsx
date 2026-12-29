import { useState } from 'react';
import { Phone } from 'lucide-react';
import AnimatedHero from './AnimatedHero';
import ContactInformation from './ContactInformation';
import { contactInfo, getHeroSlides } from '../content/siteContent';

export default function ContactPage() {
  const [notice, setNotice] = useState('');
  function handleSubmit(event) {
    event.preventDefault();
    setNotice(`Your form is complete, but online delivery is not configured. Please call ${contactInfo.telephone} to share your enquiry.`);
  }
  return <main>
    <AnimatedHero compact eyebrow="Contact us" title="Let’s start a conversation." summary="We welcome enquiries about our programmes, partnerships and community-centred environmental action." slides={getHeroSlides('Contact us')} breadcrumbs="Contact us" />
    <section className="contact-section premium-contact section-pad">
      <div className="wrap premium-contact-grid">
        <div className="premium-contact-copy">
          <span className="contact-kicker">GET IN TOUCH</span>
          <h2>Good things begin with a conversation.</h2>
          <p>Connect with Hands 4 Nature Africa to learn about our work and explore how to take part.</p>
          <ContactInformation />
          <a className="button button-green phone-cta" href={contactInfo.telephoneLink}><Phone size={17} aria-hidden="true" />Call {contactInfo.telephoneLocal}</a>
        </div>
        <div className="contact-form-panel premium-form-panel">
          <span className="form-kicker">SEND AN ENQUIRY</span>
          <h2>How can we help?</h2>
          <p className="form-intro">Complete the form to prepare your enquiry. Online delivery is not configured yet; your details remain in this browser.</p>
          <form onSubmit={handleSubmit}>
            <label htmlFor="contact-name">Full name<input id="contact-name" required name="name" autoComplete="name" placeholder="Your name" /></label>
            <label htmlFor="contact-email">Email address<input id="contact-email" required type="email" name="email" autoComplete="email" placeholder="you@example.com" /></label>
            <label htmlFor="contact-telephone">Telephone <span>(optional)</span><input id="contact-telephone" type="tel" name="telephone" autoComplete="tel" placeholder="Your number" /></label>
            <label htmlFor="contact-subject">Enquiry type<select id="contact-subject" name="subject" defaultValue="General enquiry"><option>General enquiry</option><option>Volunteering</option><option>Partnership</option><option>Programme information</option><option>Other</option></select></label>
            <label htmlFor="contact-message">Message<textarea id="contact-message" required name="message" rows="5" placeholder="How would you like to connect?" /></label>
            <button className="button button-green form-submit" type="submit">Prepare enquiry</button>
            <p className="form-notice" role="status" aria-live="polite">{notice}</p>
          </form>
        </div>
      </div>
    </section>
  </main>;
}
