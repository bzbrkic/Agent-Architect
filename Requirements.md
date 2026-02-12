# AgentArchitect – Requirements

## Objective
Build a web application that helps consultants decide which AI agent approach
to use for a customer problem.

The app must recommend:
1. Buy vs Build (use existing/SaaS agent vs custom build)
2. If Build: which lane
   - Copilot Studio
   - Azure AI Foundry
   - M365 Agents Toolkit
3. Whether MCP (Model Context Protocol) is recommended and why
4. A minimal reference architecture
5. A decision trace explaining how the recommendation was made
6. A starter prompt template for the selected approach

This repository is intended to be built using GitHub Copilot Agent Mode.

---

## Functional Requirements

### Input
- Free‑text customer scenario description
- Optional flags:
  - Uses M365 data (Outlook, Teams, SharePoint)
  - Requires external tools/APIs
  - Requires governance (DLP, RBAC, compliance)
  - Requires custom UI or dashboards
  - Requires multi‑step orchestration

### Output
- Recommendation summary:
  - Build vs Buy
  - Recommended lane
  - MCP: Yes/No
- Rationale (bulleted)
- Decision trace (signals + weights)
- Architecture outline (bulleted components)
- Generated starter prompt (copyable)

---

## Non‑Functional Requirements
- React frontend
- .NET 8 backend
- Clear separation of concerns
- No hard‑coded secrets
- Local development supported
- Demo‑ready in a hackathon setting

---

## Scoring Heuristics (Initial)
- External tools or APIs → favor Build
- Heavy M365 data → favor Copilot Studio or M365 Agents Toolkit
- Custom UI or advanced ops → favor Azure AI Foundry
- Cross‑system tools → recommend MCP
- Simple productivity → favor existing/SaaS agent

These rules may evolve but must be traceable.

---

## Deliverables
- Working web app
- README with run instructions and demo script
- Sample scenarios
- Clean, readable code