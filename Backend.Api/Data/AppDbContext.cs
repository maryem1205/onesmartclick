using Microsoft.EntityFrameworkCore;
using backend.api.Models;

namespace backend.api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<User> Users { get; set; }
        public DbSet<Administrator> Administrators { get; set; }
        public DbSet<SubscriptionPlan> SubscriptionPlans { get; set; }
        public DbSet<UserSubscription> UserSubscriptions { get; set; }
        public DbSet<SocialAccount> SocialAccounts { get; set; }
        public DbSet<ContentPost> ContentPosts { get; set; }
        public DbSet<PostAnalytics> PostAnalytics { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configure one-to-one relationship between ContentPost and PostAnalytics
            modelBuilder.Entity<ContentPost>()
                .HasOne(p => p.Analytics)
                .WithOne(a => a.ContentPost)
                .HasForeignKey<PostAnalytics>(a => a.ContentPostId)
                .OnDelete(DeleteBehavior.Cascade);

            // Cascade delete settings
            modelBuilder.Entity<User>()
                .HasMany(u => u.SocialAccounts)
                .WithOne(s => s.User)
                .HasForeignKey(s => s.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<User>()
                .HasMany(u => u.ContentPosts)
                .WithOne(p => p.User)
                .HasForeignKey(p => p.UserId)
                .OnDelete(DeleteBehavior.Cascade);
                
            modelBuilder.Entity<User>()
                .HasMany(u => u.Subscriptions)
                .WithOne(s => s.User)
                .HasForeignKey(s => s.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<SocialAccount>()
                .HasMany(s => s.ContentPosts)
                .WithOne(p => p.SocialAccount)
                .HasForeignKey(p => p.SocialAccountId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}
