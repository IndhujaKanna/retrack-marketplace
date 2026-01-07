using WebApplication1.DTOs;
using WebApplication1.Models;

namespace WebApplication1.Services
{
    public interface IUserService
    {
        Task<User> CreateUserAsync(CreateUserDto dto);
        Task<User?> AuthenticateAsync(string identifier, string password);
        Task<User?> GetByIdAsync(int id);
    }
}
