namespace WebApplication1.Models
{
    
        public class Registration
        {
            public int Id { get; set; }
            public string RoleRequested { get; set; } = null!;
            public string PayloadJson { get; set; } = null!;
            public string Status { get; set; } = "Pending";
            public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        }
    

}
