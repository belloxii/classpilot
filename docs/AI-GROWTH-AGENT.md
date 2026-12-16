# ClassPilot AI — Planning, Marketing & Lead Generation Agent

**Status:** Product specification / planned expansion  
**Product area:** AI Growth Agent  
**Primary users:** Masterclass instructors, trainers, coaches and learning organisations.
**Supported formats:** Masterclasses, workshops, webinars, bootcamps, online courses, coaching programmes and corporate/institutional training.
**Product boundary:** ClassPilot is not initially a general-purpose event-management platform for unrelated event categories.

## 1. Product objective

Strengthen ClassPilot as an AI-powered masterclass and training platform with an integrated planning, marketing and lead-generation operating system for instructors, trainers, coaches, businesses and learning organisations. The strategic premise is that sharing valuable knowledge through trainings, workshops and masterclasses is one of the strongest ways to build awareness, demonstrate expertise, earn trust, attract prospective customers and grow a community. The AI Growth Agent should make this approach easier to execute: help an organizer move from an idea to a valuable learning experience, understand and reach the right audience, generate a complete campaign, publish approved content, capture and nurture leads, convert registrations and learn from campaign results.

The agent coordinates existing ClassPilot capabilities—events, AI content, brand kits, image generation, public event pages, registration, participant records, email, WhatsApp templates, sessions and learning delivery—rather than creating disconnected tools.

**Core promise:** Describe what you want to teach and who you want to reach. ClassPilot helps shape the learning experience, prepare its content and campaign, attract interested learners, capture and manage leads, coordinate registration and follow-up, and understand what is working. The learning experience is the value offered; audience growth and customer relationships are the outcomes the platform helps organizers pursue.

The organizer remains in control of budgets, external outreach, claims, content approval, publishing permissions and sensitive decisions.

## 2. AI Growth Agent workspace

Provide one conversational command centre with access to event context, organization brand settings, approved content, campaign history, lead records, registration data and connected-channel capabilities.

Example requests:
- Plan a 30-day campaign to reach 200 qualified registrations.
- Identify the best audience segments for this masterclass.
- Create a speaker announcement and platform-specific captions.
- Build a countdown campaign for the event date.
- Recommend the next best posting times based on our campaign history.
- Explain why landing-page views are not converting into registrations.
- Find suitable partnership opportunities.
- Prepare follow-ups for people who started but did not complete registration.

The agent should:
1. Clarify missing objectives or constraints only when necessary.
2. Retrieve relevant first-party event and campaign data.
3. Research external information only through permitted sources and connected integrations.
4. Produce a structured plan with assumptions, rationale, tasks, owners and dates.
5. Generate draft assets and content.
6. Request approval for consequential actions.
7. Execute approved actions through real integrations.
8. Monitor outcomes, explain failures and recommend adjustments.
9. Maintain an auditable activity history.

Do not present a recommendation as an executed action. Do not claim external research, publication, delivery or lead discovery unless the relevant source or provider confirms it.

## 3. AI Event Planning Agent

### Inputs
Programme concept, learning outcomes, prospective learners, experience level, delivery mode, programme date and timezone, duration, online/in-person format, budget, capacity, pricing, instructor/facilitator details, registration goals and constraints.

### Outputs
- Event positioning, name, description and value proposition.
- Audience personas, needs, pain points and objections.
- Market and competitor research brief with sources and retrieval dates.
- Learning outcomes, curriculum, agenda and session plan.
- Speaker/facilitator roles and preparation checklist.
- Budget and resource estimates with assumptions.
- Venue/online delivery recommendations.
- Registration target, pricing hypotheses and revenue scenarios.
- Promotion strategy, channels and campaign timeline.
- Operational task plan, deadlines, dependencies and reminders.
- Risks, contingencies and launch-readiness checklist.

Plans must be editable, versioned and linked to the event. Financial estimates are projections, not guarantees. Research claims must cite their sources.

## 4. AI Marketing & Content Studio

Generate a coordinated, editable campaign rather than isolated assets.

