# AI Sync Experiment: Scenario Catalog

Use these structured data sets to test or demonstrate different facets of the Agentic AI requirements sync workflow.

---

## Scenario 1: Security & Auth (Current Demo)
**Objective**: Demonstrate handling of specific numerical constraints and missing security features.

*   **Jira Ticket (Start)**: 
    *   *Title*: PROJ-1: User Login Implementation
    *   *AC*: Password must be 8 chars. No mentions of recovery.
*   **Email Source**: Sarah (PM) - "Security review requires 12 chars now. Also add a Forgot Password link."
*   **AI Insight**: Correctly flags the 8->12 character delta and identifies the missing recovery link as a new AC item.

---

## Scenario 2: Infrastructure & Performance
**Objective**: Demonstrate technical parameter updates and "Conflict Resolution."

*   **Jira Ticket (Start)**:
    *   *Title*: INFRA-55: Database Migration
    *   *AC*: Maximum latency: 200ms. Supported concurrent users: 5,000.
*   **Email Source**: Ops Lead - "New traffic projections just came in. We need the DB to handle 50,000 users, not 5,000. Latency must stay under 150ms."
*   **AI Insight**: Flags the 10x increase in user capacity and the more stringent latency requirement (decreased by 50ms).

---

## Scenario 3: UI/UX & Branding Refinement
**Objective**: Demonstrate descriptive change management and asset syncing.

*   **Jira Ticket (Start)**:
    *   *Title*: DESIGN-12: Checkout Page Refresh
    *   *AC*: Use 'Standard Blue' (#0000FF) for Buy Button. Label text: "Purchase Now".
*   **Email Source**: Design Dept - "Brand update: All primary buttons must now use 'Electric Indigo' (#4F46E5). Also, Marketing wants the label changed to 'Get Started' for better conversion."
*   **AI Insight**: Maps hex code changes and text labels. Audit log should capture "Aesthetic refinement requested by Marketing."

---

## Scenario 4: Regulatory/Legal (GDPR/PII)
**Objective**: Demonstrate critical compliance updates.

*   **Jira Ticket (Start)**:
    *   *Title*: DATA-109: User Profile Storage
    *   *AC*: Store email, name, and address. Backup daily.
*   **Email Source**: Legal/Compliance - "Under new GDPR guidelines for this region, we MUST add a requirement for the 'Right to be Forgotten.' Users need a way to purge their profile data permanently."
*   **AI Insight**: High-priority alert. Flags the addition of a major functional requirement (Data Deletion) not present in the original scope.

---

## Scenario 5: API Third-Party Integration
**Objective**: Demonstrate external dependency updates.

*   **Jira Ticket (Start)**:
    *   *Title*: API-201: Stripe Integration
    *   *AC*: Use API v2022-11-15. Support Credit Cards and Apple Pay.
*   **Email Source**: Backend Engineer - "Stripe just announced v2023-10-16. We need to upgrade the integration requirement. Also, the business team decided to add Google Pay support."
*   **AI Insight**: Flags versioning delta and identifies the expansion of payment method support.

---

## Multi-Scenario Tip for Demos:
When demoing, you can quickly swap the code in `app/page.tsx` using these templates to show how the "AI" handles different types of language (technical vs. design vs. legal).
