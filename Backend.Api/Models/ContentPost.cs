namespace backend.api.Models
{
    public class ContentPost
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public User? User { get; set; }

        public int SocialAccountId { get; set; }
        public SocialAccount? SocialAccount { get; set; }

        public string? TextContent { get; set; }
        public string? MediaUrls { get; set; } // Could be JSON array of URLs
        
        public DateTime? ScheduledDate { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public required string Status { get; set; } // Draft, Scheduled, Published, Failed

        public PostAnalytics? Analytics { get; set; }
    }
}
