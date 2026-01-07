using System.ComponentModel.DataAnnotations.Schema;

namespace WebApplication1.Models
{
   

    
        public class User
        {
            public int Id { get; set; }

            public string Name { get; set; } = null!;
            public string? Email { get; set; }
            public string? Phone { get; set; }
            public string? PasswordHash { get; set; } // hashed password
            public int RoleId { get; set; }
            public Role? Role { get; set; }

            public DateTime? Dob { get; set; }
            public string? Address { get; set; }
            public string? IdentityDocumentUrl { get; set; }
            public string? QcCertificateUrl { get; set; }

            public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        }
    

}
