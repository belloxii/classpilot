"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { PageRenderer } from "@/components/website/page-renderer";
import type { PageDocument } from "@/lib/validation/website";

type EventItem = { id: string; title: string; slug: string; status: string; description: string | null; startsAt: string | null };
type PageItem = { id: string; eventId: string; title: string; description: string | null; schema: PageDocument; status: string; currentVersion: number; versions: { id: string; version: number; createdAt: string }[] };
const starter = (title: string): PageDocument => ({ version: 1, theme: { primaryColor: "#146b50", accentColor: "#c9f36a", fontFamily: "DM Sans" }, sections: [
  { id: "hero", type: "hero", eyebrow: "LIVE MASTERCLASS", heading: title, body: "A practical learning experience designed to help you move from ideas to confident action.", buttonLabel: "View event details" },
  { id: "features", type: "features", heading: "What you will learn", items: [{ title: "Understand the foundations", body: "Build a clear understanding of the essential concepts." }, { title: "Apply your knowledge", body: "Work through guided, practical examples." }, { title: "Create with confidence", body: "Leave with a repeatable process and next steps." }] },
  { id: "schedule", type: "schedule", heading: "Your learning journey", items: [{ time: "Session 1", title: "Foundations", description: "Understand the tools and core concepts." }, { time: "Session 2", title: "Practical workshop", description: "Apply what you have learned in a guided exercise." }] },
  { id: "cta", type: "cta", heading: "Ready to get started?", body: "Event registration details will be published here when registration is enabled.", buttonLabel: "Explore event details" }
] });
export function WebsiteBuilder({ organizationSlug, organizationName }: { organizationSlug: string; organizationName: string }) {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [pages, setPages] = useState<PageItem[]>([]);
  const [eventId, setEventId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [json, setJson] = useState("{}");
  const [preview, setPreview] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const endpoint = "/api/organizations/" + encodeURIComponent(organizationSlug) + "/websites";
  const selectedEvent = events.find((event) => event.id === eventId);
  const document = useMemo(() => { try { return JSON.parse(json) as PageDocument; } catch { return null; } }, [json]);
  const refresh = useCallback(async () => {
    const response = await fetch(endpoint, { cache: "no-store" });
    const data = await response.json();
    if (response.ok) { setEvents(data.events); setPages(data.pages); }
  }, [endpoint]);
  useEffect(() => { void refresh(); }, [refresh]);
  function selectEvent(id: string) {
    setEventId(id); setError(""); setMessage("");
    const page = pages.find((item) => item.eventId === id);
    const event = events.find((item) => item.id === id);
    setTitle(page?.title ?? event?.title ?? "");
    setDescription(page?.description ?? event?.description ?? "");
    setJson(JSON.stringify(page?.schema ?? starter(event?.title ?? "Your masterclass"), null, 2));
  }
  async function save(publish: boolean) {
    setBusy(true); setError(""); setMessage("");
    try {
      const response = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ eventId, title, description, schema: JSON.parse(json), publish }) });
      const data = await response.json();
      if (!response.ok) { setError(data.error ?? "Could not save the website."); return; }
      setMessage(publish ? "Website published successfully." : "Draft saved. Your previous versions are preserved.");
      await refresh();
    } catch { setError("Check your page JSON and connection, then try again."); }
    finally { setBusy(false); }
  }
  return <main className="design-shell"><header className="dashboard-header"><Link href="/dashboard" className="auth-brand">ClassPilot <span>AI</span></Link><div className="dashboard-user"><Link href="/dashboard">Dashboard</Link><span>{organizationName}</span></div></header><div className="design-content"><div className="design-heading"><div><p className="auth-kicker">WEBSITE BUILDER</p><h1>Publish an event page.</h1><p>Build a branded event landing page, preview it and publish a versioned public URL.</p></div><Link className="design-secondary" href="/dashboard/media">Open media library →</Link></div>
    {!events.length ? <div className="design-empty"><h2>No events yet</h2><p>Create an event first. Your event pages will be connected to an event in your workspace.</p><Link href="/dashboard">Back to dashboard</Link></div> : <div className="website-workspace"><aside className="website-events"><b>YOUR EVENTS</b>{events.map((event) => <button key={event.id} className={event.id === eventId ? "selected" : ""} onClick={() => selectEvent(event.id)}><strong>{event.title}</strong><small>{pages.find((page) => page.eventId === event.id)?.status ?? "No page"} · {event.status}</small></button>)}</aside><section className="website-editor"><div className="website-editor-head"><div><span>PAGE CONTENT</span><h2>{title || "Choose an event"}</h2></div>{eventId && <button className="design-secondary" onClick={() => setPreview(!preview)}>{preview ? "Edit schema" : "Preview page"}</button>}</div>{eventId && <><label>Page title<input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={180}/></label><label>Search description<textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} maxLength={1000}/></label>{preview && selectedEvent && document ? <div className="website-preview"><PageRenderer document={document} eventTitle={selectedEvent.title} eventDescription={selectedEvent.description} startsAt={selectedEvent.startsAt ? new Date(selectedEvent.startsAt) : null}/></div> : <label>Page document (validated JSON)<textarea className="schema-editor" rows={22} spellCheck={false} value={json} onChange={(e) => setJson(e.target.value)}/></label>}<div className="website-actions"><button disabled={busy} onClick={() => void save(false)}>{busy ? "Saving…" : "Save draft"}</button><button disabled={busy} onClick={() => void save(true)}>{busy ? "Publishing…" : "Publish page"}</button></div>{error && <p className="design-error" role="alert">{error}</p>}{message && <p className="design-success" role="status">{message}</p>}<p className="design-hint">Publishing creates a public page at /e/{organizationSlug}/{selectedEvent?.slug}. Registration and payment are separate Phase 4 workflows.</p>{pages.find((page) => page.eventId === eventId)?.versions?.length ? <div className="version-list"><b>VERSION HISTORY</b>{pages.find((page) => page.eventId === eventId)?.versions.map((version) => <span key={version.id}>v{version.version} · {new Date(version.createdAt).toLocaleString()}</span>)}</div> : null}</>}</section></div>}
  </div></main>;
}
