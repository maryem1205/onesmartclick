using Microsoft.AspNetCore.Mvc;

using backend.api.Services;

namespace backend.api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AIController : ControllerBase
    {
        private readonly IAIService _aiService;
        private readonly IContentService _contentService;
        private readonly IGamificationService _gamificationService;

        public AIController(IAIService aiService, IContentService contentService, IGamificationService gamificationService)
        {
            _aiService = aiService;
            _contentService = contentService;
            _gamificationService = gamificationService;
        }
        // Request DTOs
        public class GeneratePostRequest
        {
            public required string Subject { get; set; }  // e.g., "sport", "informatique"
            public string Tone { get; set; } = "Professionnel"; // Amical, Enthousiaste, Humoristique
            public bool IncludeImage { get; set; } = true;
            public bool IncludeVideo { get; set; } = false;
            public int UserId { get; set; } = 1; // Temporaire, à remplacer par authentification
            public int SocialAccountId { get; set; } = 1; // Temporaire
        }

        // Response DTOs
        public class GeneratedPostResponse
        {
            public string? TextContent { get; set; }
            public string? ImageUrl { get; set; }
            public string? VideoUrl { get; set; }
            public List<string> SuggestedHashtags { get; set; } = new List<string>();
        }

        [HttpPost("generate-post")]
        public async Task<ActionResult<GeneratedPostResponse>> GeneratePostAsync([FromBody] GeneratePostRequest request)
        {
            var response = new GeneratedPostResponse();

            try
            {
                // 1. Génération du Texte et des Hashtags via Gemini AI
                var textResult = await _aiService.GenerateTextAsync(request.Subject, request.Tone);
                response.TextContent = textResult.TextContent;
                response.SuggestedHashtags = textResult.Hashtags;

                // 2. Génération de l'Image via Gemini AI (si demandée)
                string? imageUrl = null;
                if (request.IncludeImage)
                {
                    imageUrl = await _aiService.GenerateImageAsync(request.Subject);
                    response.ImageUrl = imageUrl;
                }

                // 3. Vidéo 
                string? videoUrl = null;
                if (request.IncludeVideo)
                {
                    videoUrl = await _aiService.GenerateVideoAsync(request.Subject);
                    response.VideoUrl = videoUrl;
                }

                // Gamification: Utilisation de l'IA
                await _gamificationService.AwardXPAsync(request.UserId, 10);

                return Ok(response);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { error = "Erreur lors de la génération du contenu", details = ex.Message });
            }
        }

        public class SavePostRequest
        {
            public required string Subject { get; set; }
            public string Tone { get; set; } = "Professionnel";
            public required string TextContent { get; set; }
            public List<string> Hashtags { get; set; } = new List<string>();
            public string? ImageUrl { get; set; }
            public string? VideoUrl { get; set; }
            public int UserId { get; set; } = 1;
            public int SocialAccountId { get; set; } = 1;
        }

        [HttpPost("save-post")]
        public async Task<ActionResult> SavePostAsync([FromBody] SavePostRequest request)
        {
            try
            {
                var post = await _contentService.SaveGeneratedContentAsync(
                    request.UserId,
                    request.SocialAccountId,
                    request.Subject,
                    request.Tone,
                    request.TextContent,
                    request.Hashtags,
                    request.ImageUrl,
                    request.VideoUrl
                );

                // Gamification: Sauvegarde de contenu
                await _gamificationService.AwardXPAsync(request.UserId, 20);

                return Ok(new { message = "Publication enregistrée avec succès" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { error = "Erreur lors de la sauvegarde", details = ex.Message });
            }
        }

        [HttpGet("daily-ideas")]
        public ActionResult<List<string>> GetDailyIdeas()
        {
            var ideas = new List<string>
            {
                "Partagez les coulisses de votre espace de travail.",
                "Citez une leçon apprise de l'un de vos échecs.",
                "Posez une question ouverte sur une tendance de votre secteur.",
                "Mettez en avant l'un de vos clients ou utilisateurs.",
                "Résumez un livre ou un article pertinent pour votre audience."
            };
            return Ok(ideas);
        }
    }
}
