using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using backend.api.Data;
using backend.api.Models;
using backend.api.Services;

namespace backend.api.Controllers
{
    [Route("api/social")]
    [ApiController]
    public class SocialController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IConfiguration _configuration;
        private readonly ISocialPostService _postService;
        private readonly IContentService _contentService;
        private readonly IGamificationService _gamificationService;

        public SocialController(AppDbContext context, IConfiguration configuration, ISocialPostService postService, IContentService contentService, IGamificationService gamificationService)
        {
            _context = context;
            _configuration = configuration;
            _postService = postService;
            _contentService = contentService;
            _gamificationService = gamificationService;
        }

        [HttpPost("publish")]
        public async Task<ActionResult> Publish([FromBody] PublishRequest request)
        {
            var account = await _context.SocialAccounts
                .FirstOrDefaultAsync(a => a.UserId == request.UserId && a.Platform.ToLower() == request.Platform.ToLower());

            if (account == null || string.IsNullOrEmpty(account.AccessToken))
            {
                return BadRequest("Compte social non connecté ou jeton manquant.");
            }

            bool success = false;

            switch (request.Platform.ToLower())
            {
                case "facebook":
                    success = await _postService.PublishToFacebookAsync(account.AccessToken, request.Content, request.ImageUrl);
                    break;
                case "twitter":
                    success = await _postService.PublishToTwitterAsync(account.AccessToken, request.Content);
                    break;
                case "instagram":
                    success = await _postService.PublishToInstagramAsync(account.AccessToken, request.Content, request.ImageUrl ?? "");
                    break;
                case "youtube":
                    success = await _postService.PublishToYouTubeAsync(account.AccessToken, "Vidéo OneSmartClick", request.Content, request.VideoUrl ?? "");
                    break;
            }

            if (success) 
            {
                // Enregistrer dans l'historique du calendrier !
                await _contentService.SchedulePostAsync(request.UserId, request.Topic ?? "Publication directe", request.Content, request.Platform, DateTime.UtcNow, request.ImageUrl, request.VideoUrl);
                // Le SchedulePostAsync crée avec le statut "Scheduled", mettons-le à "Published"
                var posts = await _contentService.GetScheduledPostsAsync(request.UserId);
                var latestPost = posts.OrderByDescending(p => p.CreatedAt).FirstOrDefault();
                if (latestPost != null) {
                    await _contentService.MarkAsPublishedAsync(latestPost.Id);
                }

                // Gamification: Récompense pour publication !
                await _gamificationService.AwardXPAsync(request.UserId, 50);

                return Ok(new { message = "Publication réussie (Simulation PFE) !" });
            }
            return StatusCode(500, "Erreur lors de la publication sur " + request.Platform);
        }

        [HttpGet("accounts/{userId}")]
        public async Task<ActionResult<object>> GetConnectedAccounts(int userId)
        {
            var accounts = await _context.SocialAccounts
                .Where(a => a.UserId == userId)
                .ToListAsync();

            return Ok(new
            {
                facebook = accounts.Any(a => a.Platform.ToLower() == "facebook"),
                instagram = accounts.Any(a => a.Platform.ToLower() == "instagram"),
                twitter = accounts.Any(a => a.Platform.ToLower() == "twitter"),
                youtube = accounts.Any(a => a.Platform.ToLower() == "youtube")
            });
        }

