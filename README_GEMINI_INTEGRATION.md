# Guide d'Intégration Gemini AI

## Configuration requise

### 1. Clés API

Pour utiliser le générateur de contenu avec Gemini AI, vous devez configurer les clés API suivantes dans `appsettings.json` :

```json
{
  "Gemini": {
    "ApiKey": "VOTRE_CLE_API_GEMINI"
  },
  "Unsplash": {
    "AccessKey": "VOTRE_CLE_UNSPLASH"
  }
}
```

### 2. Obtenir les clés API

#### Gemini API
1. Allez sur [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Créez un nouveau projet ou sélectionnez un projet existant
3. Générez une clé API
4. Copiez la clé et remplacez `VOTRE_CLE_API_GEMINI`

#### Unsplash API (pour les images)
1. Créez un compte sur [Unsplash Developers](https://unsplash.com/developers)
2. Créez une nouvelle application
3. Copiez la clé d'accès (Access Key)
4. Remplacez `VOTRE_CLE_UNSPLASH`

## Fonctionnalités améliorées

### 🎯 Génération de contenu thématique
- Prompts optimisés pour générer du contenu pertinent selon le sujet
- Adaptation du ton (Professionnel, Amical, Enthousiaste, Humoristique)
- Utilisation de mots-clés stratégiques pour maximiser l'engagement

### 🖼️ Amélioration de l'affichage des médias
- Images avec effets hover et animations
- Vidéos avec contrôles optimisés
- Boutons de téléchargement pour les médias générés
- États de chargement animés
- Design responsive et mode sombre

### 📱 Interface utilisateur améliorée
- Overlays interactifs sur les images et vidéos
- Hashtags avec design moderne et animations
- Gestion des erreurs de chargement des médias
- Support du mode sombre

## Architecture technique

### Backend
- `GeminiService` : Service principal pour l'API Gemini
- `IAIService` : Interface générique pour les services IA
- Configuration dans `Program.cs` pour l'injection de dépendances

### Frontend
- Composant `CreateContent` amélioré avec gestion des médias
- Styles CSS avancés avec animations et transitions
- Méthodes de téléchargement et gestion des erreurs

## Utilisation

1. Configurez vos clés API dans `appsettings.json`
2. Démarrez l'application backend
3. Accédez à l'interface frontend
4. Sélectionnez un sujet, un ton et le type de contenu
5. Générez du contenu avec Gemini AI

## Notes importantes

- En mode simulation (sans clé API), le système génère du contenu de démonstration
- Les images proviennent d'Unsplash avec des recherches optimisées
- Les vidéos utilisent actuellement une URL de démonstration
- Le système est conçu pour être extensible à d'autres services IA

## Dépannage

### Problèmes courants
- **Erreur 401** : Vérifiez votre clé API Gemini
- **Erreur d'image** : Vérifiez votre clé Unsplash
- **Contenu de mauvaise qualité** : Les prompts peuvent être ajustés dans `GeminiService.cs`

### Logs
Les erreurs sont journalisées dans les logs de l'application avec des détails spécifiques pour faciliter le dépannage.
