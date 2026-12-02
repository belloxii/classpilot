import type { PageDocument } from "@/lib/validation/website";

export function PageRenderer({ document, eventTitle, eventDescription, startsAt, registrationUrl }: { document: PageDocument; eventTitle: string; eventDescription?: string | null; startsAt?: Date | null; registrationUrl?: string }) {
  const theme = { "--page-primary": document.theme.primaryColor, "--page-accent": document.theme.accentColor, fontFamily: document.theme.fontFamily } as React.CSSProperties;
  return <div className="public-event-page" style={theme}>
    {document.sections.map((section) => {
      if (section.type === "hero") return <section className="public-hero" key={section.id}>
        {section.imageUrl && <img className="public-hero-image" src={section.imageUrl} alt="" />}
        <div className="public-hero-copy"><span>{section.eyebrow || "MASTERCLASS"}</span><h1>{section.heading || eventTitle}</h1><p>{section.body || eventDescription || "Join this practical learning experience."}</p><a href={registrationUrl ?? "#event-details"}>{section.buttonLabel}</a></div>
      </section>;
      if (section.type === "text") return <section className="public-section" key={section.id}><h2>{section.heading}</h2><p>{section.body}</p></section>;
      if (section.type === "features") return <section className="public-section" key={section.id}><h2>{section.heading}</h2><div className="public-feature-grid">{section.items.map((item, i) => <article key={i}><b>{item.title}</b><p>{item.body}</p></article>)}</div></section>;
      if (section.type === "schedule") return <section className="public-section" key={section.id}><h2>{section.heading}</h2><div className="public-schedule">{section.items.map((item, i) => <article key={i}><span>{item.time}</span><div><b>{item.title}</b><p>{item.description}</p></div></article>)}</div></section>;
      return <section className="public-cta" key={section.id}><h2>{section.heading}</h2><p>{section.body}</p><a href={registrationUrl ?? "#event-details"}>{section.buttonLabel}</a></section>;
    })}
    <section className="public-event-details" id="event-details"><span>EVENT DETAILS</span><h2>{eventTitle}</h2><p>{eventDescription || "More information about this event will be shared soon."}</p>{startsAt && <p><b>Starts:</b> {new Intl.DateTimeFormat("en", { dateStyle: "full", timeStyle: "short" }).format(startsAt)}</p>}{registrationUrl ? <a href={registrationUrl} className="public-register-link">Register for this event →</a> : <small>Registration information will be available soon.</small>}</section>
    <footer className="public-footer">Created with ClassPilot AI</footer>
  </div>;
}
