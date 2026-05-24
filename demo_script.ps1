powershell -NoLogo -NoProfile -ExecutionPolicy Bypass -Command "
# -------------------------------------------------
# 1️⃣ Démarrage du serveur .NET (à lancer manuellement dans un autre terminal si nécessaire)
# -------------------------------------------------
# dotnet run --project Backend.Api/Backend.Api.csproj &
Start-Sleep -Seconds 5 # attendre le démarrage du serveur

# -------------------------------------------------
# 2️⃣ Authentification – récupération du JWT
# -------------------------------------------------
$loginPayload = @{ email = 'admin@onesmartclick.com'; password = 'Admin123!' } | ConvertTo-Json -Compress
$loginResponse = curl -k -X POST https://localhost:5001/api/auth/login -H "Content-Type: application/json" -d $loginPayload
$jwt = ($loginResponse | ConvertFrom-Json).token
Write-Host "🔑 JWT récupéré"

# -------------------------------------------------
# 3️⃣ Création d’un post (enregistrement simulé)
# -------------------------------------------------
$postPayload = @{ title = 'Démo OneClickSmart'; content = 'Ceci est un post de démonstration généré automatiquement.' } | ConvertTo-Json -Compress
curl -k -X POST https://localhost:5001/api/contentpost `
    -H "Authorization: Bearer $jwt" `
    -H "Content-Type: application/json" `
    -d $postPayload
Write-Host "📤 Post créé (simulation)"

# -------------------------------------------------
# 4️⃣ Récupération de tous les posts
# -------------------------------------------------
curl -k -X GET https://localhost:5001/api/contentpost -H "Authorization: Bearer $jwt"
Write-Host "📋 Liste des posts affichée"

# -------------------------------------------------
# 5️⃣ Génération de texte via Gemini (simulé)
# -------------------------------------------------
$geminiPayload = @{ subject = 'OneClickSmart'; tone = 'professionnel' } | ConvertTo-Json -Compress
curl -k -X POST https://localhost:5001/api/ai/generateText `
    -H "Authorization: Bearer $jwt" `
    -H "Content-Type: application/json" `
    -d $geminiPayload
Write-Host "🧠 Texte Gemini généré"

# -------------------------------------------------
# 6️⃣ Génération d’une image via OpenAI (simulé)
# -------------------------------------------------
$imgPayload = @{ subject = 'OneClickSmart dashboard' } | ConvertTo-Json -Compress
curl -k -X POST https://localhost:5001/api/ai/generateImage `
    -H "Authorization: Bearer $jwt" `
    -H "Content-Type: application/json" `
    -d $imgPayload
Write-Host "🖼️ Image OpenAI générée"

Write-Host '✅ Démo terminée'
"