### Content and creative types
- Event announcement flyers, posters and banners.
- Social feed, story and WhatsApp status graphics.
- Speaker, instructor and partner announcements.
- Curriculum highlights, benefits and learning-outcome cards.
- Testimonials and social-proof creatives using approved evidence only.
- Registration reminders, urgency and countdown graphics.
- Event-day notices and post-event thank-you graphics.
- Short-form video concepts, scripts, storyboards and captions.
- Email subject lines, newsletters and promotional copy.
- Platform-specific captions, calls to action, hashtags and descriptions.

### Creative controls
- Reuse organization brand kits, logos, colours, typography and approved media.
- Generate multiple design and copy variations.
- Adapt aspect ratios, safe areas and copy lengths to target channels.
- Edit text and layout where the underlying design format supports editing.
- Regenerate selected elements without losing approved content.
- Save assets to the organization media library with event/campaign association.
- Record prompt, model/provider, output, cost and generation status where available.
- Support export to PNG, JPEG and PDF where applicable.

Generated graphics must be reviewed for legibility, factual accuracy, brand consistency, image rights and correct event details before publishing.

## 5. Campaign and countdown automation

Create a campaign from event details and a chosen objective, start date, end date, channels and frequency. The schedule is generated dynamically; the example below is a template, not a fixed rule.

Example campaign milestones:
- 30 days: announcement and registration launch.
- 21 days: audience education and problem awareness.
- 14 days: speaker/facilitator introductions.
- 10 days: learning outcomes and registration push.
- 7 days: countdown and social proof.
- 5 days: objection handling and FAQs.
- 3 days: urgency and registration reminder.
- 2 days: practical preparation information.
- 1 day: final attendee reminder.
- Event day: event-day announcement and joining information.
- After event: thank-you, feedback, resources, certificate and next-offer follow-up.

### Campaign intelligence
- Adjust cadence to programme format, campaign duration, prospective-learner response and available assets.
- Avoid repetitive or excessive messages.
- Account for channel-specific limits, audience timezone and quiet hours.
- Re-plan when dates, capacity, registration targets or event details change.
- Pause or replace content when an event is cancelled or postponed.
- Keep a change log and explain material schedule changes.
- Allow organizers to edit, approve, pause, resume or cancel a campaign.

## 6. Social publishing and scheduling

Build a social publishing command centre with provider adapters for supported official APIs.

### Capabilities
- Connect eligible social accounts using OAuth and least-privilege permissions.
- Select channels per campaign and per post.
- Compose platform-specific copy and creative variants.
- Preview posts before publishing.
- Schedule date/time with explicit timezone.
- Recommend publishing windows using first-party engagement history and available platform insights.
- Detect collisions, duplicate content and excessive frequency.
- Queue approved posts and publish through provider APIs.
- Retry transient failures safely with bounded backoff and idempotency.
- Report provider-confirmed status, errors and next steps.
- Edit, cancel or reschedule posts where the provider permits.
- Maintain publishing history and audit records.

### Scheduling intelligence
Recommendations should consider:
- Organization and audience timezone.
- Historical engagement by weekday and time.
- Channel and content format.
- Campaign objective and remaining time.
- Frequency caps and quiet hours.
- Recent post performance and audience fatigue.
- Platform API constraints and provider publishing windows.

Do not imply that a post is published merely because it was queued. Distinguish draft, awaiting approval, scheduled, processing, published, failed and cancelled states. Never promise unsupported API features. Where direct publishing is unavailable, provide a compliant reminder/export workflow.

## 7. Lead Generation & Acquisition Agent

### Audience discovery and research
- Define audience segments and attendee personas.
- Research relevant public learning communities, professional networks, institutions, associations and training partnership prospects.
- Identify potential corporate training clients, institutional partners and learner-acquisition channels.
- Recommend channels and communities relevant to the event.
- Generate outreach angles and partnership proposals.
- Store source, retrieval date, confidence and evidence for researched prospects.

Use permitted public sources and authorized integrations. Do not scrape behind logins, bypass access controls, harvest private contact details, or automate unsolicited bulk outreach. Respect platform terms, privacy law, consent and opt-out requirements.

