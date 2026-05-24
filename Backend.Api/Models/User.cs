namespace backend.api.Models
{
    public class User
    {
        public int Id { get; set; }
        public required string Email { get; set; }
        public required string PasswordHash { get; set; }
        public required string FirstName { get; set; }
        public required string LastName { get; set; }
        public string? Phone { get; set; }
        public string? Location { get; set; }
        public string? AvatarUrl { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public string? ResetPasswordToken { get; set; }
        public DateTime? ResetPasswordExpiry { get; set; }


        
        // Onboarding data
        public string? Industry { get; set; }
        public string? TargetAge { get; set; }
        public string? Objectives { get; set; } // Comma-separated
        public bool OnboardingCompleted { get; set; } = false;
        
        // Settings / Preferences
        public string? PreferencesJson { get; set; }
        
        public string? PasswordStrength { get; set; }

        // Gamification
        public int ExperiencePoints { get; set; } = 0;
        public int Level { get; set; } = 1;

        public string Role { get; set; } = "User"; // "Admin" or "User"
        
        public ICollection<UserSubscription>? Subscriptions { get; set; }
        public ICollection<SocialAccount>? SocialAccounts { get; set; }
        public ICollection<ContentPost>? ContentPosts { get; set; }
    }
}
