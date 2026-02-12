using AgentArchitect.Api.Models;

namespace AgentArchitect.Api.Services;

public class RecommendationService : IRecommendationService
{
    public Task<RecommendationResponse> AnalyzeAsync(RecommendationRequest request, CancellationToken ct = default)
    {
        // Simple, traceable heuristics based on REQUIREMENTS.md initial scoring.
        var signals = new List<DecisionSignal>();
        double buildScore = 0.0;
        double buyScore = 0.0;

        // External tools strongly favors Build
        if (request.RequiresExternalTools)
        {
            signals.Add(new DecisionSignal("RequiresExternalTools", 3.0));
            buildScore += 3.0;
        }

        // Heavy M365 data favors Copilot Studio / M365 Agents Toolkit
        if (request.UsesM365Data)
        {
            signals.Add(new DecisionSignal("UsesM365Data", 1.5));
            buildScore += 1.5;
        }

        // Custom UI or dashboards favors Azure AI Foundry
        if (request.RequiresCustomUI)
        {
            signals.Add(new DecisionSignal("RequiresCustomUI", 1.8));
            buildScore += 1.8;
        }

        // Multi-step orchestration makes Build more likely and suggests MCP
        if (request.RequiresOrchestration)
        {
            signals.Add(new DecisionSignal("RequiresOrchestration", 1.2));
            buildScore += 1.2;
        }

        // Governance concerns slightly favor Build (for control) but also raise architecture complexity
        if (request.RequiresGovernance)
        {
            signals.Add(new DecisionSignal("RequiresGovernance", 1.0));
            buildScore += 1.0;
        }

        // Very short/scoped scenarios favor Buy
        var text = request.ScenarioText ?? string.Empty;
        if (!string.IsNullOrWhiteSpace(text))
        {
            var lowered = text.ToLowerInvariant();
            if (lowered.Contains("simple") || lowered.Contains("productivity") || lowered.Contains("single user") || lowered.Contains("email summary"))
            {
                signals.Add(new DecisionSignal("SimpleProductivitySignal", 1.5));
                buyScore += 1.5;
            }
        }

        // Basic tie-breaker baseline
        buyScore += 0.5; // small bias to existing/SaaS for common productivity wins

        var response = new RecommendationResponse();

        // Decide Build vs Buy
        response.BuildOrBuy = buildScore > buyScore ? "Build" : "Buy";

        // Choose lane when Build
        if (response.BuildOrBuy == "Build")
        {
            if (request.RequiresCustomUI || request.RequiresOrchestration)
            {
                response.RecommendedLane = "Azure AI Foundry";
            }
            else if (request.UsesM365Data)
            {
                response.RecommendedLane = "Copilot Studio / M365 Agents Toolkit";
            }
            else
            {
                response.RecommendedLane = "Azure AI Foundry";
            }
        }
        else
        {
            response.RecommendedLane = "Existing/SaaS agent";
        }

        // MCP recommendation
        response.MCPRecommended = request.RequiresOrchestration || (request.RequiresExternalTools && request.RequiresCustomUI);

        // Rationale bullets
        var rationale = new List<string>();
        if (request.RequiresExternalTools) rationale.Add("Requires external tools/APIs → favors building a custom solution.");
        if (request.UsesM365Data) rationale.Add("Heavy M365 data → Copilot Studio or M365 Agents Toolkit are appropriate.");
        if (request.RequiresCustomUI) rationale.Add("Custom UI/dashboards required → Azure AI Foundry preferred for flexibility.");
        if (request.RequiresOrchestration) rationale.Add("Multi-step orchestration required → Build and consider MCP for cross-system context.");
        if (request.RequiresGovernance) rationale.Add("Governance requirements increase complexity and favor Build for control.");
        if (response.BuildOrBuy == "Buy") rationale.Add("Scenario appears scoped/simple — using an existing/SaaS agent is likely faster.");
        response.Rationale = rationale;

        response.DecisionTrace = signals;

        // Architecture outline (minimal)
        var arch = new List<string>();
        if (response.BuildOrBuy == "Build")
        {
            arch.Add("Frontend application (SPA)");
            arch.Add("API backend (Kestrel/.NET)");
            arch.Add("Authentication + Authorization (Azure AD)");
            arch.Add("Data connectors (M365 connectors, external APIs)");
            if (request.RequiresOrchestration) arch.Add("Orchestration engine / workflow manager");
            arch.Add("Observability & governance layer (DLP, RBAC)");
        }
        else
        {
            arch.Add("SaaS agent or Copilot integration");
            arch.Add("Lightweight connector for customer data (if needed)");
        }
        response.Architecture = arch;

        // Starter prompt template
        response.StarterPrompt = BuildStarterPrompt(request);

        return Task.FromResult(response);
    }

    private string BuildStarterPrompt(RecommendationRequest req)
    {
        var sb = new System.Text.StringBuilder();
        sb.AppendLine("You are an expert AI architect.\n");
        sb.AppendLine("Customer scenario:");
        sb.AppendLine(req.ScenarioText ?? "(none)");
        sb.AppendLine();
        sb.AppendLine("Constraints:");
        if (req.UsesM365Data) sb.AppendLine("- Uses M365 data (Outlook, Teams, SharePoint)");
        if (req.RequiresExternalTools) sb.AppendLine("- Requires external tools/APIs");
        if (req.RequiresGovernance) sb.AppendLine("- Requires governance (DLP, RBAC)");
        if (req.RequiresCustomUI) sb.AppendLine("- Requires custom UI or dashboards");
        if (req.RequiresOrchestration) sb.AppendLine("- Requires multi-step orchestration");
        sb.AppendLine();
        sb.AppendLine("Task: Recommend Build vs Buy approach, suggested lane, whether MCP is recommended, an outline architecture, and a brief decision trace explaining the signals used.");
        return sb.ToString();
    }
}
