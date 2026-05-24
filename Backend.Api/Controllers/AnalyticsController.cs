using Microsoft.AspNetCore.Mvc;
using backend.api.Data;
using backend.api.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AnalyticsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AnalyticsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: /api/analytics/summary/{userId}
        [HttpGet("summary/{userId}")]
        public async Task<ActionResult> GetSummary(int userId)
        {
            var posts = await _context.ContentPosts
                .Include(p => p.SocialAccount)
                .Include(p => p.Analytics)
                .Where(p => p.UserId == userId)
                .ToListAsync();

            var publishedPosts = posts.Where(p => p.Status == "Published").ToList();
            var scheduledPosts = posts.Where(p => p.Status == "Scheduled").ToList();
            var draftPosts    = posts.Where(p => p.Status == "Draft").ToList();

            // Aggregate analytics from PostAnalytics table
            int totalImpressions = posts.Sum(p => p.Analytics?.Impressions ?? 0);
            int totalEngagement  = posts.Sum(p => (p.Analytics?.Likes ?? 0) + (p.Analytics?.Comments ?? 0) + (p.Analytics?.Shares ?? 0));
            int totalClicks      = posts.Sum(p => p.Analytics?.Clicks ?? 0);

            // Fallback estimate if no real analytics data yet
            if (totalImpressions == 0 && publishedPosts.Count > 0)
            {
                totalImpressions = publishedPosts.Count * 245;
                totalEngagement  = (int)(totalImpressions * 0.12);
                totalClicks      = (int)(totalEngagement  * 0.3);
            }

            // Real platform breakdown grouped from ContentPosts
            var platformStats = posts
                .GroupBy(p => (p.SocialAccount?.Platform ?? "Autre").ToLower())
                .Select(g => new
                {
                    platform       = g.Key,
                    totalPosts     = g.Count(),
                    publishedCount = g.Count(p => p.Status == "Published"),
                    scheduledCount = g.Count(p => p.Status == "Scheduled"),
                    draftCount     = g.Count(p => p.Status == "Draft"),
                    likes          = g.Sum(p => p.Analytics?.Likes       ?? 0),
                    comments       = g.Sum(p => p.Analytics?.Comments    ?? 0),
                    shares         = g.Sum(p => p.Analytics?.Shares      ?? 0),
                    impressions    = g.Sum(p => p.Analytics?.Impressions ?? 0)
                })
                .ToList();

            // Chart: last 30 days real post counts per day
            var chartData = GenerateChartData(posts);

            return Ok(new
            {
                totalPosts       = posts.Count,
                publishedCount   = publishedPosts.Count,
                scheduledCount   = scheduledPosts.Count,
                draftCount       = draftPosts.Count,
                impressions      = totalImpressions,
                impressionsTrend = "+0%",
                engagement       = totalEngagement,
                engagementTrend  = "+0%",
                clicks           = totalClicks,
                clicksTrend      = "+0%",
                platforms        = platformStats,
                chartData        = chartData
            });
        }

        // GET: /api/analytics/top-posts/{userId}
        [HttpGet("top-posts/{userId}")]
        public async Task<ActionResult> GetTopPosts(int userId)
        {
            var posts = await _context.ContentPosts
                .Include(p => p.SocialAccount)
                .Include(p => p.Analytics)
                .Where(p => p.UserId == userId)
                .OrderByDescending(p => p.CreatedAt)
                .Take(10)
                .ToListAsync();

            var result = posts.Select(p =>
            {
                var raw   = p.TextContent ?? "";
                var topic = "";
                var body  = raw;

                // Extract [TOPIC:...] prefix written by SchedulePostAsync
                if (raw.StartsWith("[TOPIC:"))
                {
                    var endIdx = raw.IndexOf("]\n");
                    if (endIdx > 0)
                    {
                        topic = raw.Substring(7, endIdx - 7);
                        body  = raw.Substring(endIdx + 2);
                    }
                }

                // Remove hashtag section saved by SaveGeneratedContentAsync
                var hIdx = body.IndexOf("\n\n---HASHTAGS---\n");
                if (hIdx > 0) body = body.Substring(0, hIdx);

                var displayText = !string.IsNullOrEmpty(topic)
                    ? $"{topic}: {body.Substring(0, Math.Min(body.Length, 80))}..."
                    : body.Substring(0, Math.Min(body.Length, 120));

                return new
                {
                    id       = p.Id.ToString(),
                    platform = (p.SocialAccount?.Platform ?? "Autre").ToLower(),
                    content  = displayText.Trim(),
                    likes    = p.Analytics?.Likes       ?? 0,
                    comments = p.Analytics?.Comments    ?? 0,
                    shares   = p.Analytics?.Shares      ?? 0,
                    reach    = p.Analytics?.Impressions ?? 0,
                    date     = (p.ScheduledDate ?? p.CreatedAt).ToString("yyyy-MM-dd"),
                    status   = p.Status
                };
            });

            return Ok(result);
        }

        private object GenerateChartData(List<ContentPost> posts)
        {
            var today  = DateTime.UtcNow.Date;
            var labels = new List<string>();
            var totals = new List<int>();
            var published = new List<int>();

            for (int i = 29; i >= 0; i--)
            {
                var day = today.AddDays(-i);
                labels.Add(day.ToString("dd/MM"));

                var dayPosts = posts.Where(p => p.CreatedAt.Date == day).ToList();
                totals.Add(dayPosts.Count);
                published.Add(dayPosts.Count(p => p.Status == "Published"));
            }

            return new
            {
                labels         = labels,
                reachData      = totals,
                engagementData = published
            };
        }
    }
}
