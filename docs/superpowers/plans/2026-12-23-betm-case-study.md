# BETM Case Study Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans.

**Goal:** A BETM case study page with screenshots.
**Architecture:** Content only, in the existing `projects` collection and layout.
**Spec:** docs/superpowers/specs/2026-12-23-betm-case-study-design.md

## Global Constraints
- No member last name or email address readable in any image.

## Review Focus
- Names or emails anywhere in a members screenshot, not only the role grid.
- Phone width: no sideways scrolling.

### Task 1: Screenshots
- [ ] Capture into `public/media/burnaby-entrepreneurs/`: home, agenda, seat form, notice, members roll call, progress.
- [ ] Blur last names and emails in the page before capturing; open each image and check.

### Task 2: Case study
- [ ] `src/content/projects/burnaby-entrepreneurs.md`: `hasCaseStudy: true`, new `blocks`.
- [ ] Run `npm test && npm run build`; expect pass.

### Task 3: Verify
- [ ] Preview `/portfolio/`, click the card, check images and phone width.
