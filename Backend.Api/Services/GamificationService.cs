using backend.api.Data;
using backend.api.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.api.Services
{
    public interface IGamificationService
    {
        Task<User?> AwardXPAsync(int userId, int amount);
        Task<object?> GetUserStatsAsync(int userId);
    }

    public class GamificationService : IGamificationService
    {
        private readonly AppDbContext _context;

        public GamificationService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<User?> AwardXPAsync(int userId, int amount)
        {
            var user = await _context.Users.FirstOrDefaultAsync(u => u.Id == userId);
            if (user == null) return null;

            user.ExperiencePoints += amount;

            // Logique de montée de niveau simple (ex: chaque niveau demande 500 XP de plus)
            int nextLevelThreshold = user.Level * 500;
            if (user.ExperiencePoints >= nextLevelThreshold)
            {
                user.Level++;
                // On peut aussi déclencher une notification ici plus tard
            }

            await _context.SaveChangesAsync();
            return user;
        }

        public async Task<object?> GetUserStatsAsync(int userId)
        {
            var user = await _context.Users.FirstOrDefaultAsync(u => u.Id == userId);
            if (user == null) return null;

            int postsCount = await _context.ContentPosts.CountAsync(cp => cp.UserId == userId);

            int nextLevelThreshold = user.Level * 500;
            int previousLevelThreshold = (user.Level - 1) * 500;
            
            return new
            {
                xp = user.ExperiencePoints,
                level = user.Level,
                xpNextLevel = nextLevelThreshold,
                progress = (double)(user.ExperiencePoints - previousLevelThreshold) / (nextLevelThreshold - previousLevelThreshold) * 100,
                badge = GetBadgeForLevel(user.Level),
                postsCount = postsCount
            };
        }

        private string GetBadgeForLevel(int level)
        {
            if (level >= 10) return "Expert Influenceur";
            if (level >= 5) return "Créateur Pro";
            if (level >= 2) return "Novice Actif";
            return "Débutant";
        }
    }
}
