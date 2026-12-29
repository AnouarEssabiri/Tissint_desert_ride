"use client";

import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bike,
  Camera,
  Check,
  Coffee,
  Gift,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Mountain,
  Music2,
  Palmtree,
  Plus,
  Settings2,
  ShieldCheck,
  Sun,
  Utensils,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  adventureSteps,
  experiences,
  faqs,
  gallery,
  menuCategories,
  packageInclusions,
  reasonsToRide,
  riderPersonas,
  restaurantImages,
} from "@/data/site-content";
import { translate as translateCopy } from "@/data/translations";
import { siteConfig } from "@/config/site";
import {
  createWhatsAppUrl,
  getBookingTotal,
  getLocalDateString,
  getPricePerQuad,
  validateBooking,
} from "@/lib/booking";
import type {
  BookingDetails,
  BookingErrors,
  BookingField,
  Language,
  PackageId,
  PeoplePerQuad,
} from "@/types";

const icons: Record<string, LucideIcon> = {
  bike: Bike,
  camera: Camera,
  coffee: Coffee,
  gift: Gift,
  mountain: Mountain,
  music: Music2,
  palmtree: Palmtree,
  settings: Settings2,
  sun: Sun,
  users: Users,
};
type IconName = keyof typeof icons;

const languages: { value: Language; label: string; name: string }[] = [
  { value: "en", label: "EN", name: "English" },
  { value: "fr", label: "FR", name: "Français" },
  { value: "ar", label: "عربي", name: "العربية" },
];

const navLinks = [
  ["Experiences", "#exp"],
  ["Packages", "#pk"],
  ["Menu", "#menu"],
  ["Gallery", "#gal"],
  ["FAQ", "#faq"],
] as const;

const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, "")}`;

function Icon({
  name,
  size = 20,
  ...props
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  const IconComponent = icons[name];
  return <IconComponent aria-hidden="true" size={size} {...props} />;
}

function LanguageSwitcher({
  language,
  onChange,
}: {
  language: Language;
  onChange: (language: Language) => void;
}) {
  return (
    <div aria-label="Language" className="language-switch" role="group">
      {languages.map((item) => (
        <button
          key={item.value}
          aria-label={item.name}
          aria-pressed={language === item.value}
          lang={item.value}
          onClick={() => onChange(item.value)}
          type="button"
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  id,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
  id?: string;
}) {
  return (
    <div className={`section-heading${centered ? " centered" : ""}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 id={id}>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

