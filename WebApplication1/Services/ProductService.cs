using Microsoft.EntityFrameworkCore;
using System;
using WebApplication1.Data;
using WebApplication1.DTOs;
using WebApplication1.Models;
using WebApplication1.Services;

namespace WebApplication1.Services
{
    public class ProductService : IProductService
    {
        private readonly ReTrackDbContext _db;

        public ProductService(ReTrackDbContext db) { _db = db; }

        public async Task<IEnumerable<Product>> ListAsync(string? category = null, string? q = null)
        {
            var query = _db.Products.Include(p => p.Images).AsQueryable();
            if (!string.IsNullOrEmpty(category) && category != "All") query = query.Where(p => p.Category == category);
            if (!string.IsNullOrEmpty(q)) query = query.Where(p => p.Title.Contains(q) || p.Summary.Contains(q));
            return await query.OrderByDescending(p => p.Id).ToListAsync();
        }

        public Task<Product?> GetAsync(int id) =>
            _db.Products.Include(p => p.Images).FirstOrDefaultAsync(p => p.Id == id);

        public async Task<Product> CreateAsync(ProductCreateDto dto)
        {
            var p = new Product
            {
                Title = dto.Title,
                Category = dto.Category,
                Grade = dto.Grade,
                Price = dto.Price,
                Mrp = dto.Mrp,
                Summary = dto.Summary,
                Description = dto.Description,
                Location = dto.Location,
                IsAvailable = dto.IsAvailable,
                NoReturn = dto.NoReturn
            };
            _db.Products.Add(p);
            await _db.SaveChangesAsync();
            return p;
        }

        public async Task<ProductImage> AddImageAsync(int productId, string imageUrl)
        {
            var image = new ProductImage
            {
                ProductId = productId,
                Url = imageUrl,
                SortOrder = 0
            };
            _db.ProductImages.Add(image);
            await _db.SaveChangesAsync();
            return image;
        }
    }
}

