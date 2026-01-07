using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApplication1.Data;
using System;

namespace WebApplication1.Controllers
{
    public class HomeController : Controller
    {
        private readonly ReTrackDbContext _db;

        public HomeController(ReTrackDbContext db)
        {
            _db = db;
        }

        // ------------------------------------------------------
        // 1️⃣ SHOW HOME PAGE
        // ------------------------------------------------------
        public IActionResult Index()
        {
            return View();
        }

        // ------------------------------------------------------
        // 2️⃣ API: GET ALL PRODUCTS (Used by /shop frontend page)
        // ------------------------------------------------------
        [HttpGet]
        public async Task<IActionResult> GetProducts()
        {
            var products = await _db.Products.ToListAsync();
            return Ok(products);
        }

        // ------------------------------------------------------
        // 3️⃣ API: GET PRODUCT DETAILS BY ID
        // ------------------------------------------------------
        [HttpGet("product/{id}")]
        public async Task<IActionResult> GetProduct(int id)
        {
            var product = await _db.Products
                .Include(p => p.Images)
                .FirstOrDefaultAsync(p => p.Id == id);

            if (product == null)
                return NotFound(new { message = "Product not found" });

            return Ok(product);
        }

        // ------------------------------------------------------
        // 4️⃣ ERROR PAGE (Optional)
        // ------------------------------------------------------
        public IActionResult Error()
        {
            return View();
        }
    }
}
