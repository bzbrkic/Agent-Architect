using AgentArchitect.Api.Models;

namespace AgentArchitect.Api.Services;

public interface IRecommendationService
{
    Task<RecommendationResponse> AnalyzeAsync(RecommendationRequest request, CancellationToken ct = default);
}
