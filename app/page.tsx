import Image from "next/image";
import { Aperture, ArrowDown, AudioLines, Check, Fingerprint, Focus, MessageCircle, Play, ScanLine } from "lucide-react";
import Navigation from "../components/navigation";
import Motion from "../components/motion";
import { approvedClients, contact, custom, differentiators, general, inr, navigation, planMessage, plans, previewClients, processSteps, services, whatsapp } from "../lib/site";

const asset = (path: string) => `${(process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "")}${path}`;

function Logo({ priority = false }: { priority?: boolean }) {
  return <Image className="wordmark" src={asset("/brand/white.webp")} width={300} height={121} alt="EliteX Media" preload={priority} />;
}

function Enquire({ children, message = general, variant = "" }: { children: React.ReactNode; message?: string; variant?: string }) {
  return <a className={`button ${variant}`} href={whatsapp(message)} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} aria-hidden="true" />{children}</a>;
}

function SocialIcon({ name }: { name: string }) {
  if (name === "Instagram") return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>;
  const paths: Record<string, string> = {
    Facebook: "M14 22v-9h3l.5-3H14V8c0-1 .3-2 2-2h2V3c-.5-.1-1.7-.3-3-.3-3 0-5 1.8-5 5V10H7v3h3v9z",
    X: "M17.3 3H21l-7 8 8 10h-6l-4.6-6-5.2 6H2.5l7.2-8.3L2 3h6.2l4.2 5.6L17.3 3zm-1 16h2L7.2 5h-2z",
    Threads: "M17.1 11.2c-.2-3.1-1.9-4.8-4.8-4.8-1.8 0-3.2.8-4 2.1l1.7 1.1c.5-.8 1.3-1.2 2.3-1.2 1.5 0 2.5.8 2.8 2.3l-2-.2c-3 0-4.9 1.5-4.9 3.8 0 2.1 1.7 3.5 4 3.5 2.5 0 4.3-1.6 4.8-4.4 1.2.7 1.8 1.7 1.8 3 0 2.8-2.2 4.6-6.4 4.6-5.3 0-8-3.1-8-9s2.8-9 8-9c3.8 0 6.3 1.7 7.4 5l2-.6C20.4 3.2 17.1 1 12.4 1 6 1 2.4 5 2.4 12s3.6 11 10 11c5.2 0 8.5-2.6 8.5-6.5 0-2.4-1.4-4.2-3.8-5.3zM12.2 16c-1.2 0-2-.5-2-1.5 0-1.3 1.1-2 3-2 .7 0 1.3.1 1.9.2-.3 2.2-1.3 3.3-2.9 3.3z",
  };
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={paths[name]} /></svg>;
}

function Socials() {
  return <ul className="socials">{contact.socials.map(([name, href]) => <li key={name}><a aria-label={name} href={href} target="_blank" rel="noopener noreferrer"><SocialIcon name={name} /></a></li>)}</ul>;
}

function Orbit() {
  return <div className="orbit" aria-hidden="true"><i /><i /><i /><i /><b /><b /><b /></div>;
}

const serviceIcons = [Fingerprint, Aperture, AudioLines, Focus];
const creativeTiles = [[ScanLine, "POST"], [Play, "REEL"], [Fingerprint, "DESIGN"], [Focus, "CAMPAIGN"]] as const;

