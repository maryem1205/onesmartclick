namespace backend.api.Services
{
    public interface IAIService
    {
        Task<(string TextContent, List<string> Hashtags)> GenerateTextAsync(string subject, string tone);
        Task<string?> GenerateImageAsync(string subject);
        Task<string?> GenerateVideoAsync(string subject);
    }
}
