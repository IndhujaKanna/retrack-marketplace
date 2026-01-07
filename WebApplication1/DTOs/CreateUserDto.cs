namespace WebApplication1.DTOs
{
    public class CreateUserDto
    {
        public string Role { get; set; } = null!;
        public string Name { get; set; } = null!;
        public string? Email { get; set; }
        public string? Phone { get; set; }
        public string? Password { get; set; }
        public DateTime? Dob { get; set; }
        public string? Address { get; set; }
        // identity doc url will be filled after upload
    }
}
