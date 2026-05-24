using System.Text;
using System.Text.Json;

namespace backend.api.Services
{
    public class GeminiService : IAIService
    {
        private readonly HttpClient _httpClient;
        private readonly IConfiguration _configuration;
        private readonly ILogger<GeminiService> _logger;
        private readonly string? _apiKey;

        public GeminiService(HttpClient httpClient, IConfiguration configuration, ILogger<GeminiService> logger)
        {
            _httpClient = httpClient;
            _configuration = configuration;
            _logger = logger;
            _apiKey = _configuration["Gemini:ApiKey"];
        }

        private bool HasValidKey()
        {
            return !string.IsNullOrEmpty(_apiKey) && _apiKey != "VOTRE_CLE_API_GEMINI";
        }

        public async Task<(string TextContent, List<string> Hashtags)> GenerateTextAsync(string subject, string tone)
        {
            if (!HasValidKey())
            {
                _logger.LogWarning("Gemini API Key is missing or invalid. Returning simulated text.");
                return await SimulateTextAsync(subject, tone);
            }

            try
            {
                var prompt = $@"Écris une publication engageante sur '{subject}' avec un ton {tone}. 

ATTENTION : Ne mentionne JAMAIS que tu es une IA ou que tu génères du contenu. Parle directement du sujet.

SUJET : {subject}
TON : {tone}

CONTENU REQUIS :
- Informations spécifiques sur '{subject}'
- Astuces pratiques ou faits intéressants
- Émojis pertinents pour '{subject}'
- Question engageante à la fin

EXEMPLES CONCRETS :
Pour 'cuisine' : Découvrez ma recette secrète de lasagnes...
Pour 'sport' : 3 exercices pour renforcer vos abdominaux...
Pour 'voyage' : Les 5 destinations incontournables cet été...

FORMAT EXACT :
Ton texte sur {subject}
---HASHTAGS---
3 hashtags pertinents

RÈGLE ABSOLUE : Parle de '{subject}', PAS de la génération de contenu !";

                var requestBody = new
                {
                    contents = new[]
                    {
                        new
                        {
                            parts = new[]
                            {
                                new { text = prompt }
                            }
                        }
                    },
                    generationConfig = new
                    {
                        temperature = 0.7,
                        topK = 40,
                        topP = 0.95,
                        maxOutputTokens = 1024,
                    }
                };

                var content = new StringContent(JsonSerializer.Serialize(requestBody), Encoding.UTF8, "application/json");
                
                var response = await _httpClient.PostAsync($"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key={_apiKey}", content);
                response.EnsureSuccessStatusCode();

                var responseString = await response.Content.ReadAsStringAsync();
                using var jsonDoc = JsonDocument.Parse(responseString);
                var fullText = jsonDoc.RootElement
                    .GetProperty("candidates")[0]
                    .GetProperty("content")
                    .GetProperty("parts")[0]
                    .GetProperty("text").GetString();

                if (fullText != null)
                {
                    var parts = fullText.Split("---HASHTAGS---");
                    var textContent = parts[0].Trim();
                    
                    // Vérification anti-contenu générique
                    if (IsGenericContent(textContent, subject))
                    {
                        _logger.LogWarning($"Gemini returned generic content for subject '{subject}'. Using simulation.");
                        return await SimulateTextAsync(subject, tone);
                    }
                    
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
                _logger.LogError(ex, "Error calling Gemini API.");
            }

            return await SimulateTextAsync(subject, tone);
        }

        public async Task<string?> GenerateImageAsync(string subject)
        {
            // Note: Gemini n'a pas d'API de génération d'images directe comme DALL-E
            // Nous allons utiliser une alternative ou retourner une image pertinente
            if (!HasValidKey())
            {
                _logger.LogWarning("Gemini API Key is missing or invalid. Returning simulated image.");
                return SimulateImage(subject);
            }

            try
            {
                // Pour l'instant, nous utilisons Unsplash API comme alternative
                // Vous pouvez configurer une clé Unsplash dans appsettings.json
                var unsplashKey = _configuration["Unsplash:AccessKey"];
                if (!string.IsNullOrEmpty(unsplashKey))
                {
                    _httpClient.DefaultRequestHeaders.Clear();
                    _httpClient.DefaultRequestHeaders.Add("Authorization", $"Client-ID {unsplashKey}");
                    
                    var searchQuery = $"{subject} professional high quality";
var response = await _httpClient.GetAsync($"https://api.unsplash.com/search/photos?query={Uri.EscapeDataString(searchQuery)}&per_page=1&orientation=landscape&content_filter=high");
                    response.EnsureSuccessStatusCode();

                    var responseString = await response.Content.ReadAsStringAsync();
                    using var jsonDoc = JsonDocument.Parse(responseString);
                    var imageUrl = jsonDoc.RootElement
                        .GetProperty("results")[0]
                        .GetProperty("urls")
                        .GetProperty("regular").GetString();

                    return imageUrl;
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error calling Unsplash API for image generation.");
            }

            return SimulateImage(subject);
        }

        private async Task<(string, List<string>)> SimulateTextAsync(string subject, string tone)
        {
            var toneEmojis = tone?.ToLower() switch
            {
                "professionnel" => "🎯💼",
                "amical" => "😊🤝", 
                "enthousiaste" => "🚀✨",
                "humoristique" => "😄🎭",
                _ => "📱💡"
            };

            var text = "";
            try
            {
                var apiSubject = Uri.EscapeDataString(subject.Split(' ')[0]);
                _httpClient.DefaultRequestHeaders.UserAgent.ParseAdd("OneClickSmart/1.0");
                var wikiResponse = await _httpClient.GetAsync($"https://fr.wikipedia.org/api/rest_v1/page/summary/{apiSubject}");
                if (wikiResponse.IsSuccessStatusCode)
                {
                    var wikiJson = await wikiResponse.Content.ReadAsStringAsync();
                    using var doc = JsonDocument.Parse(wikiJson);
                    var extract = doc.RootElement.GetProperty("extract").GetString();
                    
                    var rng = new Random();
                    var intros = new[] { 
                        $"Parlons de : {subject.ToUpper()}", 
                        $"Mettons la lumière sur : {subject.ToUpper()}", 
                        $"Aujourd'hui, découvrons {subject}", 
                        $"Focus sur le domaine de {subject}" 
                    };
                    var faits = new[] {
                        "Saviez-vous à quel point ce domaine est vaste et fascinant ?",
                        "C'est un univers riche qui ne cesse d'évoluer.",
                        "Chaque détail cache une véritable histoire.",
                        "Les possibilités liées à ce sujet sont quasiment infinies !."
                    };
                    var questions = new[] {
                        $"Quelle est votre expérience avec {subject} ? 🤔",
                        "Qu'est-ce qui vous plaît le plus là-dedans ? 👇",
                        "Dites-nous ce que vous en pensez en commentaire ! 💬",
                        "Partagez votre avis avec nous ! ✨"
                    };

                    text = $@"{toneEmojis} {intros[rng.Next(intros.Length)]} !

{extract}

🔥 **Fait intéressant** : {faits[rng.Next(faits.Length)]}

📝 *Généré via un résumé encyclopédique.*

{questions[rng.Next(questions.Length)]}";
                }
            }
            catch { }

            if (string.IsNullOrEmpty(text))
            {
                text = $@"{toneEmojis} {subject.ToUpper()} : L'art et la passion

🔍 Découvrez les secrets d'un sujet exceptionnel !

🔥 **Astuce du jour** : La clé d'une bonne approche pour la {subject} réside dans l'attention aux détails.

✨ **Pourquoi cela nous passionne** :
- C'est un domaine riche et vaste
- Cela permet de repousser les limites
- Chaque découverte raconte une histoire unique

Avec un ton {tone?.ToLower()}, je vous invite à partager vos propres créations dans les commentaires !";
            }

            var tags = new List<string> 
            { 
                "#" + subject.Replace(" ", "").Replace("-", ""), 
                "#" + GetSubjectHashtag(subject),
                "#Passion",
                "#Decouverte"
            };
            return (text, tags);
        }

        private bool IsGenericContent(string content, string subject)
        {
            var genericPhrases = new[]
            {
                "généré par l'ia",
                "publication sensationnelle",
                "explorons les merveilles",
                "découvrez un contenu exceptionnel",
                "thème du",
                "sur le thème",
                "voici une publication",
                "mode simulation"
            };

            var contentLower = content.ToLower();
            var subjectLower = subject.ToLower();
            
            // Vérifie si le contenu parle plus de la génération que du sujet lui-même
            var genericCount = genericPhrases.Count(phrase => contentLower.Contains(phrase));
            var subjectMentions = contentLower.Split(new[] { ' ', '.', '!', '?' }, StringSplitOptions.RemoveEmptyEntries)
                .Count(word => word.Contains(subjectLower) || subjectLower.Contains(word));
            
            // Si trop de phrases génériques et pas assez de mentions du sujet
            return genericCount > 0 && subjectMentions < 2;
        }

        private string GetSubjectHashtag(string subject)
        {
            var subjectLower = subject.ToLower();
            return subjectLower switch
            {
                "cuisine" => "#CuisineFaMaison",
                "sport" => "#FitnessLife", 
                "informatique" => "#TechNews",
                "voyage" => "#TravelAddict",
                "mode" => "#StyleInspo",
                "musique" => "#MusicLovers",
                "lecture" => "#BookLovers",
                "jardinage" => "#Jardinage",
                "photographie" => "#PhotoOfTheDay",
                _ => "#" + char.ToUpper(subject[0]) + subject.Substring(1).ToLower()
            };
        }

        public async Task<string?> GenerateVideoAsync(string subject)
        {
            try
            {
                var apiSubject = Uri.EscapeDataString(subject.Split(' ')[0]);
                _httpClient.DefaultRequestHeaders.UserAgent.ParseAdd("OneClickSmart/1.0");
                var url = $"https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrsearch={apiSubject}%20filetype:video&gsrnamespace=6&gsrlimit=10&prop=videoinfo&viprop=url";
                
                var response = await _httpClient.GetAsync(url);
                if (response.IsSuccessStatusCode)
                {
                    var json = await response.Content.ReadAsStringAsync();
                    using var doc = JsonDocument.Parse(json);
                    
                    if (doc.RootElement.TryGetProperty("query", out var queryProp) && 
                        queryProp.TryGetProperty("pages", out var pagesProp))
                    {
                        var videoUrls = new List<string>();
                        foreach (var page in pagesProp.EnumerateObject())
                        {
                            try {
                                videoUrls.Add(page.Value.GetProperty("videoinfo")[0].GetProperty("url").GetString()!);
                            } catch { }
                        }
                        if (videoUrls.Count > 0)
                        {
                            return videoUrls[new Random().Next(videoUrls.Count)];
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error fetching video from Wikimedia Commons");
            }

            return "https://upload.wikimedia.org/wikipedia/commons/transcoded/c/c0/Big_Buck_Bunny_4K.webm/Big_Buck_Bunny_4K.webm.720p.webm";
        }

        private string SimulateImage(string subject)
        {
            var cleanedSubject = Uri.EscapeDataString(subject.Split(' ')[0]);
            return $"https://loremflickr.com/800/600/{cleanedSubject}?random={new Random().Next(1, 1000)}";
        }
    }
}
