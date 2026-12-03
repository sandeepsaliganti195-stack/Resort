import { useState } from "react";
import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronRight,
  MapPin,
  Menu,
  MessageCircle,
  Waves,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  brandAddress,
  brandEmail,
  brandFullName,
  brandName,
  brandPhone,
  resortImages,
  resortNavigation,
  resortPages,
  sceneImageMap,
} from "@/components/resort/site-data";
import type {
  ResortCard,
  ResortPageContent,
  ResortPageKey,
  ResortSection,
  SceneVariant,
} from "@/components/resort/site-data";

function isSceneVariant(value: string): value is SceneVariant {
  return value === "stay" || value === "food" || value === "coast" || value === "celebration" || value === "room" || value === "cafe";
}

function resolveSceneImage(variant: string, image: string | undefined): string {
  if (image !== undefined) {
    return image;
  }
  if (isSceneVariant(variant)) {
    return sceneImageMap[variant];
  }
  return resortImages.coast;
}

function readFormString(form: HTMLFormElement, key: string, fallback: string): string {
  const field = form.elements.namedItem(key);
  if (field === null) {
    return fallback;
  }
  if ("value" in field) {
    return field.value;
  }
  return fallback;
}

export function SiteLayout({ children }: { children: ReactNode }): ReactNode {
  return (
    <div className="resort-site">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
      <Link to="/contact" className="floating-enquiry" aria-label={`Contact ${brandName}`}>
        <MessageCircle aria-hidden="true" />
        <span>Enquire</span>
      </Link>
    </div>
  );
}

function SiteHeader(): ReactNode {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link to="/" className="brand-lockup" aria-label={`${brandName} home`}>
          <span className="brand-mark">
            <Waves aria-hidden="true" />
          </span>
          <span className="brand-wordmark">
            <strong>{brandName}</strong>
            <small>CHIRALA · ANDHRA PRADESH</small>
          </span>
        </Link>
        <nav className="desktop-navigation" aria-label="Main navigation">
          {resortNavigation.map((item) => (
            <Link key={item.to} to={item.to} className="navigation-link">
              {item.label}
            </Link>
          ))}
        </nav>
        <Button asChild className="header-booking" size="default">
          <Link to="/booking">
            Book your stay <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
        <details className="mobile-navigation">
          <summary aria-label="Open navigation menu">
            <Menu aria-hidden="true" />
          </summary>
          <nav aria-label="Mobile navigation">
            {resortNavigation.map((item) => (
              <Link key={item.to} to={item.to} className="mobile-navigation-link">
                {item.label} <ChevronRight aria-hidden="true" />
              </Link>
            ))}
            <Link to="/about" className="mobile-navigation-link">
              About <ChevronRight aria-hidden="true" />
            </Link>
            <Link to="/contact" className="mobile-navigation-link">
              Contact <ChevronRight aria-hidden="true" />
            </Link>
            <Link to="/faq" className="mobile-navigation-link">
              FAQs <ChevronRight aria-hidden="true" />
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}

function SiteFooter(): ReactNode {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="brand-lockup brand-lockup--footer">
            <span className="brand-mark">
              <Waves aria-hidden="true" />
            </span>
            <span className="brand-wordmark">
              <strong>{brandName}</strong>
              <small>CHIRALA · ANDHRA PRADESH</small>
            </span>
          </Link>
          <p>A coastal homestay for slow mornings, shared meals, and days by the sea.</p>
          <span className="footer-location">
            <MapPin aria-hidden="true" /> {brandAddress}
          </span>
        </div>
        <div className="footer-link-group">
          <h2>Discover</h2>
          <Link to="/stay">Stay</Link>
          <Link to="/experiences">Experiences</Link>
          <Link to="/trip-plans">Trip plans</Link>
          <Link to="/dining">Dining</Link>
        </div>
        <div className="footer-link-group">
          <h2>More</h2>
          <Link to="/celebrations">Celebrations</Link>
          <Link to="/explore">Explore Chirala</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/about">About</Link>
        </div>
        <div className="footer-contact">
          <h2>Plan a visit</h2>
          <p>
            {brandPhone}
            <br />
            {brandEmail}
          </p>
          <Button asChild variant="outline" size="sm">
            <Link to="/contact">
              Get in touch <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {brandFullName}
        </span>
        <span>Stay. Explore. Celebrate. on the Chirala coast.</span>
        <Link to="/faq">FAQs & guest information</Link>
      </div>
    </footer>
  );
}