### Lead capture
- Event landing-page and website forms.
- Interest forms, waitlists and early-access lists.
- Lead magnets and downloadable resources.
- QR codes and campaign-specific links.
- Referral and invitation tracking.
- Website enquiry capture.
- WhatsApp enquiry capture where supported by official integrations and user consent.
- Source, medium, campaign and content attribution.

### Lead management / lightweight CRM
- Contact and organization records.
- Event and campaign association.
- Consent, communication preferences and opt-out status.
- Source and attribution history.
- Tags, segments, notes, tasks and owner assignment.
- Interaction and communication timeline.
- Pipeline stages: new, engaged, qualified, registration started, registered, paid, attended, converted, disqualified and opted out.
- Duplicate detection and authorized merge.
- Search, filtering, export and retention controls.

### Lead qualification and scoring
Use transparent, configurable scoring based on relevant signals such as event fit, stated interest, form responses, content engagement, registration progress and attendance. Explain score factors and confidence. Do not infer sensitive traits or use protected characteristics. Scores are decision support, not facts about a person.

### Lead nurturing and conversion
- Personalized, event-relevant email sequences.
- WhatsApp messages through approved templates and permitted messaging windows.
- Follow-up reminders and next-best-action suggestions.
- Abandoned registration recovery where lawful and consented.
- Early-bird and deadline communications.
- Referral invitations.
- Post-attendance feedback and next-programme recommendations.
- Human handoff for high-value institutional or corporate prospects.

Respect channel consent, opt-outs, suppression lists, frequency caps and provider policies. Do not send marketing messages solely because a contact exists in the database.

## 8. AI Marketing Strategist

The strategist should turn a measurable growth objective into an executable plan.

Examples:
- Reach a target number of qualified registrations by a specified date.
- Improve landing-page conversion.
- Increase attendance among confirmed participants.
- Find partnership opportunities for a masterclass or training programme.
- Reactivate eligible past participants.
- Improve registration performance of an underperforming masterclass or training campaign.

It should:
1. Diagnose the current funnel using available data.
2. Identify gaps and evidence-backed opportunities.
3. Recommend audience, offer, channels, content and cadence.
4. Generate campaign assets and tasks.
5. Request approval before publishing or contacting people.
6. Execute approved actions and monitor provider results.
7. Recommend changes based on observed performance.

Never guarantee reach, leads, registrations or revenue. Clearly label estimates and assumptions.

## 9. Analytics and growth intelligence

Track, where the relevant source provides the data:
- Reach, impressions, clicks and engagement.
- Landing-page visits and form conversion.
- Leads by source, channel, campaign and creative.
- Lead-to-registration and registration-to-payment conversion.
- Attendance, completion and repeat participation.
- Cost per lead and return on ad spend only when verified spend data is connected.
- Revenue and campaign attribution with explicit attribution rules.
- Publishing success/failure and delivery rates.
- Best-performing content, audience segments and time windows.

Provide campaign funnel visualizations, trend comparisons, downloadable reports and AI-generated explanations. Identify data gaps and avoid presenting unavailable platform metrics as zero.

## 10. Existing ClassPilot modules to reuse

The Growth Agent must integrate with:
- Events, workspaces, memberships and role permissions.
- AI provider abstraction and AI usage accounting.
- Brand kits, media library and image generation.
- Website builder, public event pages and SEO.
- Registration, participant records, pricing and payments.
- Email, WhatsApp templates, consent and delivery logs.
- Sessions, attendance, learning portal and certificates.
- Existing automation and analytics foundations as they are implemented.

Avoid duplicating contacts, event records, media assets, message logs or payment facts. Keep tenant scoping on all reads, writes, jobs and provider callbacks.

## 11. Permissions, approvals and auditability

- Workspace roles control access to leads, campaigns, integrations, exports and analytics.
- Only authorized roles can connect accounts, approve campaigns, publish, export or delete records.
- Require explicit approval before external publishing, marketing outreach, paid advertising spend or material changes to live campaigns.
- Allow organization-configured approval policies and draft-only mode.
- Store actor, action, target, timestamp, provider response and correlation ID.
- Keep credentials encrypted and server-side; use least-privilege OAuth scopes.
- Provide opt-out, suppression, retention, export and deletion workflows.
- Protect against prompt injection in uploaded files, public pages and external research.
- Do not expose private lead data to AI providers unless permitted, necessary and covered by the organization's configuration and privacy commitments.