export default function Home() {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="navbar">
      <a href="#home" aria-label="EliteX Media home"><Logo priority /></a>
      <Navigation links={navigation} />
      <Enquire variant="nav-cta">Let’s Talk</Enquire>
    </header>
    <main id="main" tabIndex={-1}>
      <section id="home" className="hero" aria-labelledby="hero-title">
        <div className="hero-field" aria-hidden="true"><div className="hero-grid" /><Orbit /></div>
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow">Branding · Strategy · Digital Growth</p>
          <h1 id="hero-title">We Build Brands<br /><span>People Remember.</span></h1>
          <div className="hero-brand" style={{ "--brand-mask": `url("${asset("/brand/metallic.webp")}")` } as React.CSSProperties}><Image src={asset("/brand/metallic.webp")} width={850} height={344} preload alt="EliteX Media" /></div>
          <p className="hero-tagline">Elegance in Every Pixel.</p>
          <div className="hero-actions"><Enquire>Let’s Build Your Brand</Enquire><a className="button secondary" href="#services">Explore Services</a></div>
        </div>
        <a className="scroll-cue" href="#about"><ArrowDown size={15} aria-hidden="true" /> Scroll to explore</a>
      </section>

      <section id="about" className="section wrap" tabIndex={-1}>
        <div className="about-grid">
          <div data-reveal><p className="eyebrow">About EliteX Media</p><h2>A Creative &amp;<br /> Digital Growth <em>Partner.</em></h2></div>
          <div className="about-copy" data-reveal><p>EliteX Media is a creative agency focused on building distinctive brands through strategic branding, premium content, digital marketing and advertising. We help businesses build stronger identities, create impactful content and grow their digital presence.</p><p className="statement">More than content. We build brand value.</p></div>
        </div>
        <dl className="differentiators">{differentiators.map(([title, copy]) => <div key={title} data-reveal><dt>{title}</dt><dd>{copy}</dd></div>)}</dl>
        <div className="process"><h3>From Idea to Impact.</h3><ol>{processSteps.map(([title, copy]) => <li key={title}><h4>{title}</h4><p>{copy}</p></li>)}</ol></div>
      </section>

      <section id="services" className="services section" tabIndex={-1} aria-labelledby="services-title">
        <div className="service-stage wrap">
          <div className="services-heading"><p className="eyebrow">Services</p><h2 id="services-title">Everything Your Brand <em>Needs to Stand Out.</em></h2></div>
          <div className="service-progress" aria-hidden="true">{services.map(({ name }) => <span key={name}>{name}</span>)}</div>
          <div className="service-cards">
            {services.map(({ name, description, items }, index) => {
              const Icon = serviceIcons[index];
              return <article className={`service-card service-${name.toLowerCase()}`} key={name}>
                <div className="service-copy"><h3>{name}</h3><p>{description}</p><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></div>
                <div className="service-art" aria-hidden="true"><Orbit /><Icon size={74} strokeWidth={1} /></div>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section id="plans" className="section wrap" tabIndex={-1}>
        <div className="section-title" data-reveal><p className="eyebrow">Monthly plans</p><h2>Choose Your Level <em>of Growth.</em></h2></div>
        <div className="plan-grid">
          {plans.map((plan, index) => <article className={`plan ${index === plans.length - 1 ? "elite" : ""}`} key={plan.name}>
            <p className="plan-tier">{plan.tier}</p><h3>{plan.name}</h3>
            <p className="price">{inr(plan.price)}<span>/month</span></p><p className="gst">GST included</p>
            <p className="plan-description">{plan.description}</p>
            <ul>{[plan.posters, `${plan.reels} reels with thumbnails`, "Content creation", "Shooting videos", "Social media account handling", ...plan.details].map(item => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}</ul>
            <Enquire message={planMessage(plan)} variant={index === plans.length - 1 ? "" : "secondary"}>Enquire Now<span className="sr-only"> about {plan.name}</span></Enquire>
          </article>)}
        </div>
        <p className="pricing-note">All prices are monthly and inclusive of GST. Advertising expenditure is charged separately. Poster and reel quantities are total monthly deliverables.</p>
      </section>

      <section id="custom-services" className="section wrap custom-section">
        <div className="custom-copy" data-reveal><p className="eyebrow">Custom services</p><h2>Not Everything Fits <em>Inside a Package.</em></h2><p>Need a single promotional creative, a custom reel, video editing or a tailored branding or marketing solution? All our services are available independently, without a monthly package. Tell us what you need and we’ll discuss a custom quotation.</p><Enquire message={custom}>Request a Custom Quote</Enquire></div>
        <div className="custom-art" aria-hidden="true">{creativeTiles.map(([Icon, label]) => <div className="tile" key={label}><Icon size={30} strokeWidth={1.2} />{label}</div>)}</div>
      </section>

      {(previewClients || approvedClients.length > 0) && <section id="clients" className="section wrap" tabIndex={-1}><h2>Brands We&apos;ve Worked With.</h2><div className="clients-grid">{approvedClients.length ? approvedClients.map(({ name, logoSrc }) => <Image key={name} src={asset(logoSrc)} width={180} height={80} alt={name} loading="lazy" />) : Array.from({ length: 4 }, (_, index) => <div key={index}>Logo placeholder</div>)}</div></section>}

      <section id="contact" className="contact section" tabIndex={-1}>
        <div className="contact-field" aria-hidden="true"><Orbit /></div>
        <div className="wrap contact-content" data-reveal>
          <p className="eyebrow">Contact</p><h2>Let&apos;s Build a Brand<br /><em>People Remember.</em></h2>
          <p>Your brand deserves more than visibility. It deserves impact.</p><Enquire>Let’s Talk</Enquire>
          <div className="contact-links"><a href={`tel:+${contact.number}`}>{contact.phone}</a><a href={`mailto:${contact.email}`}>{contact.email}</a></div><Socials />
        </div>
      </section>
    </main>

    <footer className="wrap footer">
      <div className="footer-top"><div><a href="#home"><Logo /></a><p>Elegance in Every Pixel.</p></div><nav aria-label="Footer">{navigation.map(([name, href]) => <a key={href} href={href}>{name}</a>)}</nav><Socials /></div>
      <p className="copyright">© <span id="copyright-year">{new Date().getFullYear()}</span> EliteX Media. All rights reserved.</p>
      {approvedClients.length > 0 && <p>All third-party logos and trademarks displayed on this website are the property of their respective owners. Their inclusion is solely for identifying businesses EliteX Media has worked with and does not imply ownership or endorsement.</p>}
    </footer>
    <Motion />
  </>;
}
