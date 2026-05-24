using backend.api.Data;
using backend.api.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.api.Services
{
    public interface IContentService
    {
        Task<ContentPost> SaveGeneratedContentAsync(int userId, int socialAccountId, string subject, string tone, string textContent, List<string> hashtags, string? imageUrl = null, string? videoUrl = null);
        Task<List<ContentPost>> GetUserContentsAsync(int userId);
        Task<ContentPost?> GetContentByIdAsync(int id);
        Task<ContentPost> SchedulePostAsync(int userId, string topic, string content, string platform, DateTime scheduledDate, string? imageUrl = null, string? videoUrl = null);
        Task<List<ContentPost>> GetScheduledPostsAsync(int userId);
        Task<List<ContentPost>> GetDueNotificationsAsync(int userId);
        Task<bool> DeletePostAsync(int id);
        Task<bool> MarkAsPublishedAsync(int id);
    }

    public class ContentService : IContentService
    {
        private readonly AppDbContext _context;
        private readonly ILogger<ContentService> _logger;

        public ContentService(AppDbContext context, ILogger<ContentService> logger)
        {
            _context = context;
            _logger = logger;
        }

        public async Task<ContentPost> SaveGeneratedContentAsync(int userId, int socialAccountId, string subject, string tone, string textContent, List<string> hashtags, string? imageUrl = null, string? videoUrl = null)
        {
            try
            {
                // Vérifier ou créer un utilisateur par défaut
                var user = await _context.Users.FirstOrDefaultAsync();
                if (user == null)
                {
                    user = new User { Email = "demo@oneclicksmart.com", PasswordHash = "demo", FirstName = "Démo", LastName = "User" };
                    _context.Users.Add(user);
                    await _context.SaveChangesAsync();
                }
                
                // Vérifier ou créer un compte social par défaut
                var social = await _context.SocialAccounts.FirstOrDefaultAsync(s => s.UserId == user.Id);
                if (social == null)
                {
                    social = new SocialAccount { UserId = user.Id, Platform = "System", ProviderAccountId = "0000", AccountName = "Compte Démo" };
                    _context.SocialAccounts.Add(social);
                    await _context.SaveChangesAsync();
                }

                // Toujours utiliser les vrais identifiants de la base
                userId = user.Id;
                socialAccountId = social.Id;

                var mediaUrls = new List<string>();
                if (!string.IsNullOrEmpty(imageUrl)) mediaUrls.Add(imageUrl);
                if (!string.IsNullOrEmpty(videoUrl)) mediaUrls.Add(videoUrl);

                var contentPost = new ContentPost
                {
                    UserId = userId,
                    SocialAccountId = socialAccountId,
                    TextContent = $"{textContent}\n\n---HASHTAGS---\n{string.Join(" ", hashtags)}",
                    MediaUrls = mediaUrls.Count > 0 ? System.Text.Json.JsonSerializer.Serialize(mediaUrls) : null,
                    Status = "Draft",
                    ScheduledDate = DateTime.UtcNow, // On le met à la date d'aujourd'hui pour qu'il apparaisse dans le calendrier
                    CreatedAt = DateTime.UtcNow
                };

                _context.ContentPosts.Add(contentPost);
                await _context.SaveChangesAsync();

                _logger.LogInformation($"Content saved successfully for user {userId}, subject: {subject}");
                return contentPost;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error saving generated content");
                // Nous retournons un objet vide temporairement pour ne pas bloquer l'interface
                // si la base de données n'est pas encore bien peuplée (ex: Foreign Key manquante)
                return new ContentPost { Status = "Failed" };
            }
        }

        public async Task<List<ContentPost>> GetUserContentsAsync(int userId)
        {
            return await _context.ContentPosts
                .Where(cp => cp.UserId == userId)
                .Include(cp => cp.User)
                .Include(cp => cp.SocialAccount)
                .OrderByDescending(cp => cp.CreatedAt)
                .ToListAsync();
        }

        public async Task<ContentPost?> GetContentByIdAsync(int id)
        {
            return await _context.ContentPosts
                .Include(cp => cp.User)
                .Include(cp => cp.SocialAccount)
                .FirstOrDefaultAsync(cp => cp.Id == id);
        }

        public async Task<ContentPost> SchedulePostAsync(int userId, string topic, string content, string platform, DateTime scheduledDate, string? imageUrl = null, string? videoUrl = null)
        {
            var user = await _context.Users.FirstOrDefaultAsync(u => u.Id == userId) ?? await _context.Users.FirstOrDefaultAsync();
            var social = await _context.SocialAccounts.FirstOrDefaultAsync(s => s.UserId == user!.Id && s.Platform == platform);
            if (social == null) {
                social = new SocialAccount { UserId = user!.Id, Platform = platform, ProviderAccountId = "0", AccountName = $"Draft {platform}" };
                _context.SocialAccounts.Add(social);
                await _context.SaveChangesAsync();
            }

            var mediaUrls = new List<string>();
            if (!string.IsNullOrEmpty(imageUrl)) mediaUrls.Add(imageUrl);
            if (!string.IsNullOrEmpty(videoUrl)) mediaUrls.Add(videoUrl);

            var post = new ContentPost
            {
                UserId = user!.Id,
                SocialAccountId = social.Id,
                TextContent = $"[TOPIC:{topic}]\n{content}",
                MediaUrls = mediaUrls.Count > 0 ? System.Text.Json.JsonSerializer.Serialize(mediaUrls) : null,
                Status = "Scheduled",
                ScheduledDate = scheduledDate,
                CreatedAt = DateTime.UtcNow
            };

            _context.ContentPosts.Add(post);
            await _context.SaveChangesAsync();
            return post;
        }

        public async Task<List<ContentPost>> GetScheduledPostsAsync(int userId)
        {
            return await _context.ContentPosts
                .Include(cp => cp.SocialAccount)
                .Where(cp => cp.UserId == userId && (cp.Status == "Scheduled" || cp.Status == "Published" || cp.Status == "Draft"))
                .ToListAsync();
        }

        public async Task<List<ContentPost>> GetDueNotificationsAsync(int userId)
        {
            return await _context.ContentPosts
                .Include(cp => cp.SocialAccount)
                .Where(cp => cp.UserId == userId && cp.Status == "Scheduled" && cp.ScheduledDate != null && cp.ScheduledDate <= DateTime.UtcNow)
                .ToListAsync();
        }

        public async Task<bool> DeletePostAsync(int id)
        {
            var post = await _context.ContentPosts.FindAsync(id);
            if (post != null)
            {
                _context.ContentPosts.Remove(post);
                await _context.SaveChangesAsync();
                return true;
            }
            return false;
        }

        public async Task<bool> MarkAsPublishedAsync(int id)
        {
            var post = await _context.ContentPosts.FindAsync(id);
            if (post != null)
            {
                post.Status = "Published";
                await _context.SaveChangesAsync();
                return true;
            }
            return false;
        }
    }
}
