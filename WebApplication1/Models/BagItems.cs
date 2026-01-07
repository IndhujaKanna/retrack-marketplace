// Models/BagItem.cs
namespace WebApplication1.Models
{
    public class BagItem
    {
        public int Id { get; set; }
        public string BagId { get; set; } = string.Empty;
        public string ReturnId { get; set; } = string.Empty;
        public string ProductId { get; set; } = string.Empty;
        public string ProductName { get; set; } = string.Empty;
        public string ProductType { get; set; } = string.Empty;
        public bool Expected { get; set; }
        public string Status { get; set; } = "Pending"; // Pending, Proceed, Missing, Report
    }
}