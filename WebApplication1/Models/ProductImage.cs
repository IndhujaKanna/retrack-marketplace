using System.Text.Json.Serialization;
using WebApplication1.Models;

public class ProductImage
{
    public int Id { get; set; }
    public int ProductId { get; set; }
    public string Url { get; set; } = null!;
    public int SortOrder { get; set; }

    [JsonIgnore] // 🔥 THIS LINE FIXES IT
    public Product? Product { get; set; }
}