function Scene(props: {
  variant?: string;
  label?: string;
  image?: string;
}): ReactNode {
  const variant = props.variant ?? "coast";
  const label = props.label;
  const mapped = resolveSceneImage(variant, props.image);
  const alt = label ?? "Coastal stay photograph";

  return (
    <div className={`scene scene--${variant} scene--photo`} role="img" aria-label={alt}>
      <img className="scene-photo" src={mapped} alt="" loading="lazy" />
      <span className="scene-veil" aria-hidden="true" />
    </div>
  );
}

function SectionHeading({ section }: { section: ResortSection }): ReactNode {
  return (
    <div className="section-heading">
      <span className="eyebrow">{section.eyebrow}</span>
      <h2>{section.title}</h2>
      <p>{section.description}</p>
    </div>
  );
}

function ResortCardView({ card, index = 0 }: { card: ResortCard; index?: number }): ReactNode {
  const fallbackVariant: SceneVariant = index % 2 === 0 ? "coast" : "stay";
  const sceneVariant = card.scene ?? fallbackVariant;
  const hasScene = card.scene !== undefined || card.image !== undefined;
  const statusKind = card.statusKind ?? "pending";
  return (
    <article className={`resort-card ${card.details ? "resort-card--details" : ""}`}>
      {hasScene && card.image !== undefined ? (
        <Scene variant={sceneVariant} label={card.title} image={card.image} />
      ) : null}
      {hasScene && card.image === undefined ? <Scene variant={sceneVariant} label={card.title} /> : null}
      <div className="resort-card-content">
        {card.status === undefined ? null : (
          <span className={`status-tag status-tag--${statusKind}`}>{card.status}</span>
        )}
        {card.meta === undefined ? null : <p className="card-meta">{card.meta}</p>}
        <h3>{card.title}</h3>
        <p>{card.description}</p>
        {card.details === undefined ? null : (
          <ul className="card-detail-list">
            {card.details.map((detail) => (
              <li key={detail}>
                <Check aria-hidden="true" /> {detail}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

function ContentSection({
  section,
  page,
}: {
  section: ResortSection;
  page: ResortPageKey;
}): ReactNode {
  return (
    <section className="content-section">
      <div className="content-container">
        <SectionHeading section={section} />
        <div className={`resort-card-grid ${section.cards.length === 2 ? "resort-card-grid--two" : ""}`}>
          {page === "faq"
            ? section.cards.map((card) => (
                <details className="faq-item" key={card.title}>
                  <summary>
                    <span>{card.title}</span>
                    <ChevronRight aria-hidden="true" />
                  </summary>
                  <p>{card.description}</p>
                </details>
              ))
            : section.cards.map((card, index) => (
                <ResortCardView card={card} index={index} key={card.title} />
              ))}
        </div>
      </div>
    </section>
  );
}

function PageHero({ content }: { content: ResortPageContent }): ReactNode {
  const heroImage = content.heroImage ?? resortImages.pageHero;
  return (
    <section className="page-hero scene scene--interior scene--photo">
      <img className="scene-photo page-hero-photo" src={heroImage} alt="" />
      <span className="scene-veil page-hero-veil" aria-hidden="true" />
      <div className="page-hero-inner">
        <div className="breadcrumbs">
          <Link to="/">Resort</Link>
          <ChevronRight aria-hidden="true" />
          <span>{content.eyebrow}</span>
        </div>
        <span className="eyebrow">{content.eyebrow}</span>
        <h1>{content.title}</h1>
        <p>{content.description}</p>
        <div className="page-hero-location">
          <MapPin aria-hidden="true" /> {content.location}
        </div>
      </div>
    </section>
  );
}

function PlanComparison(): ReactNode {
  return (
    <section className="comparison-section">
      <div className="content-container">
        <SectionHeading
          section={{
            eyebrow: "At a glance",
            title: "Compare the starting points",
            description: "Details and final inclusions depend on your dates and confirmed arrangements.",
            cards: [],
          }}
        />
        <div className="comparison-table-wrap">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Plan detail</th>
                <th>Basic</th>
                <th>Premium</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>Accommodation</th>
                <td>Three-bedroom homestay</td>
                <td>Preferred room setup</td>
              </tr>
              <tr>
                <th>Food</th>
                <td>Advance enquiry</td>
                <td>Customized enquiry</td>
              </tr>
              <tr>
                <th>Experiences</th>
                <td>Optional · confirm</td>
                <td>Coordinated planning</td>
              </tr>
              <tr>
                <th>Celebrations</th>
                <td>Not included by default</td>
                <td>Custom enquiry</td>
              </tr>
              <tr>
                <th>Duration & capacity</th>
                <td>Flexible · up to 6–8 guests</td>
                <td>Flexible · tailored</td>
              </tr>
              <tr>
                <th>Pricing</th>
                <td>Quote on request</td>
                <td>Quote on request</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="fine-print">Transport, activity charges, and other add-ons are not included unless confirmed in writing.</p>
      </div>
    </section>
  );
}

function MapPlaceholder(): ReactNode {
  return (
    <section className="map-section">
      <div className="content-container map-placeholder">
        <div className="map-copy">
          <span className="eyebrow">Local orientation</span>
          <h2>Chirala, by the coast.</h2>
          <p>Find us near Chirala Beach — an easy base for Vodarevu, Ramapuram, Suryalanka, and Vetapalem day trips.</p>
          <span className="footer-location">
            <MapPin aria-hidden="true" /> {brandAddress}
          </span>
          <Button asChild variant="outline" size="sm" className="map-directions">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(brandAddress)}`}
              target="_blank"
              rel="noreferrer"
            >
              Open in Google Maps <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        </div>
        <div className="map-art map-art--photo" role="img" aria-label="Coastal map preview near Chirala Beach">
          <img src={resortImages.coastAerial} alt="" className="map-photo" loading="lazy" />
          <span className="map-pin">
            <MapPin aria-hidden="true" />
          </span>
          <span className="map-label">Chirala Beach</span>
        </div>
      </div>
    </section>
  );
}

function EnquiryForm({ subject }: { subject: string }): ReactNode {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: { preventDefault(): void; currentTarget: HTMLFormElement }): void {
    event.preventDefault();
    const form = event.currentTarget;
    const name = readFormString(form, "name", "");
    const phone = readFormString(form, "phone", "");
    const email = readFormString(form, "email", "");
    const type = readFormString(form, "type", "stay");
    const message = readFormString(form, "message", "");
    const body = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Enquiry type: ${type}`,
      "",
      message,
    ].join("\n");
    const mailto = `mailto:${brandEmail}?subject=${encodeURIComponent(`${brandName} enquiry · ${type}`)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setSubmitted(true);
  }

  return (
    <section className="enquiry-section">
      <div className="content-container enquiry-layout">
        <div className="enquiry-copy">
          <span className="eyebrow">Start a conversation</span>
          <h2>{subject}</h2>
          <p>Share a few details and we will follow up by phone or email — usually within a day.</p>
          <span className="enquiry-note">
            Opens your email app to {brandEmail}
          </span>
        </div>
        {submitted ? (
          <div className="form-confirmation" role="status">
            <span className="confirmation-icon">
              <Check aria-hidden="true" />
            </span>
            <h3>Thanks for sharing.</h3>
            <p>If your email app opened, send the draft to reach us. You can also call or WhatsApp {brandPhone}.</p>
            <Button
              variant="outline"
              onClick={() => {
                setSubmitted(false);
              }}
            >
              Edit details
            </Button>
          </div>
        ) : (
          <form className="enquiry-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label className="form-field">
                Your name
                <input autoComplete="name" name="name" placeholder="Name" required />
              </label>
              <label className="form-field">
                Phone number
                <input autoComplete="tel" name="phone" placeholder="Phone number" required />
              </label>
            </div>
            <div className="form-row">
              <label className="form-field">
                Email address
                <input autoComplete="email" name="email" placeholder="Email address" type="email" />
              </label>
              <label className="form-field">
                Enquiry type
                <select name="type" defaultValue="stay">
                  <option value="stay">Stay enquiry</option>
                  <option value="food">Food & dining</option>
                  <option value="experience">Experience</option>
                  <option value="celebration">Celebration</option>
                  <option value="other">Something else</option>
                </select>
              </label>
            </div>
            <label className="form-field">
              Your message
              <textarea name="message" placeholder="Dates, guest count, and what you have in mind" rows={4} />
            </label>
            <Button type="submit" size="lg">
              Send enquiry <ArrowRight aria-hidden="true" />
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}

export function InteriorPage({ page }: { page: ResortPageKey }): ReactNode {
  const content = resortPages[page];
  return (
    <>
      <PageHero content={content} />
      {content.sections.map((section) => (
        <ContentSection key={section.title} section={section} page={page} />
      ))}
      {page === "tripPlans" ? <PlanComparison /> : null}
      {page === "explore" ? <MapPlaceholder /> : null}
      {page === "celebrations" ? <EnquiryForm subject="Tell us what you’re celebrating." /> : null}
      {page === "contact" ? <EnquiryForm subject="How can we help with your visit?" /> : null}
      <FinalCallout page={page} />
    </>
  );
}

function FinalCallout({ page }: { page: ResortPageKey }): ReactNode {
  const isContact = page === "contact";
  return (
    <section className="final-callout">
      <div className="final-callout-inner">
        <span className="eyebrow">
          {brandName} · Chirala
        </span>
        <h2>{isContact ? "We’ll help you plan the details." : "Your coastal escape starts here."}</h2>
        <p>Share your dates and group size to begin a no-pressure conversation.</p>
        <div className="button-row">
          <Button asChild size="lg">
            <Link to="/booking">
              Plan your stay <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/contact">Make an enquiry</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function HomePage(): ReactNode {
  const [searchNotice, setSearchNotice] = useState(false);

  function handleSearch(event: { preventDefault(): void }): void {
    event.preventDefault();
    setSearchNotice(true);
  }

  return (
    <>
      <section className="home-hero scene scene--hero scene--photo">
        <img className="scene-photo home-hero-photo" src={resortImages.hero} alt="" />
        <span className="scene-veil home-hero-veil" aria-hidden="true" />
        <div className="home-hero-content">
          <span className="hero-location">
            <MapPin aria-hidden="true" /> CHIRALA BEACH · ANDHRA PRADESH
          </span>
          <h1>{brandName}</h1>
          <p className="hero-manifesto">Stay. Explore. Celebrate.</p>
          <p className="hero-description">
            A welcoming coastal homestay for comfortable stays, homemade food, and days shaped by the sea.
          </p>
          <div className="button-row">
            <Button asChild size="lg">
              <Link to="/stay">
                Explore our stay <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/trip-plans">Plan your trip</Link>
            </Button>
          </div>
        </div>
        <div className="hero-side-note">
          <span>01</span>
          <span>THE CHIRALA COAST</span>
        </div>
      </section>

      <section className="booking-strip-section">
        <div className="content-container booking-strip">
          <div className="booking-strip-intro">
            <span className="eyebrow">Begin with your dates</span>
            <h2>When would you like to come?</h2>
          </div>
          <form className="availability-form" onSubmit={handleSearch}>
            <label className="form-field">
              Check-in
              <input aria-label="Check-in date" name="checkin" type="date" />
            </label>
            <label className="form-field">
              Check-out
              <input aria-label="Check-out date" name="checkout" type="date" />
            </label>
            <label className="form-field">
              Guests
              <select name="guests" defaultValue="2">
                <option value="1">1 guest</option>
                <option value="2">2 guests</option>
                <option value="3">3 guests</option>
                <option value="4">4 guests</option>
                <option value="group">5+ guests</option>
              </select>
            </label>
            <label className="form-field">
              Rooms
              <select name="rooms" defaultValue="1">
                <option value="1">1 room</option>
                <option value="2">2 rooms</option>
                <option value="3">3 rooms</option>
              </select>
            </label>
            <Button type="submit" size="lg">
              Search dates <ArrowRight aria-hidden="true" />
            </Button>
          </form>
          {searchNotice ? (
            <p className="booking-note" role="status">
              Dates noted. Continue to the planner so we can confirm availability and send a quote.{" "}
              <Link to="/booking">Open booking planner</Link>.
            </p>
          ) : null}
          <p className="booking-note">We confirm availability personally — no live inventory on this site.</p>
        </div>
      </section>

      <section className="home-introduction">
        <div className="content-container introduction-grid">
          <div className="introduction-copy">
            <span className="eyebrow">A slower kind of coastal stay</span>
            <h2>
              Come for the coast.
              <br />
              Stay for the feeling.
            </h2>
            <p>
              {brandName} is a three-bedroom beachside homestay in Chirala — a calm base for homemade meals, sea-air
              mornings, and celebrations planned at your pace.
            </p>
            <ul className="introduction-points" aria-label="What to expect">
              <li>Three bedrooms</li>
              <li>Homemade Andhra meals</li>
              <li>Steps from the beach</li>
              <li>Enquiry-led stays</li>
            </ul>
            <div className="introduction-actions">
              <Link to="/about" className="text-link">
                A little about us <ArrowRight aria-hidden="true" />
              </Link>
              <Link to="/stay" className="text-link text-link--muted">
                Explore the stay <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="introduction-media">
            <Scene variant="stay" label="Chirala coastal stay" image={resortImages.property} />
            <div className="introduction-media-meta">
              <p className="introduction-caption">Near Chirala Beach · Andhra Pradesh</p>
              <p className="introduction-caption introduction-caption--soft">Whole-home stay · Sleeps 6–8</p>
            </div>
          </div>
        </div>
      </section>

      <HomeSection
        eyebrow="Stay a while"
        title="A homestay made for togetherness."
        description="Three bedrooms, a balcony, shared spaces, and a rooftop coffee shop — ready for your group."
        cards={[
          {
            title: "Three-bedroom homestay",
            description: "Sea Breeze, Palm Courtyard, and Horizon rooms for families and friends.",
            status: "Sleeps 6–8",
            statusKind: "available",
            scene: "room",
            image: resortImages.bedroom,
          },
          {
            title: "Comfortable essentials",
            description: "Air conditioning, bathroom heaters, Wi-Fi, parking, and shared relaxation spaces.",
            scene: "stay",
            image: resortImages.stay,
          },
          {
            title: "Separate kitchen",
            description: "A dedicated kitchen and grocery arrangements discussed in advance.",
            scene: "food",
            image: resortImages.food,
          },
        ]}
        link="/stay"
        linkText="Explore the stay"
      />

      <HomeSection
        eyebrow="Coastal experiences"
        title="Make space for the unexpected."
        description="From a quiet beach hour to an activity with a local operator, we confirm what is possible before you travel."
        cards={[
          {
            title: "Buggy rides",
            description: "Coastal buggy outings with local operators.",
            status: "Partner-operated",
            statusKind: "partner",
            scene: "coast",
            image: resortImages.coastAerial,
          },
          {
            title: "Jet skiing & paragliding",
            description: "Water thrills when conditions allow; paragliding is seasonal.",
            status: "Confirm before travel",
            statusKind: "pending",
            scene: "coast",
            image: resortImages.adventure,
          },
          {
            title: "Beach tent & sunset",
            description: "Shaded setups and slower golden-hour plans.",
            status: "Enquiry-led",
            statusKind: "enquiry",
            scene: "stay",
            image: resortImages.tents,
          },
        ]}
        link="/experiences"
        linkText="Browse experiences"
      />

      <section className="home-plan-band">
        <div className="content-container plan-band-inner">
          <div>
            <span className="eyebrow">Two ways to begin</span>
            <h2>
              Keep it simple.
              <br />
              Or make it yours.
            </h2>
            <p>Basic and Premium plans are flexible starting points. Prices and final inclusions are confirmed directly.</p>
            <Button asChild variant="outline" size="lg">
              <Link to="/trip-plans">
                Compare trip plans <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <div className="plan-band-cards">
            <article>
              <span>01 · A relaxed base</span>
              <h3>Basic</h3>
              <p>Stay details, food arrangements, and a little local exploring.</p>
              <small>Quote on request</small>
            </article>
            <article>
              <span>02 · Made around you</span>
              <h3>Premium</h3>
              <p>Customized meals, experiences, celebrations, and trip planning.</p>
              <small>Custom enquiry</small>
            </article>
          </div>
        </div>
      </section>

      <section className="home-dining-section">
        <div className="content-container editorial-split">
          <Scene variant="food" label="Homemade dining" image={resortImages.food} />
          <div className="editorial-copy">
            <span className="eyebrow">A table that feels like home</span>
            <h2>
              Homemade food.
              <br />
              Rooftop coffee.
            </h2>
            <p>
              Traditional Andhra meals, customized requests, a separate kitchen, and a rooftop coffee shop. Menus and
              prices are shared on enquiry.
            </p>
            <Button asChild variant="outline">
              <Link to="/dining">
                Discover dining <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <HomeSection
        eyebrow="Gather by the sea"
        title="A reason to make a memory."
        description="Birthdays, anniversaries, romantic dinners, family gatherings, and private celebrations shaped around your ideas."
        cards={[
          {
            title: "Birthdays & anniversaries",
            description: "Talk through décor, cake, and the kind of gathering you imagine.",
            scene: "celebration",
            image: resortImages.celebration,
          },
          {
            title: "A dinner for two",
            description: "Ask about a private meal, outdoor dining, or a sunset setting.",
            scene: "food",
            image: resortImages.food,
          },
          {
            title: "Gather with your people",
            description: "Share the guest count, date, and special requirements in advance.",
            scene: "stay",
            image: resortImages.homestay,
          },
        ]}
        link="/celebrations"
        linkText="Plan a celebration"
      />

      <section className="explore-band">
        <div className="content-container explore-band-inner">
          <div>
            <span className="eyebrow">Around Chirala</span>
            <h2>Take the long way along the coast.</h2>
            <p>Chirala, Vodarevu, Ramapuram, Suryalanka, and Vetapalem — easy day trips from the homestay.</p>
            <Button asChild variant="outline">
              <Link to="/explore">
                Explore the coast <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <div className="coastline-list">
            {[
              { place: "Chirala Beach", distance: "1–3 km" },
              { place: "Vodarevu", distance: "≈ 20 km" },
              { place: "Ramapuram", distance: "≈ 14 km" },
              { place: "Suryalanka", distance: "≈ 50 km" },
              { place: "Vetapalem", distance: "≈ 9 km" },
            ].map((item, index) => (
              <div key={item.place}>
                <span>0{index + 1}</span>
                <strong>{item.place}</strong>
                <span>{item.distance}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-gallery-section">
        <div className="content-container">
          <div className="section-heading section-heading--row">
            <div>
              <span className="eyebrow">A first look</span>
              <h2>Little scenes of a coastal stay.</h2>
            </div>
            <Button asChild variant="outline">
              <Link to="/gallery">
                Open gallery <ArrowUpRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <div className="gallery-preview-grid">
            <Scene variant="coast" label="Beach" image={resortImages.coast} />
            <Scene variant="room" label="Room" image={resortImages.bedroom} />
            <Scene variant="cafe" label="Rooftop café" image={resortImages.cafe} />
          </div>
        </div>
      </section>

      <section className="testimonial-section">
        <div className="content-container testimonial-inner">
          <span className="eyebrow">A note from our guests</span>
          <blockquote>
            “We came for the beach and stayed for the quiet mornings, homemade food, and the rooftop coffee at sunset.
            Exactly the coastal pause we needed.”
          </blockquote>
          <p>Priya & family · Hyderabad</p>
        </div>
      </section>

      <FinalCallout page="about" />
    </>
  );
}

function HomeSection({
  eyebrow,
  title,
  description,
  cards,
  link,
  linkText,
}: {
  eyebrow: string;
  title: string;
  description: string;
  cards: Array<ResortCard>;
  link: "/stay" | "/experiences" | "/celebrations";
  linkText: string;
}): ReactNode {
  return (
    <section className="content-section home-content-section">
      <div className="content-container">
        <div className="section-heading section-heading--row">
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          <Button asChild variant="outline">
            <Link to={link}>
              {linkText} <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <div className="resort-card-grid">
          {cards.map((card, index) => (
            <ResortCardView card={card} index={index} key={card.title} />
          ))}
        </div>
      </div>
    </section>
  );
}

function BookingStepContent({ step }: { step: number }): ReactNode {
  if (step === 0) {
    return (
      <div className="wizard-screen">
        <span className="eyebrow">01 · Stay details</span>
        <h2>When should we imagine your visit?</h2>
        <p>Share preferred dates — we will confirm availability personally.</p>
        <div className="form-row">
          <label className="form-field">
            Check-in
            <input type="date" defaultValue="2026-12-18" />
          </label>
          <label className="form-field">
            Check-out
            <input type="date" defaultValue="2026-12-20" />
          </label>
        </div>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div className="wizard-screen">
        <span className="eyebrow">02 · Guests & rooms</span>
        <h2>Who’s coming along?</h2>
        <p>The homestay comfortably hosts around 6–8 guests across three bedrooms.</p>
        <div className="form-row">
          <label className="form-field">
            Guests
            <select defaultValue="4">
              <option value="2">2 guests</option>
              <option value="3">3 guests</option>
              <option value="4">4 guests</option>
              <option value="group">5+ guests · enquire</option>
            </select>
          </label>
          <label className="form-field">
            Rooms
            <select defaultValue="3">
              <option value="1">1 room</option>
              <option value="2">2 rooms</option>
              <option value="3">3 rooms</option>
            </select>
          </label>
        </div>
      </div>
    );
  }
  if (step === 2) {
    return (
      <div className="wizard-screen">
        <span className="eyebrow">03 · Stay preview</span>
        <h2>A sample stay to discuss.</h2>
        <p className="demo-notice">Illustrative preview — final availability is confirmed by the team.</p>
        <article className="sample-result">
          <Scene variant="stay" label="Homestay preview" image={resortImages.homestay} />
          <div>
            <span className="status-tag status-tag--available">Whole-home stay</span>
            <h3>Three-bedroom beachside homestay</h3>
            <p>Ask us to confirm availability and the best room setup for your group.</p>
            <strong>Price · Quote on request</strong>
          </div>
        </article>
      </div>
    );
  }
  if (step === 3) {
    return (
      <div className="wizard-screen">
        <span className="eyebrow">04 · Package selection</span>
        <h2>Choose a starting point.</h2>
        <div className="wizard-choice-grid">
          <label className="choice-card">
            <input type="radio" name="package" defaultChecked />
            <span>
              <strong>Basic</strong>
              <small>Stay, essential facilities, food enquiry, and beach exploration.</small>
              <b>Quote on request</b>
            </span>
          </label>
          <label className="choice-card">
            <input type="radio" name="package" />
            <span>
              <strong>Premium</strong>
              <small>Customized food, experience planning, and celebration enquiries.</small>
              <b>Quote on request</b>
            </span>
          </label>
        </div>
      </div>
    );
  }
  if (step === 4) {
    return (
      <div className="wizard-screen">
        <span className="eyebrow">05 · Additional experiences</span>
        <h2>Anything you’d like to explore?</h2>
        <p>Optional ideas — we will confirm operators, timing, and costs with you.</p>
        <div className="wizard-check-list">
          {[
            "Beach tent arrangement · enquire",
            "Homemade meal preferences · enquire",
            "Partner activity · confirm first",
            "Celebration details · enquire",
          ].map((item) => (
            <label key={item}>
              <input type="checkbox" />
              {item}
            </label>
          ))}
        </div>
      </div>
    );
  }
  if (step === 5) {
    return (
      <div className="wizard-screen">
        <span className="eyebrow">06 · Guest information</span>
        <h2>Who should we make this plan for?</h2>
        <div className="form-row">
          <label className="form-field">
            Name
            <input autoComplete="name" placeholder="Your name" />
          </label>
          <label className="form-field">
            Phone
            <input autoComplete="tel" placeholder="Phone number" />
          </label>
        </div>
        <label className="form-field">
          Email
          <input autoComplete="email" placeholder="Email address" type="email" />
        </label>
      </div>
    );
  }
  if (step === 6) {
    return (
      <div className="wizard-screen">
        <span className="eyebrow">07 · Booking summary</span>
        <h2>A draft plan, not a reservation.</h2>
        <dl className="summary-list">
          <div>
            <dt>Dates</dt>
            <dd>18–20 Dec 2026 · sample</dd>
          </div>
          <div>
            <dt>Guests & rooms</dt>
            <dd>4 guests · 3 rooms</dd>
          </div>
          <div>
            <dt>Stay</dt>
            <dd>Three-bedroom homestay</dd>
          </div>
          <div>
            <dt>Package</dt>
            <dd>Basic or Premium · selected in discussion</dd>
          </div>
          <div>
            <dt>Price</dt>
            <dd>Quote on request</dd>
          </div>
        </dl>
        <p className="demo-notice">No payment is taken here — we confirm and quote by phone or email.</p>
      </div>
    );
  }
  return (
    <div className="wizard-screen wizard-confirmation">
      <span className="confirmation-icon">
        <Check aria-hidden="true" />
      </span>
      <span className="eyebrow">08 · Next step</span>
      <h2>Your draft is ready to discuss.</h2>
      <p>
        Send an enquiry or call {brandPhone} so we can confirm availability and share a quote for your dates.
      </p>
      <Button asChild variant="outline">
        <Link to="/contact">
          View contact options <ArrowRight aria-hidden="true" />
        </Link>
      </Button>
    </div>
  );
}

const bookingSteps = [
  "Stay details",
  "Guests & rooms",
  "Example results",
  "Package",
  "Experiences",
  "Guest info",
  "Summary",
  "Confirmation",
];

export function BookingPage(): ReactNode {
  const [step, setStep] = useState(0);
  const currentStep = bookingSteps[step] ?? bookingSteps[0] ?? "Stay details";

  return (
    <>
      <PageHero
        content={{
          ...resortPages.contact,
          eyebrow: "Booking planner",
          title: "Plan your coastal stay.",
          description:
            "A guided stay planner. Share your preferences, then enquire — we confirm availability and pricing personally.",
          location: "Enquiry-led · Quote on request",
          heroImage: resortImages.property,
          sections: [],
        }}
      />
      <section className="booking-wizard-section">
        <div className="content-container">
          <div className="demo-notice demo-notice--wide">
            <CalendarDays aria-hidden="true" /> Guided planner · Final confirmation happens by phone or email.
          </div>
          <div className="wizard-layout">
            <aside className="wizard-sidebar">
              <span className="eyebrow">Your trip, step by step</span>
              <h2>Stay planner</h2>
              <p>Walk through a sample enquiry. When you are ready, contact us to confirm.</p>
              <ol className="wizard-step-list">
                {bookingSteps.map((label, index) => (
                  <li key={label}>
                    <button
                      className={index === step ? "wizard-step wizard-step--active" : "wizard-step"}
                      type="button"
                      onClick={() => {
                        setStep(index);
                      }}
                      aria-current={index === step ? "step" : undefined}
                    >
                      <span>{index < step ? <Check aria-hidden="true" /> : `0${index + 1}`}</span>
                      {label}
                    </button>
                  </li>
                ))}
              </ol>
            </aside>
            <div className="wizard-main">
              <div className="wizard-progress">
                <span style={{ width: `${((step + 1) / bookingSteps.length) * 100}%` }} />
              </div>
              <div className="wizard-step-caption">
                STEP 0{step + 1} OF 08 · {currentStep}
              </div>
              <BookingStepContent step={step} />
              {step < 7 ? (
                <div className="wizard-controls">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setStep((current) => Math.max(0, current - 1));
                    }}
                    disabled={step === 0}
                  >
                    Back
                  </Button>
                  <Button
                    onClick={() => {
                      setStep((current) => Math.min(7, current + 1));
                    }}
                  >
                    Continue <ArrowRight aria-hidden="true" />
                  </Button>
                </div>
              ) : (
                <div className="wizard-controls">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setStep(0);
                    }}
                  >
                    Start over
                  </Button>
                </div>
              )}
            </div>
          </div>
          <section className="urgent-booking">
            <div>
              <span className="eyebrow">Need a quick answer?</span>
              <h2>Last-minute plans?</h2>
              <p>
                Call or WhatsApp {brandPhone} and we will help as soon as we can.
              </p>
            </div>
            <Button asChild variant="outline">
              <a href={`tel:${brandPhone.replaceAll(" ", "")}`}>
                Call now <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </section>
        </div>
      </section>
    </>
  );
}
