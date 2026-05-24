namespace backend.api.Models
{
    public class PostAnalytics
    {
        public int Id { get; set; }
        public int ContentPostId { get; set; }
        public ContentPost? ContentPost { get; set; }

        public int Likes { get; set; }
        public int Shares { get; set; }
        public int Comments { get; set; }
        public int Impressions { get; set; }
        public int Clicks { get; set; }
        
        public DateTime LastUpdated { get; set; } = DateTime.UtcNow;
    }
}
