using System.Text;
using System.Text.Json;

namespace backend.api.Services
{
    public class OpenAIService : IAIService
    {
        private readonly HttpClient _httpClient;
        private readonly IConfiguration _configuration;
        private readonly ILogger<OpenAIService> _logger;
        private readonly string? _apiKey;

        public OpenAIService(HttpClient httpClient, IConfiguration configuration, ILogger<OpenAIService> logger)
        {
            _httpClient = httpClient;
            _configuration = configuration;
            _logger = logger;
            _apiKey = _configuration["OpenAI:ApiKey"];

            if (!string.IsNullOrEmpty(_apiKey) && _apiKey != "VOTRE_CLE_API_OPENAI")
            {
                _httpClient.DefaultRequestHeaders.Add("Authorization", $"Bearer {_apiKey}");
            }
        }

        private bool HasValidKey()
        {
            return !string.IsNullOrEmpty(_apiKey) && _apiKey != "VOTRE_CLE_API_OPENAI";
        }

        public async Task<(string TextContent, List<string> Hashtags)> GenerateTextAsync(string subject, string tone)
        {
            if (!HasValidKey())
            {
                _logger.LogWarning("OpenAI API Key is missing or invalid. Returning simulated text.");
                return SimulateText(subject, tone);
            }

            try
            {
                var prompt = $"Tu es un expert en communication de réseaux sociaux (community manager). Rédige une publication très engageante sur le sujet '{subject}' avec un ton {tone}. Sépare le message avec le séparateur '---HASHTAGS---' puis liste 3 à 5 hashtags pertinents, séparés par un espace.";

                var requestBody = new
                {
                    model = "gpt-3.5-turbo",
                    messages = new[]
                    {
                        new { role = "system", content = "Tu es un assistant utile." },
                        new { role = "user", content = prompt }
                    },
                    temperature = 0.7
                };

                var content = new StringContent(JsonSerializer.Serialize(requestBody), Encoding.UTF8, "application/json");
                
                var response = await _httpClient.PostAsync("https://api.openai.com/v1/chat/completions", content);
                response.EnsureSuccessStatusCode();

                var responseString = await response.Content.ReadAsStringAsync();
                using var jsonDoc = JsonDocument.Parse(responseString);
                var fullText = jsonDoc.RootElement
                    .GetProperty("choices")[0]
                    .GetProperty("message")
                    .GetProperty("content").GetString();

                if (fullText != null)
                {
                    var parts = fullText.Split("---HASHTAGS---");
                    var textContent = parts[0].Trim();
                    var hashtags = new List<string>();

                    if (parts.Length > 1)
                    {
                        var rawHashtags = parts[1].Trim().Split(new[] { ' ', '\n', '\r' }, StringSplitOptions.RemoveEmptyEntries);
                        foreach(var h in rawHashtags)
                        {
                            if(h.StartsWith("#")) hashtags.Add(h);
                            else hashtags.Add("#" + h);
                        }
                    }
                    else
                    {
                        hashtags.Add("#" + subject.Replace(" ", ""));
                    }

                    return (textContent, hashtags);
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error calling OpenAI Chat Completions API.");
            }

            return SimulateText(subject, tone);
        }

        public async Task<string?> GenerateImageAsync(string subject)
        {
            if (!HasValidKey())
            {
                _logger.LogWarning("OpenAI API Key is missing or invalid. Returning simulated image.");
                return SimulateImage(subject);
            }

            try
            {
                var requestBody = new
                {
                    model = "dall-e-3",
                    prompt = $"A highly detailed, professional, and visually stunning image related to: {subject}. It should be tailored for a high-quality social media post, engaging and aesthetic, without text overlay.",
                    n = 1,
                    size = "1024x1024"
                };

                var content = new StringContent(JsonSerializer.Serialize(requestBody), Encoding.UTF8, "application/json");
                
                var response = await _httpClient.PostAsync("https://api.openai.com/v1/images/generations", content);
                
                // Fallback to older DALL-E if user has restricted org/tiers
                if (!response.IsSuccessStatusCode)
                {
                   _logger.LogWarning($"DALL-E 3 failed with status {response.StatusCode}. Trying DALL-E 2.");
                   var fallbackBody = new { model = "dall-e-2", prompt = requestBody.prompt, n = 1, size = "512x512" };
                   var fallbackContent = new StringContent(JsonSerializer.Serialize(fallbackBody), Encoding.UTF8, "application/json");
                   response = await _httpClient.PostAsync("https://api.openai.com/v1/images/generations", fallbackContent);
                }
                
                response.EnsureSuccessStatusCode();

                var responseString = await response.Content.ReadAsStringAsync();
                using var jsonDoc = JsonDocument.Parse(responseString);
                var imageUrl = jsonDoc.RootElement
                    .GetProperty("data")[0]
                    .GetProperty("url").GetString();

                return imageUrl;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error calling OpenAI Image Generations API.");
            }

            return SimulateImage(subject);
        }

        public Task<string?> GenerateVideoAsync(string subject)
        {
            // Placeholder for OpenAIService to satisfy IAIService interface
            return Task.FromResult<string?>("https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Big_Buck_Bunny_4K.webm/Big_Buck_Bunny_4K.webm.720p.webm");
        }

        private (string, List<string>) SimulateText(string subject, string tone)
        {
            var text = $"[Mode Simulation - Clé API Manquante]\nVoici une publication sensationnelle générée par l'IA sur le thème du **{subject}** ! Sur un ton {tone?.ToLower()}, nous explorons les merveilles de ce domaine pour engager votre audience.";
            var tags = new List<string> { "#" + subject.Replace(" ", ""), "#AI", "#Simulator" };
            return (text, tags);
        }

        private string SimulateImage(string subject)
        {
            return "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=800&auto=format&fit=crop";
        }
    }
}
