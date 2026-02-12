using AgentArchitect.Api.Models;
using AgentArchitect.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace AgentArchitect.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class RecommendationController : ControllerBase
{
    private readonly IRecommendationService _svc;

    public RecommendationController(IRecommendationService svc)
    {
        _svc = svc;
    }

    [HttpPost]
    public async Task<IActionResult> Post([FromBody] RecommendationRequest req, CancellationToken ct)
    {
        var result = await _svc.AnalyzeAsync(req, ct);
        return Ok(result);
    }
}
