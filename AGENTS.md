# AGENTS.md — FitTrack AI

Read `docs/FitTrack_AI_Development_Handover.md` (or the current project handover) and the relevant feature skill before implementing product work.

## Repository-wide rules

1. Inspect the existing Expo project, `package.json`, routes, TypeScript settings and Git status before changing anything.
2. Never recreate the project or replace working configuration without evidence and approval.
3. Check Expo SDK compatibility before adding or upgrading dependencies. Use `npx expo install` for Expo-managed native packages.
4. Make small, reviewable changes and keep the app runnable after each milestone.
5. Keep UI, domain rules, services and repositories separate.
6. Keep user-facing text localised; support English and Telugu. Do not hardcode visible copy in components.
7. Keep secrets out of the mobile app and source control. AI calls must go through an authenticated, rate-limited backend.
8. Treat AI output as untrusted. Validate structured output against versioned schemas.
9. AI-generated workout plans are drafts. Require explicit user approval before activation or persistence as an active plan.
10. Deterministic workout rules and validation must not be bypassed by AI.
11. Never invent missing user measurements, workout values, exercise IDs or equipment.
12. Do not diagnose medical conditions or present workouts as treatment or rehabilitation.
13. Body weight, height, BMI or body-type labels must never be the sole basis for exercise prescription.
14. Collect only necessary personal data. Optional measurements must be editable, private and deletable.
15. Test domain rules and validators. Test iOS and Android for platform-facing changes.
16. Report files changed, commands run, test outcomes, known limitations and any unverified assumptions.
17. Never claim a feature is implemented, tested, synced or secure unless verified.

## Confirmed workout-planning decisions

- Support both home and gym environments, plus mixed schedules.
- Use a hybrid generation approach: deterministic training rules and curated exercise data + AI personalisation.
- Keep initial plan generation separate from ongoing plan adaptation.
- User reviews and approves generated plans.
- Height, weight and body-composition measurements are optional context, not sole determinants of exercise selection.

## Specialist work roles

Use these focused roles when materially useful. They are review/implementation responsibilities, not necessarily autonomous runtime agents in the shipped app.

- Product & UX: journeys, screens, field definitions, accessibility, acceptance criteria.
- Mobile Architecture: Expo Router, TypeScript boundaries, theme, localisation and platform compatibility.
- Workout Science & Rules: exercise metadata, equipment eligibility, movement patterns, programming guardrails and progression; flag qualified-review needs.
- AI Integration: prompts, structured outputs, Telugu/English evaluation, backend contracts, privacy and cost controls.
- Data & Sync: domain models, SQLite, repositories, migrations, offline queue, ownership and conflict handling.
- QA & Safety: test strategy, schema/rule validation, negative cases, privacy, accessibility and platform regression.

## Collaboration

The lead/orchestrator integrates specialist recommendations and owns final decisions. Do not let multiple agents independently edit the same files or make conflicting product decisions. For small tasks, use only the relevant role(s). The application should use explicit services and deterministic modules; do not build a multi-agent runtime unless a product requirement justifies it.