## 12. Core data domains

Suggested domain entities (adapt to the existing Prisma schema before adding models):
- GrowthPlan, PlanningTask, ResearchBrief, ResearchSource.
- Campaign, CampaignGoal, CampaignAudience, CampaignSchedule.
- CampaignAsset, CampaignPost, PublishingAccount, PublishingJob.
- Lead, LeadSource, LeadActivity, LeadScore, LeadSegment.
- PipelineStage, FollowUpTask, OutreachSequence, ConsentRecord.
- CampaignMetric, ChannelMetric, AttributionTouchpoint.
- AgentRun, AgentAction, ApprovalRequest, IntegrationAccount.

All organization-owned records require tenant scoping. Use idempotency keys and durable job state for external actions.

## 13. Delivery phases

### Growth Phase A — Planning and campaign foundation
- AI Growth Agent workspace and event-aware context.
- Planning brief, audience personas, marketing strategy and task plan.
- Campaign CRUD, goals, timeline and countdown generation.
- Brand-aware copy and graphic generation using existing AI/design services.
- Review, approval, versioning and audit history.

### Growth Phase B — Lead capture and CRM
- Lead forms, QR codes, campaign links and attribution.
- Lead/contact records, segmentation, pipeline and activity history.
- Consent, opt-out, suppression and retention controls.
- Transparent lead scoring and follow-up task suggestions.
- Funnel analytics for first-party registration data.

### Growth Phase C — Publishing and scheduling
- OAuth account connections and provider adapters.
- Platform-specific post variants and previews.
- Intelligent scheduling recommendations.
- Durable publishing queue, retries and provider status callbacks.
- Publishing history and channel analytics where available.

### Growth Phase D — Nurturing and acquisition
- Consent-aware email and WhatsApp sequences.
- Abandoned-registration recovery.
- Partnership prospect research and outreach preparation.
- Human approval and handoff workflows.
- Lead-to-registration and lead-to-payment reporting.

### Growth Phase E — Optimization and autonomous operations
- Cross-campaign learning and recommendations.
- Performance-based schedule and content suggestions.
- Automated campaign adjustments within explicit organization policies.
- Advanced attribution and reporting.
- Multi-event and organization-level growth intelligence.

## 14. Technical and operational requirements

- Preserve the existing modular monolith; do not introduce microservices prematurely.
- Use durable background jobs for generation, scheduling, publishing, delivery and analytics ingestion.
- Add bounded retries, dead-letter handling, idempotency and observability.
- Keep external providers behind adapters; validate their current API capabilities before implementation.
- Store provider tokens securely and support revocation/reconnection.
- Apply tenant isolation to jobs, caches, files, metrics and webhooks.
- Add rate limits, quotas, cost tracking and per-organization usage controls.
- Test authorization, consent, duplicate jobs, retries, provider failures, timezone boundaries and tenant isolation.
- Provide real provider acceptance tests; mock tests alone do not establish live integration readiness.
- Make every AI action traceable and every external action auditable.

## 15. Success measures

Establish baselines from pilot usage, then measure:
- Time from event idea to approved launch plan.
- Time to generate and approve a campaign.
- Percentage of generated assets accepted or edited.
- Publishing success rate and on-time publication rate.
- Qualified leads by source.
- Lead-to-registration and registration-to-payment conversion.
- Attendance and completion rates.
- Cost per lead and campaign ROI only with verified cost/revenue inputs.
- Organizer time saved and repeat campaign usage.

## 16. Product principle

ClassPilot should act like a capable planning, marketing and lead-generation team—but remain transparent, permission-aware and accountable. It researches with evidence, plans with context, creates on-brand assets, schedules intelligently, captures and nurtures leads responsibly, and learns from verified outcomes.

**ClassPilot AI — Plan. Create. Teach. Market. Grow.**
