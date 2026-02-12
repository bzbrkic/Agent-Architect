using System.Threading.Tasks;
using AgentArchitect.Api.Models;
using AgentArchitect.Api.Services;
using Xunit;

namespace AgentArchitect.Api.Tests;

public class RecommendationServiceTests
{
    [Fact]
    public async Task ExternalTools_Should_Favor_Build()
    {
        var svc = new RecommendationService();
        var req = new RecommendationRequest
        {
            ScenarioText = "Calls external CRM API to create leads",
            RequiresExternalTools = true,
            UsesM365Data = false,
        };

        var res = await svc.AnalyzeAsync(req);
        Assert.Equal("Build", res.BuildOrBuy);
    }

    [Fact]
    public async Task Simple_Productivity_Should_Favor_Buy()
    {
        var svc = new RecommendationService();
        var req = new RecommendationRequest
        {
            ScenarioText = "Simple productivity assistant: summarize emails and set reminders",
            UsesM365Data = true,
            RequiresExternalTools = false,
        };

        var res = await svc.AnalyzeAsync(req);
        Assert.Equal("Buy", res.BuildOrBuy);
    }
}
