using System;
namespace WebApplication1.DTOs
{
    public class ProductCreateDto
    {
        public string Title { get; set; } = null!;
        public string Category { get; set; } = "Electronics";
        public string Grade { get; set; } = "B";
        public decimal Price { get; set; }
        public decimal? Mrp { get; set; }
        public string Summary { get; set; } = "";
        public string? Description { get; set; }
        public string? Location { get; set; }
        public bool IsAvailable { get; set; } = true;
        public bool NoReturn { get; set; } = true;
    }
}

