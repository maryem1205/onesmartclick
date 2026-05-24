namespace backend.api.Services
{
    public interface ISocialPostService
    {
        Task<bool> PublishToFacebookAsync(string accessToken, string content, string? imageUrl);
        Task<bool> PublishToTwitterAsync(string accessToken, string content);
        Task<bool> PublishToInstagramAsync(string accessToken, string content, string imageUrl);
        Task<bool> PublishToYouTubeAsync(string accessToken, string title, string description, string videoUrl);
    }
}
