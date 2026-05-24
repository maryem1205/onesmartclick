using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.api.Data;
using backend.api.Models;

namespace backend.api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SocialAccountController : ControllerBase
    {
        private readonly AppDbContext _context;

        public SocialAccountController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<SocialAccount>>> GetSocialAccounts()
        {
            return await _context.SocialAccounts.ToListAsync();
        }

        [HttpPost]
        public async Task<ActionResult<SocialAccount>> PostSocialAccount(SocialAccount socialAccount)
        {
            _context.SocialAccounts.Add(socialAccount);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetSocialAccounts), new { id = socialAccount.Id }, socialAccount);
        }
    }
}
