using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.api.Data;
using backend.api.Models;
using backend.api.DTOs;

namespace backend.api.Controllers
{
    [Route("api/admin")]
    [ApiController]
    public class AdminController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AdminController(AppDbContext context)
        {
            _context = context;
        }

        private async Task<bool> IsAdmin()
        {
            var authHeader = Request.Headers["Authorization"].ToString();
            if (string.IsNullOrEmpty(authHeader) || !authHeader.StartsWith("Bearer simulated_jwt_token_"))
            {
                return false;
            }

            if (authHeader.StartsWith("Bearer simulated_jwt_token_admin_"))
            {
                var userIdStr = authHeader.Replace("Bearer simulated_jwt_token_admin_", "");
                if (int.TryParse(userIdStr, out int userId))
                {
                    // Vérifier si c'est un Admin de la table Administrators
                    var admin = await _context.Administrators.FindAsync(userId);
                    if (admin != null) return true;

                    // Vérifier si c'est un Utilisateur régulier promu Admin
                    var user = await _context.Users.FindAsync(userId);
                    if (user != null && user.Role == "Admin") return true;
                }
            }

            return false;
        }

        [HttpGet("users")]
        public async Task<ActionResult<IEnumerable<UserDto>>> GetUsers()
        {
            if (!await IsAdmin()) return Unauthorized("Accès réservé aux administrateurs.");

            var users = await _context.Users
                .Select(u => new UserDto
                {
                    Id = u.Id.ToString(),
                    Email = u.Email,
                    FirstName = u.FirstName,
                    LastName = u.LastName,
                    Role = u.Role
                })
                .ToListAsync();

            return Ok(users);
        }

        [HttpDelete("users/{id}")]
        public async Task<ActionResult> DeleteUser(int id)
        {
            if (!await IsAdmin()) return Unauthorized("Accès réservé aux administrateurs.");

            var user = await _context.Users.FindAsync(id);
            if (user == null) return NotFound("Utilisateur non trouvé.");

            if (user.Role == "Admin") return BadRequest("Impossible de supprimer un administrateur.");

            _context.Users.Remove(user);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Utilisateur supprimé avec succès." });
        }

        [HttpPut("users/{id}/role")]
        public async Task<ActionResult> UpdateUserRole(int id, [FromBody] UpdateRoleRequest request)
        {
            if (!await IsAdmin()) return Unauthorized("Accès réservé aux administrateurs.");

            var user = await _context.Users.FindAsync(id);
            if (user == null) return NotFound("Utilisateur non trouvé.");

            if (request.Role != "Admin" && request.Role != "User") return BadRequest("Rôle invalide.");

            user.Role = request.Role;
            await _context.SaveChangesAsync();

            return Ok(new { message = "Rôle mis à jour avec succès." });
        }
    }
}
