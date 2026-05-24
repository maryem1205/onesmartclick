using backend.api.Data;
using backend.api.DTOs;
using backend.api.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using BCrypt.Net;
using Google.Apis.Auth;
using System.Security.Cryptography;
using backend.api.Services;

namespace backend.api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IEmailService _emailService;
        private readonly IConfiguration _configuration;

        public AuthController(AppDbContext context, IEmailService emailService, IConfiguration configuration)
        {
            _context = context;
            _emailService = emailService;
            _configuration = configuration;
        }

        [HttpPost("register")]
        public async Task<ActionResult<AuthResponse>> Register(RegisterRequest request)
        {
            if (await _context.Users.AnyAsync(u => u.Email == request.Email))
            {
                return BadRequest("Un utilisateur avec cet email existe déjà.");
            }

            var passwordHash = BCrypt.Net.BCrypt.HashPassword(request.Password);

            var user = new User
            {
                Email = request.Email,
                FirstName = request.FirstName,
                LastName = request.LastName,
                PasswordHash = passwordHash
            };

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            // Envoi de l'email de bienvenue pour une inscription standard
            var welcomeSubject = "Bienvenue sur OneSmartClick !";
            var welcomeBody = $@"
                <h3>Bienvenue {user.FirstName} !</h3>
                <p>Nous sommes très heureux de vous compter parmi nos utilisateurs sur <strong>OneSmartClick</strong>.</p>
                <p>Votre compte a bien été créé avec succès.</p>
                <br/>
                <p>À très bientôt sur notre plateforme !</p>
                <p><em>L'équipe OneSmartClick</em></p>";
                
            try
            {
                await _emailService.SendEmailAsync(user.Email, welcomeSubject, welcomeBody);
            }
            catch (Exception ex)
            {
                // On log l'erreur mais on ne fait pas planter l'inscription
                Console.WriteLine($"Erreur d'envoi d'email de bienvenue : {ex.Message}");
            }
            // En production, il faut générer un vrai JWT Token.
            // Pour l'instant, on renvoie un token simulé pour matcher le frontend.
            var token = "simulated_jwt_token_" + user.Id;

            return Ok(new AuthResponse
            {
                Token = token,
                User = new UserDto
                {
                    Id = user.Id.ToString(),
                    Email = user.Email,
                    FirstName = user.FirstName,
                    LastName = user.LastName,
                    Phone = user.Phone,
                    Location = user.Location,
                    AvatarUrl = user.AvatarUrl,
                    Industry = user.Industry,
                    TargetAge = user.TargetAge,
                    Objectives = user.Objectives,
                    OnboardingCompleted = user.OnboardingCompleted,
                    Role = user.Role
                }
            });
        }

        [HttpPost("login")]
        public async Task<ActionResult<AuthResponse>> Login(LoginRequest request)
        {
            // Chercher d'abord dans les administrateurs
            var admin = await _context.Administrators.FirstOrDefaultAsync(a => a.Email == request.Email);
            if (admin != null)
            {
                if (!BCrypt.Net.BCrypt.Verify(request.Password, admin.PasswordHash))
                {
                    return Unauthorized("Mot de passe incorrect.");
                }

                var adminToken = "simulated_jwt_token_admin_" + admin.Id;
                return Ok(new AuthResponse
                {
                    Token = adminToken,
                    User = new UserDto
                    {
                        Id = admin.Id.ToString(),
                        Email = admin.Email,
                        FirstName = admin.FirstName,
                        LastName = admin.LastName,
                        Role = "Admin",
                        OnboardingCompleted = true // Admins don't need onboarding
                    }
                });
            }

            // Sinon chercher dans les utilisateurs
            var user = await _context.Users.FirstOrDefaultAsync(u => u.Email == request.Email);

            if (user == null)
            {
                return Unauthorized("Compte introuvable. Vous devez vous inscrire pour accéder au tableau de bord.");
            }

            if (!BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
            {
                return Unauthorized("Mot de passe incorrect.");
            }

            // Vérifier si l'utilisateur régulier a été promu Administrateur
            var tokenPrefix = user.Role == "Admin" ? "simulated_jwt_token_admin_" : "simulated_jwt_token_";
            var token = tokenPrefix + user.Id;

            return Ok(new AuthResponse
            {
                Token = token,
                User = new UserDto
                {
                    Id = user.Id.ToString(),
                    Email = user.Email,
                    FirstName = user.FirstName,
                    LastName = user.LastName,
                    Phone = user.Phone,
                    Location = user.Location,
                    AvatarUrl = user.AvatarUrl,
                    Industry = user.Industry,
                    TargetAge = user.TargetAge,
                    Objectives = user.Objectives,
                    OnboardingCompleted = user.OnboardingCompleted,
                    Role = user.Role
                }
            });
        }
        [HttpPost("google")]
        public async Task<ActionResult<AuthResponse>> Google([FromBody] GoogleAuthRequest request)
        {
            try
            {
                var settings = new GoogleJsonWebSignature.ValidationSettings()
                {
                    // Récupération de l'ID Client depuis la configuration
                    Audience = new List<string>() { _configuration["Google:ClientId"]! }
                };

                // Validate the Google JWT token
                var payload = await GoogleJsonWebSignature.ValidateAsync(request.IdToken, settings);

                // Find user by email
                var user = await _context.Users.FirstOrDefaultAsync(u => u.Email == payload.Email);

                // If user doesn't exist, create a new one automatically
                if (user == null)
                {
                    user = new User
                    {
                        Email = payload.Email,
                        FirstName = payload.GivenName ?? "Google",
                        LastName = payload.FamilyName ?? "User",
                        PasswordHash = BCrypt.Net.BCrypt.HashPassword(Guid.NewGuid().ToString()) // Random password for Google-only users
                    };
                    _context.Users.Add(user);
                    await _context.SaveChangesAsync();

                    // Send Welcome Email
                    var welcomeSubject = "Bienvenue sur OneSmartClick !";
                    var welcomeBody = $@"
                        <h3>Bienvenue {user.FirstName} !</h3>
                        <p>Nous sommes très heureux de vous compter parmi nos utilisateurs sur <strong>OneSmartClick</strong>.</p>
                        <p>Votre compte a bien été créé via votre compte Google.</p>
                        <br/>
                        <p>À très bientôt sur notre plateforme !</p>
                        <p><em>L'équipe OneSmartClick</em></p>";
                        
                    try
                    {
                        await _emailService.SendEmailAsync(user.Email, welcomeSubject, welcomeBody);
                    }
                    catch (Exception ex)
                    {
                        Console.WriteLine($"Erreur d'envoi d'email de bienvenue Google : {ex.Message}");
                    }                }

                // Generate system token
                var token = "simulated_jwt_token_" + user.Id;

                return Ok(new AuthResponse
                {
                    Token = token,
                    User = new UserDto
                    {
                        Id = user.Id.ToString(),
                        Email = user.Email,
                        FirstName = user.FirstName,
                        LastName = user.LastName,
                        Phone = user.Phone,
                        Location = user.Location,
                        AvatarUrl = user.AvatarUrl,
                        Role = user.Role,
                        Industry = user.Industry,
                        TargetAge = user.TargetAge,
                        Objectives = user.Objectives,
                        OnboardingCompleted = user.OnboardingCompleted,
                        PreferencesJson = user.PreferencesJson
                    }
                });
            }
            catch (InvalidJwtException)
            {
                return Unauthorized("Jeton Google invalide.");
            }
        }

        [HttpPost("forgot-password")]
        public async Task<ActionResult> ForgotPassword([FromBody] ForgotPasswordRequest request)
        { 
            var user = await _context.Users.FirstOrDefaultAsync(u => u.Email == request.Email);
            if (user == null)
            {
                return NotFound("Compte introuvable.");
            }

            var tokenBytes = RandomNumberGenerator.GetBytes(32);
            var token = Convert.ToBase64String(tokenBytes);
            var encodedToken = Uri.EscapeDataString(token);

            user.ResetPasswordToken = token;
            user.ResetPasswordExpiry = DateTime.UtcNow.AddHours(1);
            
            await _context.SaveChangesAsync();

            var resetLink = $"http://localhost:4202/reset-password?email={Uri.EscapeDataString(user.Email)}&token={encodedToken}";
            
            var emailBody = $"<h3>Réinitialisation de votre mot de passe</h3><p>Vous avez demandé à réinitialiser votre mot de passe. Cliquez sur le lien ci-dessous pour créer un nouveau mot de passe :</p><p><a href='{resetLink}'>{resetLink}</a></p><p>Si vous n'avez pas demandé cette réinitialisation, veuillez ignorer cet email.</p>";
            try 
            {
                await _emailService.SendEmailAsync(user.Email, "Réinitialisation de votre mot de passe - OneClickSmart", emailBody);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = $"Erreur technique lors de l'envoi de l'email : {ex.Message}. Vérifiez la configuration SMTP." });
            }

            return Ok(new { message = "Si cette adresse est associée à un compte, un email a été envoyé." });
        }

        [HttpPost("reset-password")]
        public async Task<ActionResult> ResetPassword([FromBody] ResetPasswordRequest request)
        {
            var user = await _context.Users.FirstOrDefaultAsync(u => u.Email == request.Email);
            if (user == null || user.ResetPasswordToken != request.Token || user.ResetPasswordExpiry < DateTime.UtcNow)
            {
                return BadRequest("Token invalide ou expiré.");
            }

            user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.NewPassword);
            user.ResetPasswordToken = null;
            user.ResetPasswordExpiry = null;

            await _context.SaveChangesAsync();

            return Ok(new { message = "Mot de passe réinitialisé avec succès." });
        }

        [HttpPost("onboarding")]
        public async Task<ActionResult> SaveOnboarding([FromBody] OnboardingRequest request)
        {
            var authHeader = Request.Headers["Authorization"].ToString();
            if (string.IsNullOrEmpty(authHeader) || !authHeader.StartsWith("Bearer simulated_jwt_token_"))
            {
                return Unauthorized("Token manquant ou invalide.");
            }
            
            var userIdStr = authHeader.Replace("Bearer simulated_jwt_token_", "");
            if (!int.TryParse(userIdStr, out int userId))
            {
                return Unauthorized("Token invalide.");
            }

            var user = await _context.Users.FindAsync(userId);
            if (user == null)
            {
                return NotFound("Utilisateur introuvable.");
            }

            user.Industry = request.Domain;
            user.TargetAge = request.TargetAge;
            user.Objectives = string.Join(",", request.Objectives);
            user.OnboardingCompleted = true;

            await _context.SaveChangesAsync();

            return Ok(new { message = "Préférences d'onboarding enregistrées avec succès." });
        }

        [HttpPut("profile")]
        public async Task<ActionResult> UpdateProfile([FromBody] UpdateProfileRequest request)
        {
            var authHeader = Request.Headers["Authorization"].ToString();
            if (string.IsNullOrEmpty(authHeader) || !authHeader.StartsWith("Bearer simulated_jwt_token_"))
            {
                return Unauthorized("Token manquant ou invalide.");
            }
            
            var userIdStr = authHeader.Replace("Bearer simulated_jwt_token_", "");
            if (!int.TryParse(userIdStr, out int userId))
            {
                return Unauthorized("Token invalide.");
            }

            var user = await _context.Users.FindAsync(userId);
            if (user == null)
            {
                return NotFound("Utilisateur introuvable.");
            }

            user.FirstName = request.FirstName;
            user.LastName = request.LastName;
            user.Email = request.Email;
            user.Phone = request.Phone;
            user.Location = request.Location;
            user.AvatarUrl = request.AvatarUrl;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Profil mis à jour avec succès.",
                user = new UserDto
                {
                    Id = user.Id.ToString(),
                    Email = user.Email,
                    FirstName = user.FirstName,
                    LastName = user.LastName,
                    Phone = user.Phone,
                    Location = user.Location,
                    AvatarUrl = user.AvatarUrl,
                    Industry = user.Industry,
                    TargetAge = user.TargetAge,
                    Objectives = user.Objectives,
                    OnboardingCompleted = user.OnboardingCompleted,
                    Role = user.Role,
                    PreferencesJson = user.PreferencesJson
                }
            });
        }
        [HttpPut("preferences")]
        public async Task<ActionResult> UpdatePreferences([FromBody] UpdatePreferencesRequest request)
        {
            var authHeader = Request.Headers["Authorization"].ToString();
            if (string.IsNullOrEmpty(authHeader) || !authHeader.StartsWith("Bearer simulated_jwt_token_"))
            {
                return Unauthorized("Token manquant ou invalide.");
            }
            
            var userIdStr = authHeader.Replace("Bearer simulated_jwt_token_", "");
            if (!int.TryParse(userIdStr, out int userId))
            {
                return Unauthorized("Token invalide.");
            }

            var user = await _context.Users.FindAsync(userId);
            if (user == null)
            {
                return NotFound("Utilisateur introuvable.");
            }

            user.PreferencesJson = request.PreferencesJson;
            await _context.SaveChangesAsync();

            return Ok(new { message = "Préférences mises à jour avec succès." });
        }
    }

    public class UpdateProfileRequest
    {
        public required string FirstName { get; set; }
        public required string LastName { get; set; }
        public required string Email { get; set; }
        public string? Phone { get; set; }
        public string? Location { get; set; }
        public string? AvatarUrl { get; set; }
    }

    public class GoogleAuthRequest
    {
        public required string IdToken { get; set; }
    }

    public class ForgotPasswordRequest
    {
        public required string Email { get; set; }
    }

    public class ResetPasswordRequest
    {
        public required string Email { get; set; }
        public required string Token { get; set; }
        public required string NewPassword { get; set; }
    }

    public class UpdatePreferencesRequest
    {
        public required string PreferencesJson { get; set; }
    }
}
