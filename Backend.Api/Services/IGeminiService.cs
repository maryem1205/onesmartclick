namespace backend.api.Services
{
    public interface IGeminiService
    {
        Task<(string TextContent, List<string> Hashtags)> GenerateTextAsync(string subject, string tone);
        Task<string?> GenerateImageAsync(string subject);
    }
}
