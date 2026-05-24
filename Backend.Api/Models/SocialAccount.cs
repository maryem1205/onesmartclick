namespace backend.api.Models
{
    public class SocialAccount
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public User? User { get; set; }

        public required string Platform { get; set; } // Facebook, Twitter, Instagram, YouTube
        public required string ProviderAccountId { get; set; } // The ID of the account on the social platform
        public required string AccountName { get; set; }
        
        public string? AccessToken { get; set; }
        public string? RefreshToken { get; set; }
        public DateTime? TokenExpiry { get; set; }
        
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public ICollection<ContentPost>? ContentPosts { get; set; }
    }
}
