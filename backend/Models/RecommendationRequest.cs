namespace AgentArchitect.Api.Models;

public class RecommendationRequest
{
    public string ScenarioText { get; set; } = string.Empty;
    public bool UsesM365Data { get; set; }
    public bool RequiresExternalTools { get; set; }
    public bool RequiresGovernance { get; set; }
    public bool RequiresCustomUI { get; set; }
    public bool RequiresOrchestration { get; set; }
}
