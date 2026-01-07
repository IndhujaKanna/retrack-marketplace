namespace WebApplication1.Models
{
    // Models/ShippingAddress.cs
    public class ShippingAddress
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!;
        public string Phone { get; set; } = null!;
        public string? AltPhone { get; set; }
        public string Line1 { get; set; } = null!;
        public string? Line2 { get; set; }
        public string? Landmark { get; set; }
        public string Pincode { get; set; } = null!;
        public string City { get; set; } = null!;
        public string State { get; set; } = null!;
        public string Country { get; set; } = null!;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }

}
