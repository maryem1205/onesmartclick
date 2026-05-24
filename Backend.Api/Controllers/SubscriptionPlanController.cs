using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.api.Data;
using backend.api.Models;

namespace backend.api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SubscriptionPlanController : ControllerBase
    {
        private readonly AppDbContext _context;

        public SubscriptionPlanController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<SubscriptionPlan>>> GetSubscriptionPlans()
        {
            return await _context.SubscriptionPlans.ToListAsync();
        }

        [HttpPost]
        public async Task<ActionResult<SubscriptionPlan>> PostSubscriptionPlan(SubscriptionPlan subscriptionPlan)
        {
            _context.SubscriptionPlans.Add(subscriptionPlan);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetSubscriptionPlans), new { id = subscriptionPlan.Id }, subscriptionPlan);
        }
    }
}