        [HttpGet("connect/{platform}")]
        public IActionResult Connect(string platform, [FromQuery] int userId)
        {
            // Simulation de redirection vers l'OAuth de la plateforme
            // En production, on génère une URL OAuth spécifique (ex: Facebook Login)
            
            string redirectUrl = "";

            switch (platform.ToLower())
            {
                case "facebook":
                    redirectUrl = "https://www.facebook.com/v12.0/dialog/oauth?client_id=" + _configuration["SocialPlatforms:Facebook:ClientId"] + "&redirect_uri=http://localhost:4202/social-callback&state=facebook_" + userId + "&auth_type=reauthenticate&scope=public_profile";
                    break;
                case "twitter":
                    string redirectUri = Uri.EscapeDataString("http://localhost:4202/social-callback");
                    string scopes = Uri.EscapeDataString("tweet.read tweet.write users.read offline.access");
                    string clientId = _configuration["SocialPlatforms:Twitter:ClientId"]?.Trim() ?? "";
                    // Utilisation d'un vrai challenge S256 valide (Requis par les nouvelles politiques Twitter)
                    string codeChallenge = "WWHTYIjNclXxS69q1gerQ-eTlW5ab1YCpKTorurQ3zw"; 
                    redirectUrl = $"https://twitter.com/i/oauth2/authorize?response_type=code&client_id={clientId}&redirect_uri={redirectUri}&scope={scopes}&state=twitter_{userId}&code_challenge={codeChallenge}&code_challenge_method=s256";
                    break;
                case "instagram":
                    // L'API Graph Instagram (pour publier) passe OBLIGATOIREMENT par la connexion Facebook.
                    // On utilise donc le même endpoint que Facebook, mais avec un state différent.
                    redirectUrl = "https://www.facebook.com/v12.0/dialog/oauth?client_id=" + _configuration["SocialPlatforms:Instagram:ClientId"] + "&redirect_uri=http://localhost:4202/social-callback&state=instagram_" + userId + "&auth_type=reauthenticate&scope=public_profile";
                    break;
                case "youtube":
                    redirectUrl = "https://accounts.google.com/o/oauth2/v2/auth?client_id=" + _configuration["SocialPlatforms:YouTube:ClientId"] + "&redirect_uri=http://localhost:4202/social-callback&scope=https://www.googleapis.com/auth/youtube.upload&response_type=code&state=youtube_" + userId + "&prompt=select_account";
                    break;
                default:
                    return BadRequest("Plateforme non supportée");
            }

            return Redirect(redirectUrl);
        }

        [HttpPost("callback")]
        public async Task<ActionResult> Callback([FromBody] SocialCallbackRequest request)
        {
            string finalAccessToken = "simulated_access_token_" + Guid.NewGuid();

            if (request.Platform.ToLower() == "twitter")
            {
                using var client = new HttpClient();
                var clientId = _configuration["SocialPlatforms:Twitter:ClientId"]?.Trim();
                var clientSecret = _configuration["SocialPlatforms:Twitter:ClientSecret"]?.Trim();
                
                // Twitter requiert souvent l'authentification Basic pour l'échange de token si un ClientSecret existe
                if (!string.IsNullOrEmpty(clientSecret))
                {
                    var credentials = Convert.ToBase64String(System.Text.Encoding.ASCII.GetBytes($"{clientId}:{clientSecret}"));
                    client.DefaultRequestHeaders.Authorization = new System.Net.Http.Headers.AuthenticationHeaderValue("Basic", credentials);
                }

                var dict = new Dictionary<string, string>
                {
                    { "client_id", clientId! },
                    { "grant_type", "authorization_code" },
                    { "code", request.Code },
                    { "redirect_uri", "http://localhost:4202/social-callback" },
                    { "code_verifier", "1234567890123456789012345678901234567890123" }
                };

                var res = await client.PostAsync("https://api.twitter.com/2/oauth2/token", new FormUrlEncodedContent(dict));
                if (res.IsSuccessStatusCode)
                {
                    var json = await res.Content.ReadAsStringAsync();
                    var doc = System.Text.Json.JsonDocument.Parse(json);
                    finalAccessToken = doc.RootElement.GetProperty("access_token").GetString()!;
                }
                else
                {
                    var err = await res.Content.ReadAsStringAsync();
                    return BadRequest("Erreur d'authentification réelle Twitter : " + err);
                }
            }

            var socialAccount = await _context.SocialAccounts
                .FirstOrDefaultAsync(a => a.UserId == request.UserId && a.Platform.ToLower() == request.Platform.ToLower());

            if (socialAccount == null)
            {
                socialAccount = new SocialAccount
                {
                    UserId = request.UserId,
                    Platform = request.Platform,
                    ProviderAccountId = "real_or_simulated_" + Guid.NewGuid().ToString().Substring(0, 8),
                    AccountName = request.Platform + " User",
                    AccessToken = finalAccessToken,
                    CreatedAt = DateTime.UtcNow
                };
                _context.SocialAccounts.Add(socialAccount);
            }
            else
            {
                socialAccount.AccessToken = finalAccessToken;
            }

            await _context.SaveChangesAsync();

            // Gamification: Récompense pour connexion de compte !
            await _gamificationService.AwardXPAsync(request.UserId, 100);

            return Ok(new { message = "Compte social lié avec succès" });
        }
    }

    public class PublishRequest
    {
        public int UserId { get; set; }
        public required string Platform { get; set; }
        public required string Content { get; set; }
        public string? ImageUrl { get; set; }
        public string? VideoUrl { get; set; }
        public string? Topic { get; set; }
    }

    public class SocialCallbackRequest
    {
        public required string Code { get; set; }
        public required string Platform { get; set; }
        public int UserId { get; set; }
    }
}
