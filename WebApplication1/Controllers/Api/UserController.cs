using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using WebApplication1.DTOs;
using WebApplication1.Models;
using WebApplication1.Services;

namespace WebApplication1.Controllers.Api
{
    [Route("api/users")]
    [ApiController]
    public class UsersController : ControllerBase
    {
        private readonly IUserService _svc;
        private readonly IConfiguration _cfg;

        public UsersController(IUserService svc, IConfiguration cfg)
        {
            _svc = svc;
            _cfg = cfg;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] CreateUserDto dto)
        {
            var user = await _svc.CreateUserAsync(dto);

            return CreatedAtAction(
                nameof(GetProfile),
                new { id = user.Id },
                new
                {
                    Id = user.Id,
                    Name = user.Name,
                    Email = user.Email
                });
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDto dto)
        {
            var user = await _svc.AuthenticateAsync(dto.Identifier, dto.Password);
            if (user == null)
                return Unauthorized(new { Message = "Invalid credentials" });

            var jwt = GenerateJwt(user);

            return Ok(new
            {
                Token = jwt,
                User = new
                {
                    Id = user.Id,
                    Name = user.Name,
                    Role = user.Role?.Name
                }
            });
        }

        [HttpGet("me")]
        public async Task<IActionResult> GetProfile()
        {
            if (!User.Identity?.IsAuthenticated ?? true)
                return Unauthorized();

            var idClaim = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (!int.TryParse(idClaim, out var id))
                return Unauthorized();

            var user = await _svc.GetByIdAsync(id);
            if (user == null)
                return NotFound();

            return Ok(user);
        }

        private string GenerateJwt(User user)
        {
            var jwtSection = _cfg.GetSection("Jwt");
            var key = Encoding.UTF8.GetBytes(jwtSection["Key"] ?? "");

            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                new Claim(ClaimTypes.Name, user.Name),
                new Claim(ClaimTypes.Role, user.Role?.Name ?? "")
            };

            var creds = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: jwtSection["Issuer"],
                audience: jwtSection["Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddMinutes(double.Parse(jwtSection["MinutesValid"] ?? "60")),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}
