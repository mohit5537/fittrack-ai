---
name: fittrack-workout-planner
description: "Design, implement, review, or improve FitTrack AI's hybrid personalised workout planner for home, gym, and mixed environments. Use when working on workout-plan onboarding, user profile inputs, equipment selection, deterministic training rules, AI personalisation, plan validation, progression, or workout-plan screens."
---

# FitTrack AI — Hybrid Workout Planner

## Purpose

Build and maintain FitTrack AI's personalised workout-planning capability. Support home and gym environments (plus mixed schedules) using deterministic training rules, a curated exercise catalogue, optional AI personalisation, strict validation, and explicit user approval.

This skill is an implementation and product-planning guide. It is not a medical or rehabilitation protocol and does not itself provide a callable workout-generation API.

## Confirmed product decisions

- Environments: both home and gym; mixed plans are supported.
- Generation: hybrid — deterministic training rules and curated data combined with AI personalisation.
- Plans are editable drafts and require user approval before activation.
- Plan generation and ongoing plan adaptation are separate capabilities.
- App platforms: iOS and Android.
- UI languages: English and Telugu.
- Keep the existing Expo + React Native + TypeScript project; inspect before changing it.

## Required workflow

1. Inspect the current codebase, existing domain models, routes, package versions and tests.
2. Clarify the feature task and identify which inputs are actually needed.
3. Separate required inputs from optional profile context.
4. Use the curated exercise catalogue and deterministic rules to produce eligible candidate exercises and a schedule.
5. Use AI only for supported personalisation, natural-language interpretation, explanation or selection among approved candidates.
6. Validate the complete plan against a versioned schema and all deterministic constraints.
7. Present an editable preview and require explicit user approval.
8. Persist confirmed plans through repository interfaces; save locally first when offline-first storage is available.
9. Add tests and report exactly what was changed and verified.

Do not skip the codebase audit or user approval step.

## Planner inputs

Collect only information necessary for the task. Explain why information is requested.

### Profile context
- Experience: beginner, returning, intermediate or experienced.
- Height and weight: optional context; store units and measurement dates.
- Optional body measurements or body-composition readings: user-entered or imported values must retain source and date.
- Age: request only when required for a justified safety or eligibility purpose.
- Do not infer body-fat percentage from height and weight.
- Do not use BMI or somatotype/body-type labels as the sole basis for exercise selection, intensity or progression.

### Goals
- Primary goal: general fitness, fat loss, muscle building, strength, endurance or mobility.
- Optional secondary goals and priorities.

### Environment and equipment
- Home, gym or mixed.
- Home equipment: bodyweight, dumbbells, resistance bands, bench, pull-up bar and user-defined equipment.
- Gym equipment: machines, cables, barbells, dumbbells, racks, cardio equipment and user-defined equipment.
- Outdoor walking/cardio can be scheduled where appropriate.
- Never prescribe unavailable equipment without a compatible alternative.

### Schedule and preferences
- Days per week and preferred days.
- Session duration and preferred rest days.
- Exercise preferences and exercises to avoid.
- Relevant pain, injury, movement limitation or clinician-imposed restriction, with privacy and skip controls.

## Deterministic training rules

- Match programme structure to availability, experience, goals, session duration and recovery.
- Do not use a single day-count heuristic as a universal rule.
- Cover relevant movement patterns across the week: push, pull, squat, hinge and core, adapted to the user's goal and capacity.
- Select only catalogue exercises compatible with environment, equipment and known restrictions.
- Provide sets, reps or duration, rest, warm-up, cool-down and concise technique cues.
- Include substitutions where suitable.
- Define progression criteria based on completed performance, technique, perceived effort and recovery.
- Do not automatically increase load or volume simply because a week has passed.
- Avoid abrupt workload increases and provide recovery options.
- Rules must be deterministic, explainable and unit-testable without an AI provider.

## AI boundaries

AI may:
- Interpret natural-language goals and preferences.
- Explain the plan in plain English or Telugu.
- Help select among rule-approved candidate plans.
- Suggest only catalogue-approved alternatives.
- Summarise feedback and propose changes.

AI must not:
- Bypass deterministic eligibility or safety rules.
- Invent exercise IDs, equipment, measurements, sets, reps or user history.
- Diagnose conditions or prescribe rehabilitation.
- Directly persist a generated plan.
- Treat model confidence as proof of correctness.

All model output is untrusted. Validate it server-side against a versioned schema and re-check deterministic constraints in the domain layer.

## Output requirements

A plan draft should include:
- Schema version, title, goal, environment and experience level.
- Weekly schedule and training focus.
- Session duration.
- Warm-up.
- Exercise IDs from the curated catalogue.
- Sets/reps or duration, rest, equipment and coaching cues.
- Suitable alternatives.
- Cool-down.
- Progression criteria and recovery guidance.
- Warnings and concise rationale.
- `requiresUserApproval: true`.

If an input is missing, do not silently invent it. Ask a concise clarification or use a conservative, clearly labelled default where the product rules allow it.

## Validation checklist

- [ ] Environment matches the user's selection.
- [ ] All required equipment is available or a suitable alternative is offered.
- [ ] Weekly schedule matches stated availability.
- [ ] Session duration is plausible.
- [ ] Exercise IDs exist in the approved catalogue.
- [ ] Movement patterns are covered appropriately.
- [ ] Sets, reps/duration and rest are explicit where applicable.
- [ ] Warm-up, cool-down and technique cues are present.
- [ ] Progression is criteria-based, not automatic weekly escalation.
- [ ] Limitations and restrictions are respected.
- [ ] No diagnosis or rehabilitation claims are made.
- [ ] AI did not bypass rules or introduce unknown exercises.
- [ ] User can edit the plan and must approve before activation.
- [ ] English and Telugu presentation is supported.
- [ ] Offline persistence and sync state are accurately represented.

## Architecture boundaries

Keep these responsibilities separate:
- `workoutRulesEngine`: deterministic plan constraints and candidate generation.
- `workoutPlanGenerator`: orchestrates rule-based candidates and optional AI personalisation.
- `workoutPlanValidator`: schema and domain validation.
- `workoutProgression`: evaluates confirmed workout history and proposes adjustments.
- `workoutPlanRepository`: persistence abstraction.
- UI screens: collect inputs and display editable drafts; no training rules embedded in components.

Plan generation and plan adaptation must remain separate services. Adaptation uses confirmed workout logs, user feedback and recovery information. Proposed changes require user control.

## Safety and privacy

- Do not diagnose or treat medical conditions.
- Do not recommend pushing through pain.
- For persistent pain, injuries or medical restrictions, advise appropriate qualified professional guidance and avoid unsupported prescriptions.
- Collect the minimum data necessary.
- Make body measurements optional, private, editable and deletable.
- Record measurement source, unit and date.
- Never infer body composition from height and weight alone.
- Do not expose API secrets in the mobile client.
- Do not claim a plan is medically approved or guaranteed to produce a result.

## Reference provenance

The supplied `home-workout-builder` skill informed home-workout structure, equipment matching, movement-pattern coverage, warm-ups/cool-downs, substitutions and progression quality checks. Verify its licence and redistribution terms before copying its text, code or media into a commercial product. This skill restates FitTrack AI's own product requirements and does not imply the external skill is a runtime dependency.
