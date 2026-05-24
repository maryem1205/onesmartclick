using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.api.Data;
using backend.api.Models;

namespace backend.api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ContentPostController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ContentPostController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ContentPost>>> GetContentPosts()
        {
            return await _context.ContentPosts.Include(p => p.Analytics).ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ContentPost>> GetContentPost(int id)
        {
            var contentPost = await _context.ContentPosts.FindAsync(id);

            if (contentPost == null)
            {
                return NotFound();
            }

            return contentPost;
        }

        /// <summary>
        /// Simulated publishing endpoint.
        /// </summary>
        /// <remarks>
        /// The post is persisted in the database and flagged as published, but no real publication to Meta occurs because Meta's policies are very strict.
        /// </remarks>
        [HttpPost]
        public async Task<ActionResult<ContentPost>> PostContentPost(ContentPost contentPost)
        {
            // NOTE: This endpoint only simulates publishing a post.
            // Cette méthode ne publie réellement le contenu sur Meta ; elle se contente d’enregistrer le post en base comme publié.
            // La simulation est nécessaire car les politiques de Meta sont très strictes et interdisent l’automatisation directe.
            // Le post reste disponible dans l’application mais n’est pas diffusé sur les réseaux sociaux.
            _context.ContentPosts.Add(contentPost);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetContentPost), new { id = contentPost.Id }, contentPost);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteContentPost(int id)
        {
            var contentPost = await _context.ContentPosts.FindAsync(id);
            if (contentPost == null)
            {
                return NotFound();
            }

            _context.ContentPosts.Remove(contentPost);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
