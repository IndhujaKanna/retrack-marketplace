using System;
using WebApplication1.DTOs;
using WebApplication1.Models;

namespace WebApplication1.Services
{
    public interface IProductService
    {
        Task<IEnumerable<Product>> ListAsync(string? category = null, string? q = null);
        Task<Product?> GetAsync(int id);
        Task<Product> CreateAsync(ProductCreateDto dto);
        Task<ProductImage> AddImageAsync(int productId, string imageUrl);
    }
}