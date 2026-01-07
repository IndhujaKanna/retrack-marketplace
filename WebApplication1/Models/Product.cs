namespace WebApplication1.Models
{
        public class Product
        {
            public int Id { get; set; }
            public string Title { get; set; } = null!;
            public string Category { get; set; } = null!;
            public string Grade { get; set; } = "B";
            public decimal Price { get; set; }
            public decimal? Mrp { get; set; }
            public string Summary { get; set; } = "";
            public string? Description { get; set; }
            public string? Location { get; set; }
            public string? ConditionStatus { get; set; }
            public bool IsAvailable { get; set; } = true;
            public bool NoReturn { get; set; } = true;
            public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

            public List<ProductImage> Images { get; set; } = new();
        }
    

}
