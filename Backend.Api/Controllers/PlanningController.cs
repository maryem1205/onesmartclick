using Microsoft.AspNetCore.Mvc;
using backend.api.Services;

namespace backend.api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PlanningController : ControllerBase
    {
        private readonly IContentService _contentService;

        public PlanningController(IContentService contentService)
        {
            _contentService = contentService;
        }

        public class SchedulePostRequest
        {
            public required string Topic { get; set; }
            public required string Content { get; set; }
            public required string Platform { get; set; }
            public required DateTime ScheduledDate { get; set; }
            public int UserId { get; set; } = 1;
        }

        // GET: /api/planning
        [HttpGet]
        public async Task<ActionResult> GetScheduledPosts([FromQuery] int userId = 1)
        {
            var posts = await _contentService.GetScheduledPostsAsync(userId);
            var result = posts.Select(p => {
                var text = p.TextContent ?? "";
                var topic = "Sans Sujet";
                var content = text;
                
                if (text.StartsWith("[TOPIC:")) {
                    var endIdx = text.IndexOf("]\n");
                    if (endIdx > 0) {
                        topic = text.Substring(7, endIdx - 7);
                        content = text.Substring(endIdx + 2);
                    }
                }

                return new {
                    id = p.Id.ToString(),
                    date = p.ScheduledDate,
                    platform = p.SocialAccount?.Platform ?? "youtube",
                    topic = topic,
                    content = content,
                    status = p.Status.ToLower()
                };
            }).ToList();

            return Ok(result);
        }

        // POST: /api/planning
        [HttpPost]
        public async Task<ActionResult> CreateScheduledPost([FromBody] SchedulePostRequest req)
        {
            var post = await _contentService.SchedulePostAsync(req.UserId, req.Topic, req.Content, req.Platform, req.ScheduledDate);
            return Ok(new { id = post.Id });
        }

        // DELETE: /api/planning/{id}
        [HttpDelete("{id}")]
        public async Task<ActionResult> DeletePost(int id)
        {
            var success = await _contentService.DeletePostAsync(id);
            if (success) return Ok();
            return NotFound();
        }

        // POST: /api/planning/{id}/publish
        [HttpPost("{id}/publish")]
        public async Task<ActionResult> PublishPost(int id)
        {
            var success = await _contentService.MarkAsPublishedAsync(id);
            if (success) return Ok();
            return NotFound();
        }

        // GET: /api/planning/notifications
        [HttpGet("notifications")]
        public async Task<ActionResult> GetNotifications([FromQuery] int userId = 1)
        {
            var duePosts = await _contentService.GetDueNotificationsAsync(userId);
            var result = duePosts.Select(p => {
                var text = p.TextContent ?? "";
                var topic = "Publication";
                if (text.StartsWith("[TOPIC:")) {
                    var endIdx = text.IndexOf("]\n");
                    if (endIdx > 0) topic = text.Substring(7, endIdx - 7);
                }
                
                return new {
                    id = p.Id,
                    message = $"Il est l'heure de publier sur {p.SocialAccount?.Platform ?? "les réseaux sociaux"} !",
                    topic = topic,
                    date = p.ScheduledDate
                };
            });
            return Ok(result);
        }
    }
}