export default function LandingPage() {
  const [language, setLanguage] = useState<Language>("en");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(0);
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const [packageId, setPackageId] = useState<PackageId>("standard");
  const [peoplePerQuad, setPeoplePerQuad] = useState<PeoplePerQuad>(2);
  const [quadCount, setQuadCount] = useState(1);
  const [formValues, setFormValues] = useState<BookingDetails>({
    name: "",
    phone: "",
    date: "",
    time: "",
    notes: "",
  });
  const [fieldErrors, setFieldErrors] = useState<BookingErrors>({});
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const galleryTriggerRef = useRef<HTMLButtonElement>(null);
  const t = useCallback(
    (text: string) => translateCopy(language, text),
    [language],
  );
  const total = useMemo(
    () => getBookingTotal(packageId, peoplePerQuad, quadCount),
    [packageId, peoplePerQuad, quadCount],
  );

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const revealTargets = Array.from(
      document.querySelectorAll<HTMLElement>(
        [
          ".section-heading",
          ".experience-card",
          ".timeline li",
          ".package-card",
          ".booking-panel",
          ".summary-panel",
          ".restaurant-image",
          ".menu-tabs",
          ".menu-items",
          ".hospitality-photo",
          ".hospitality-points",
          ".about-image",
          ".about-copy > p",
          ".about-copy > .button",
          ".gallery-grid > button",
          ".social-grid > a",
          ".reason",
          ".review-note",
          ".faq-list > details",
          ".footer-grid > *",
        ].join(","),
      ),
    );

    if (revealTargets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" },
    );

    document.documentElement.classList.add("motion-ready");
    revealTargets.forEach((element) => {
      const siblings = Array.from(element.parentElement?.children ?? []);
      const siblingIndex = siblings.indexOf(element);
      element.style.setProperty(
        "--reveal-delay",
        `${Math.min(siblingIndex, 4) * 55}ms`,
      );
      element.classList.add("reveal-on-scroll");
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
      revealTargets.forEach((element) => {
        element.classList.remove("reveal-on-scroll", "is-visible");
        element.style.removeProperty("--reveal-delay");
      });
    };
  }, []);

  useEffect(() => {
    if (selectedPhoto === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedPhoto(null);
      if (event.key === "ArrowLeft") {
        setSelectedPhoto((current) =>
          current === null ? null : (current + gallery.length - 1) % gallery.length,
        );
      }
      if (event.key === "ArrowRight") {
        setSelectedPhoto((current) =>
          current === null ? null : (current + 1) % gallery.length,
        );
      }
      if (event.key === "Tab") {
        const controls = document.querySelectorAll<HTMLButtonElement>(
          ".lightbox button:not([disabled])",
        );
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      galleryTriggerRef.current?.focus();
    };
  }, [selectedPhoto]);

  function changeLanguage(nextLanguage: Language) {
    setLanguage(nextLanguage);
    setMobileNavOpen(false);
  }

  function updateFormField(field: BookingField, value: string) {
    setFormValues((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const errors = validateBooking(formValues, getLocalDateString());
    setFieldErrors(errors);

    const firstInvalidField = (
      ["name", "phone", "date", "time"] as const
    ).find((field) => errors[field]);

    if (firstInvalidField) {
      document.getElementById(`booking-${firstInvalidField}`)?.focus();
      return;
    }

    const requestUrl = createWhatsAppUrl(
      formValues,
      packageId,
      peoplePerQuad,
      quadCount,
    );
    window.location.assign(requestUrl);
  }

  const photoIndex = selectedPhoto ?? 0;
  const activePhoto = selectedPhoto === null ? null : gallery[photoIndex];
  const activeMenuCategory = menuCategories[activeMenu];
  const formatPrice = (amount: number) => `${amount} MAD`;

  return (
    <>
      <a className="skip-link" href="#main">
        {t("Skip to content")}
      </a>

      <header className="site-header">
        <div className="nav-inner">
          <a aria-label={t("Tissint Desert Ride logo")} className="brand" href="#top">
            <Image
              alt="Tissint Desert Ride"
              fill
              priority
              sizes="154px"
              src="/images/logo.webp"
              style={{ objectFit: "contain", objectPosition: "left center" }}
            />
          </a>

          <nav aria-label={t("Main navigation")} className="desktop-nav">
            {navLinks.map(([label, href]) => (
              <a key={href} href={href}>
                {t(label)}
              </a>
            ))}
          </nav>

          <LanguageSwitcher language={language} onChange={changeLanguage} />

          <a className="button nav-cta" href="#book">
            {t("Book now")}
            <ArrowUpRight aria-hidden="true" size={17} />
          </a>

          <button
            aria-controls="mobile-navigation"
            aria-expanded={mobileNavOpen}
            aria-label={mobileNavOpen ? t("Close menu") : t("Open menu")}
            className="menu-toggle"
            onClick={() => setMobileNavOpen((open) => !open)}
            type="button"
          >
            {mobileNavOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <nav
          aria-label={t("Mobile navigation")}
          className="mobile-nav"
          hidden={!mobileNavOpen}
          id="mobile-navigation"
        >
          {navLinks.map(([label, href]) => (
            <a href={href} key={href} onClick={() => setMobileNavOpen(false)}>
              {t(label)}
            </a>
          ))}
          <a href="#book" onClick={() => setMobileNavOpen(false)}>
            {t("Book now")}
          </a>
        </nav>
      </header>

      <main id="main">
        <section aria-labelledby="hero-title" className="hero" id="top">
          <div className="hero-image">
            <Image
              alt="Quad riders heading toward the setting sun"
              fill
              priority
              quality={75}
              sizes="100vw"
              src="/images/riding-sunset.webp"
            />
          </div>
          <div aria-hidden="true" className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow">{t("Quad · Sandboarding · Restaurant")}</p>
            <h1 id="hero-title">
              {t("Discover the Desert.")}
              <span>{t("Feel the Adventure.")}</span>
            </h1>
            <p className="hero-copy">
              {t(
                "Experience the magic of Morocco through unforgettable quad biking, sandboarding, breathtaking landscapes, and authentic Moroccan hospitality.",
              )}
            </p>
            <div className="button-row">
              <a className="button" href="#pk">
                {t("Explore Our Packages")}
                <ArrowUpRight aria-hidden="true" size={18} />
              </a>
              <a className="button button-secondary" href="#book">
                {t("Book Your Adventure")}
              </a>
            </div>
            <p className="hero-footnote">
              {t("Two hours. A lifetime of desert memories.")}
            </p>
          </div>
        </section>

        <section aria-labelledby="experiences-title" className="section" id="exp">
          <div className="container">
            <SectionHeading
              description={t(
                "One 2-hour ride, packed with the best of the dunes.",
              )}
              eyebrow={t("Made for the open desert")}
              id="experiences-title"
              title={t("Six ways to feel the desert")}
            />
            <div className="experience-grid">
              {experiences.map((experience) => (
                <article className="experience-card" key={experience.title}>
                  <div className="experience-image">
                    <Image
                      alt={t(experience.alt)}
                      fill
                      sizes="(max-width: 600px) 48vw, (max-width: 850px) 48vw, 33vw"
                      src={experience.image}
                    />
                  </div>
                  <div className="experience-copy">
                    <h3>{t(experience.title)}</h3>
                    <p>{t(experience.description)}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="timeline-title"
          className="section timeline-section"
          id="tl"
        >
          <div className="container">
            <SectionHeading
              centered
              description={t(
                "An illustrative experience flow, not a minute-by-minute schedule.",
              )}
              eyebrow={t("A journey through the dunes")}
              id="timeline-title"
              title={t("Your 2-Hour Desert Adventure")}
            />
            <ol className="timeline">
              {adventureSteps.map(([label, icon], index) => (
                <li key={label}>
                  <span aria-hidden="true" className="timeline-marker">
                    <Icon name={icon} size={19} />
                  </span>
                  <span className="timeline-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p>{t(label)}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="packages-title" className="section" id="pk">
          <div className="container">
            <SectionHeading
              description={t(
                "Prices are per quad, depending on how many people ride on it.",
              )}
              eyebrow={t("Choose your ride")}
              id="packages-title"
              title={t("Choose your package")}
            />
            <div className="package-grid">
              {(["standard", "vip"] as const).map((id) => (
                <article
                  className={`package-card${id === "vip" ? " is-vip" : ""}`}
                  key={id}
                >
                  {id === "vip" ? (
                    <span className="package-tag">{t("Most complete")}</span>
                  ) : null}
                  <h3>{t(`${id === "vip" ? "VIP" : "Standard"} · 2 Hours`)}</h3>
                  <ul className="inclusion-list">
                    {packageInclusions[id].map((inclusion) => (
                      <li key={inclusion}>
                        <Check aria-hidden="true" size={17} />
                        <span>{t(inclusion)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="package-prices">
                    {([1, 2] as const).map((people) => (
                      <div className="price-line" key={people}>
                        <span>
                          {t(
                            people === 1
                              ? "1 person per quad"
                              : "2 people per quad",
                          )}
                        </span>
                        <strong>
                          {formatPrice(getPricePerQuad(id, people))}
                        </strong>
                      </div>
                    ))}
                  </div>
                  <a
                    className="button"
                    href="#book"
                    onClick={() => setPackageId(id)}
                  >
                    {t(id === "vip" ? "Book VIP" : "Book Standard")}
                    <ArrowUpRight aria-hidden="true" size={17} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="booking-title"
          className="section booking-section"
          id="book"
        >
          <div className="container">
            <SectionHeading
              description={t(
                "Fill in your details and we’ll open WhatsApp with your request ready to send. Your booking is not confirmed until we reply on WhatsApp.",
              )}
              eyebrow={t("A few details, then you’re on your way")}
              id="booking-title"
              title={t("Reserve on WhatsApp")}
            />
            <div className="booking-grid">
              <form
                className="booking-panel"
                noValidate
                onSubmit={submitBooking}
              >
                <p>{t("Select your ride")}</p>

                <fieldset className="choice-group">
                  <legend className="field-legend">{t("Package")}</legend>
                  <div className="choice-row" id="booking-package">
                    {(["standard", "vip"] as const).map((id) => (
                      <button
                        aria-pressed={packageId === id}
                        className="choice-button"
                        key={id}
                        onClick={() => setPackageId(id)}
                        type="button"
                      >
                        {id === "vip" ? "VIP" : t("Standard")}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="choice-group">
                  <legend className="field-legend">
                    {t("People per quad")}
                  </legend>
                  <div className="choice-row">
                    {([1, 2] as const).map((people) => (
                      <button
                        aria-pressed={peoplePerQuad === people}
                        className="choice-button"
                        key={people}
                        onClick={() => setPeoplePerQuad(people)}
                        type="button"
                      >
                        {t(people === 1 ? "1 person" : "2 people")}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="field-group">
                  <span className="field-label" id="quad-count-label">
                    {t("Number of quads")}
                  </span>
                  <div
                    aria-labelledby="quad-count-label"
                    className="quantity-control"
                    role="group"
                  >
                    <button
                      aria-label={t("Fewer quads")}
                      disabled={quadCount <= 1}
                      onClick={() => setQuadCount((count) => Math.max(1, count - 1))}
                      type="button"
                    >
                      <Minus aria-hidden="true" size={18} />
                    </button>
                    <output aria-live="polite">{quadCount}</output>
                    <button
                      aria-label={t("More quads")}
                      disabled={quadCount >= 20}
                      onClick={() =>
                        setQuadCount((count) => Math.min(20, count + 1))
                      }
                      type="button"
                    >
                      <Plus aria-hidden="true" size={18} />
                    </button>
                  </div>
                </div>

                <div className="field-group">
                  <label className="field-label" htmlFor="booking-name">
                    {t("Full name")}
                  </label>
                  <input
                    autoComplete="name"
                    id="booking-name"
                    name="name"
                    onChange={(event) =>
                      updateFormField("name", event.currentTarget.value)
                    }
                    aria-describedby={
                      fieldErrors.name ? "booking-name-error" : undefined
                    }
                    aria-invalid={Boolean(fieldErrors.name)}
                    required
                    value={formValues.name}
                  />
                  <p
                    className="field-error"
                    id="booking-name-error"
                    role={fieldErrors.name ? "alert" : undefined}
                  >
                    {t(fieldErrors.name ?? "")}
                  </p>
                </div>

                <div className="field-group">
                  <label className="field-label" htmlFor="booking-phone">
                    {t("Phone number")}
                  </label>
                  <input
                    autoComplete="tel"
                    id="booking-phone"
                    inputMode="tel"
                    name="phone"
                    onChange={(event) =>
                      updateFormField("phone", event.currentTarget.value)
                    }
                    placeholder="+212 …"
                    aria-describedby={
                      fieldErrors.phone ? "booking-phone-error" : undefined
                    }
                    aria-invalid={Boolean(fieldErrors.phone)}
                    required
                    type="tel"
                    value={formValues.phone}
                  />
                  <p
                    className="field-error"
                    id="booking-phone-error"
                    role={fieldErrors.phone ? "alert" : undefined}
                  >
                    {t(fieldErrors.phone ?? "")}
                  </p>
                </div>

                <div className="field-row">
                  <div className="field-group">
                    <label className="field-label" htmlFor="booking-date">
                      {t("Date")}
                    </label>
                    <input
                      id="booking-date"
                      name="date"
                      onChange={(event) =>
                        updateFormField("date", event.currentTarget.value)
                      }
                      aria-describedby={
                        fieldErrors.date ? "booking-date-error" : undefined
                      }
                      aria-invalid={Boolean(fieldErrors.date)}
                      required
                      type="date"
                      value={formValues.date}
                    />
                    <p
                      className="field-error"
                      id="booking-date-error"
                      role={fieldErrors.date ? "alert" : undefined}
                    >
                      {t(fieldErrors.date ?? "")}
                    </p>
                  </div>

                  <div className="field-group">
                    <label className="field-label" htmlFor="booking-time">
                      {t("Preferred time")}
                    </label>
                    <input
                      id="booking-time"
                      name="time"
                      onChange={(event) =>
                        updateFormField("time", event.currentTarget.value)
                      }
                      aria-describedby={
                        fieldErrors.time ? "booking-time-error" : undefined
                      }
                      aria-invalid={Boolean(fieldErrors.time)}
                      required
                      type="time"
                      value={formValues.time}
                    />
                    <p
                      className="field-error"
                      id="booking-time-error"
                      role={fieldErrors.time ? "alert" : undefined}
                    >
                      {t(fieldErrors.time ?? "")}
                    </p>
                  </div>
                </div>

                <div className="field-group">
                  <label className="field-label" htmlFor="booking-notes">
                    {t("Additional notes (optional)")}
                  </label>
                  <textarea
                    id="booking-notes"
                    maxLength={1000}
                    name="notes"
                    onChange={(event) =>
                      updateFormField("notes", event.currentTarget.value)
                    }
                    value={formValues.notes}
                  />
                </div>

                <button className="button booking-submit" type="submit">
                  <MessageCircle aria-hidden="true" size={19} />
                  {t("Send booking request on WhatsApp")}
                </button>
              </form>

              <aside
                aria-label={t("Your booking")}
                className="summary-panel"
              >
                <h3>{t("Your booking")}</h3>
                <dl>
                  <div className="summary-line">
                    <dt>{t("Package")}</dt>
                    <dd>{t(packageId === "vip" ? "VIP" : "Standard")}</dd>
                  </div>
                  <div className="summary-line">
                    <dt>{t("Quads × people")}</dt>
                    <dd>
                      {quadCount} ×{" "}
                      {t(peoplePerQuad === 1 ? "1 person" : "2 people")}
                    </dd>
                  </div>
                  <div className="summary-line">
                    <dt>{t("Price per quad")}</dt>
                    <dd>
                      {formatPrice(getPricePerQuad(packageId, peoplePerQuad))}
                    </dd>
                  </div>
                </dl>
                <div className="summary-total">
                  <span>{t("Total price")}</span>
                  <strong aria-live="polite">{formatPrice(total)}</strong>
                </div>
                <p className="booking-disclaimer">
                  {t(
                    "This opens WhatsApp with a prepared request; you still need to press Send.",
                  )}{" "}
                  {t(
                    "Your reservation is confirmed only once our team replies to you on WhatsApp.",
                  )}
                </p>
              </aside>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="restaurant-title"
          className="section restaurant-section"
          id="menu"
        >
          <div className="container restaurant-layout">
            <div className="restaurant-copy">
              <SectionHeading
                eyebrow={t("A seat at our table")}
                id="restaurant-title"
                title={t("From the Moroccan kitchen")}
              />
              <p>
                {t(
                  "Take a pause between rides and enjoy Moroccan food and drinks.",
                )}
              </p>
              <div
                aria-label={t("Restaurant menu")}
                className="menu-tabs"
                role="tablist"
              >
                {menuCategories.map((category, index) => (
                  <button
                    aria-controls="menu-items"
                    aria-selected={activeMenu === index}
                    id={`menu-tab-${index}`}
                    key={category.title}
                    onClick={() => setActiveMenu(index)}
                    role="tab"
                    type="button"
                  >
                    {t(category.title)}
                  </button>
                ))}
              </div>
              <div
                aria-labelledby={`menu-tab-${activeMenu}`}
                className="menu-items"
                id="menu-items"
                role="tabpanel"
              >
                {activeMenuCategory.items.map((item) => (
                  <p key={item}>
                    <Utensils aria-hidden="true" size={16} />
                    {t(item)}
                  </p>
                ))}
              </div>
              <p className="menu-note">{t("Prices are available on request.")}</p>
            </div>

            <div
              aria-label={t("Restaurant photos")}
              className="restaurant-photo-grid"
              role="group"
            >
              {restaurantImages.map((photo) => (
                <div className="restaurant-image" key={photo.image}>
                  <Image
                    alt={t(photo.alt)}
                    fill
                    sizes="(max-width: 850px) 32vw, 45vw"
                    src={photo.image}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="hospitality-title"
          className="section hospitality-section"
          id="hos"
        >
          <div className="container hospitality-layout">
            <div className="hospitality-copy">
              <SectionHeading
                eyebrow={t("The warmth of Morocco")}
                id="hospitality-title"
                title={t("More Than an Adventure. A Moroccan Experience.")}
                description={t(
                  "Discover the beauty of the desert while enjoying the warmth, flavors, and traditions of Moroccan hospitality.",
                )}
              />
              <div className="hospitality-points">
                <span>
                  <Coffee aria-hidden="true" size={18} />
                  {t("Mint tea")}
                </span>
                <span>
                  <Users aria-hidden="true" size={18} />
                  {t("Traditional outfits")}
                </span>
                <span>
                  <Utensils aria-hidden="true" size={18} />
                  {t("Grilled dishes")}
                </span>
                <span>
                  <Music2 aria-hidden="true" size={18} />
                  {t("Entertainment")}
                </span>
              </div>
            </div>
            <div className="hospitality-photo">
              <Image
                alt="Traditional Moroccan lounge with red patterned cushions"
                fill
                sizes="(max-width: 850px) 100vw, 50vw"
                src="/images/moroccan-lounge.webp"
              />
            </div>
          </div>
        </section>

        <section aria-labelledby="gallery-title" className="section gallery-section" id="gal">
          <div className="container">
            <SectionHeading
              centered
              eyebrow={t("Desert moments")}
              id="gallery-title"
              title={t("Moments Worth Remembering")}
            />
            <div className="gallery-grid">
              {gallery.map((photo, index) => (
                <button
                  aria-label={`${t("Open")} ${t(photo.title)}`}
                  className="gallery-button"
                  key={photo.image}
                  onClick={(event) => {
                    galleryTriggerRef.current = event.currentTarget;
                    setSelectedPhoto(index);
                  }}
                  type="button"
                >
                  <span className="gallery-image">
                    <Image
                      alt={t(photo.alt)}
                      fill
                      sizes="(max-width: 600px) 48vw, (max-width: 850px) 32vw, 25vw"
                      src={photo.image}
                    />
                  </span>
                  <span className="gallery-caption">{t(photo.title)}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="instagram-title"
          className="section instagram-section"
          id="instagram"
        >
          <div className="container">
            <SectionHeading
              description={t("Follow the ride and see the desert through our lens.")}
              eyebrow={t("On Instagram")}
              id="instagram-title"
              title={t("Follow the ride")}
            />
            <div className="social-grid">
              {[gallery[0], gallery[2], gallery[6], gallery[8]].map((photo) => (
                <a
                  aria-label={`${t("View on Instagram")}: ${t(photo.title)}`}
                  href={siteConfig.instagram}
                  key={photo.image}
                  rel="noreferrer"
                  target="_blank"
                >
                  <span className="social-image">
                    <Image
                      alt={t(photo.alt)}
                      fill
                      sizes="(max-width: 600px) 45vw, 23vw"
                      src={photo.image}
                    />
                  </span>
                </a>
              ))}
            </div>
            <p className="social-note">
              {t("Static preview, not a live feed.")}
              {" · "}
              <a href={siteConfig.instagram} rel="noreferrer" target="_blank">
                {t("Follow Us on Instagram")}
                <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            </p>
          </div>
        </section>

        <section
          aria-labelledby="reasons-title"
          className="section reasons-section"
          id="why"
        >
          <div className="container">
            <SectionHeading
              centered
              eyebrow={t("Made for good memories")}
              id="reasons-title"
              title={t("Why ride with us")}
            />
            <div className="reasons-grid">
              {reasonsToRide.map(([reason, icon]) => (
                <div className="reason" key={reason}>
                  <Icon name={icon} size={30} />
                  <h3>{t(reason)}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="personas-title"
          className="section testimonials-section"
          id="testimonials"
        >
          <div className="container">
            <SectionHeading
              centered
              eyebrow={t("Rider personas")}
              id="personas-title"
              title={t("Find your desert adventure style")}
            />
            <div className="persona-disclaimer">
              <ShieldCheck aria-hidden="true" size={30} />
              <p>
                {t(
                  "These illustrative rider profiles are not customer reviews. Real guest stories will appear here only when shared with permission.",
                )}
              </p>
            </div>
            <div className="persona-grid">
              {riderPersonas.map((persona) => (
                <article className="persona-card" key={persona.title}>
                  <span className="persona-card-icon">
                    <Icon name={persona.icon} size={22} />
                  </span>
                  <h3>{t(persona.title)}</h3>
                  <p>{t(persona.description)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="about-title"
          className="section about-section"
          id="about"
        >
          <div className="container about-layout">
            <div className="about-image">
              <Image
                alt="Sandboards and a visitor in traditional dress on the dunes at sunset"
                fill
                sizes="(max-width: 850px) 100vw, 40vw"
                src="/images/sandboards-sunset.webp"
              />
            </div>
            <div className="about-copy">
              <SectionHeading
                eyebrow={t("A little about us")}
                id="about-title"
                title={t("About Tissint Desert Ride")}
              />
              <p>
                {t(
                  "We love the desert, and we love sharing it. Our rides bring together adventure, Moroccan hospitality and the simple joy of the dunes.",
                )}
              </p>
              <p>
                {t(
                  "Every ride is about one thing: leaving with memories you’ll want to tell people about.",
                )}
              </p>
              <a className="button" href="#book">
                {t("Plan your ride")}
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </div>
          </div>
        </section>

        <section aria-labelledby="faq-title" className="section" id="faq">
          <div className="container">
            <SectionHeading
              centered
              eyebrow={t("Before you ride")}
              id="faq-title"
              title={t("Questions, answered")}
            />
            <div className="faq-list">
              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{t(faq.question)}</summary>
                  <p>{t(faq.answer)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <a
                aria-label={t("Tissint Desert Ride logo")}
                className="footer-brand"
                href="#top"
              >
                <Image
                  alt="Tissint Desert Ride"
                  fill
                  sizes="170px"
                  src="/images/logo.webp"
                  style={{ objectFit: "contain", objectPosition: "left center" }}
                />
              </a>
              <p className="footer-brand-copy">
                {t("Quad · Sandboarding · Restaurant")}
              </p>
            </div>

            <div className="footer-contact">
              <p>
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>
                  {siteConfig.phone}
                </a>
              </p>
              <p>
                <a
                  className="footer-location"
                  href={siteConfig.mapUrl}
                  rel="noreferrer"
                  target="_blank"
                >
                  <MapPin aria-hidden="true" size={17} />
                  {t(siteConfig.location)}
                </a>
              </p>
              <div className="footer-socials">
                <a href={whatsappHref} rel="noreferrer" target="_blank">
                  <MessageCircle aria-hidden="true" size={17} />
                  WhatsApp
                </a>
                <a href={siteConfig.instagram} rel="noreferrer" target="_blank">
                  <Camera aria-hidden="true" size={17} />
                  Instagram
                </a>
              </div>
            </div>

            <nav aria-label={t("Footer navigation")} className="footer-links">
              {navLinks.slice(0, 3).map(([label, href]) => (
                <a href={href} key={href}>
                  {t(label)}
                </a>
              ))}
              <a href="#book">{t("Book now")}</a>
            </nav>
          </div>
          <p className="footer-bottom">
            © {siteConfig.copyrightYear} {siteConfig.name}.{" "}
            {t("All rights reserved.")}
          </p>
        </div>
      </footer>

      <a
        aria-label={t("Chat on WhatsApp")}
        className="whatsapp-float"
        href={whatsappHref}
        rel="noreferrer"
        target="_blank"
      >
        <MessageCircle aria-hidden="true" size={26} />
      </a>

      <div className="mobile-booking-bar">
        <span>{t("Ready for the desert?")}</span>
        <div className="mobile-booking-actions">
          <a
            aria-label={t("Chat on WhatsApp")}
            className="mobile-whatsapp"
            href={whatsappHref}
            rel="noreferrer"
            target="_blank"
          >
            <MessageCircle aria-hidden="true" size={22} />
          </a>
          <a className="button" href="#book">
            {t("Book now")}
            <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </div>
      </div>

      {activePhoto ? (
        <div
          aria-label={t("Gallery viewer")}
          aria-modal="true"
          className="lightbox"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedPhoto(null);
          }}
          role="dialog"
        >
          <button
            aria-label={t("Close")}
            className="lightbox-control lightbox-close"
            onClick={() => setSelectedPhoto(null)}
            ref={closeButtonRef}
            type="button"
          >
            <X aria-hidden="true" size={23} />
          </button>
          <button
            aria-label={t("Previous")}
            className="lightbox-control lightbox-previous"
            onClick={() =>
              setSelectedPhoto(
                (photoIndex + gallery.length - 1) % gallery.length,
              )
            }
            type="button"
          >
            <ArrowLeft aria-hidden="true" size={21} />
          </button>
          <div className="lightbox-image">
            <Image
              alt={t(activePhoto.alt)}
              fill
              priority
              sizes="92vw"
              src={activePhoto.image}
            />
          </div>
          <p className="lightbox-title">{t(activePhoto.title)}</p>
          <button
            aria-label={t("Next")}
            className="lightbox-control lightbox-next"
            onClick={() =>
              setSelectedPhoto((photoIndex + 1) % gallery.length)
            }
            type="button"
          >
            <ArrowRight aria-hidden="true" size={21} />
          </button>
        </div>
      ) : null}
    </>
  );
}
