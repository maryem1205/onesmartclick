namespace backend.api.Models
{
    public class SubscriptionPlan
    {
        public int Id { get; set; }
        public required string Name { get; set; } // Free, Pro, Enterprise
        public decimal Price { get; set; }
        public int MaxSocialAccounts { get; set; }
        public int MaxPostsPerMonth { get; set; }

        public ICollection<UserSubscription>? UserSubscriptions { get; set; }
    }
}
