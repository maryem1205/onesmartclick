using Microsoft.AspNetCore.Mvc;
using backend.api.Services;

namespace backend.api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class GamificationController : ControllerBase
    {
        private readonly IGamificationService _gamificationService;

        public GamificationController(IGamificationService gamificationService)
        {
            _gamificationService = gamificationService;
        }

        [HttpGet("stats/{userId}")]
        public async Task<ActionResult> GetStats(int userId)
        {
            var stats = await _gamificationService.GetUserStatsAsync(userId);
            if (stats == null) return NotFound("Utilisateur non trouvé");
            return Ok(stats);
        }

        [HttpPost("award-xp-debug/{userId}")]
        public async Task<ActionResult> AwardXPDebug(int userId)
        {
            var user = await _gamificationService.AwardXPAsync(userId, 100);
            if (user == null) return NotFound("Utilisateur non trouvé");
            return Ok(user);
        }
    }
}
