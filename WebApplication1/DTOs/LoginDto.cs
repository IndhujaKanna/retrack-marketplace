namespace WebApplication1.DTOs
{
    public class LoginDto
    {
        public string Identifier { get; set; } = null!; // email or phone
        public string Password { get; set; } = null!;
    }
}
