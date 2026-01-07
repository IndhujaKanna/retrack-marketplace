using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApplication1.Data;
using WebApplication1.Models;

namespace WebApplication1.Controllers.Api
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductsController : ControllerBase
    {
        private readonly ReTrackDbContext _context;

        public ProductsController(ReTrackDbContext context)
        {
            _context = context;
        }

        // GET: api/products
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Product>>> GetProducts()
        {
            return await _context.Products
                .Include(p => p.Images)
                .Where(p => p.IsAvailable)
                .OrderByDescending(p => p.CreatedAt)
                .ToListAsync();
        }

        // GET: api/products/5
        [HttpGet("{id}")]
        public async Task<IActionResult> GetProduct(int id)
        {
            var product = await _context.Products
                .Include(p => p.Images)
                .FirstOrDefaultAsync(p => p.Id == id);

            if (product == null) return NotFound();

            // ✅ Safe image URL fix
            foreach (var img in product.Images)
            {
                if (string.IsNullOrEmpty(img.Url) || img.Url.Contains("unsplash"))
                {
                    img.Url = $"/images/products/{product.Id}.jpg";
                }
            }

            return Ok(product);
        }



        // GET: api/products/5/recycle-stats
        [HttpGet("{id}/recycle-stats")]
        public async Task<ActionResult<object>> GetRecycleStats(int id)
        {
            var damagedCount = await _context.BagItems
                .CountAsync(bi => bi.ProductId == id.ToString() &&
                                 (bi.Status == "Missing" || bi.Status == "Report" || !bi.Expected));

            return new
            {
                DamagedUnits = damagedCount,
                RecyclePotential = damagedCount > 0 ? "High — Can be recycled into raw material" : "Low",
                EnvironmentalImpact = damagedCount > 0
                    ? $"This helps divert ~{damagedCount * 2}kg of waste from landfills"
                    : "Minimal waste impact"
            };
        }
    }
}