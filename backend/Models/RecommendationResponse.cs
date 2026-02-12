using System.Collections.Generic;

namespace AgentArchitect.Api.Models;

public record DecisionSignal(string Name, double Weight);

public class RecommendationResponse
{
    public string BuildOrBuy { get; set; } = "Unknown";
    public string RecommendedLane { get; set; } = string.Empty;
    public bool MCPRecommended { get; set; }
    public List<string> Rationale { get; set; } = new();
    public List<DecisionSignal> DecisionTrace { get; set; } = new();
    public List<string> Architecture { get; set; } = new();
    public string StarterPrompt { get; set; } = string.Empty;
}
