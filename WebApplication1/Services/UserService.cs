using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using System;
using WebApplication1.Data;
using WebApplication1.DTOs;
using WebApplication1.Models;
using WebApplication1.Services;

namespace WebApplication1.Services
{
    public class UserService : IUserService
    {
        private readonly ReTrackDbContext _db;
        private readonly PasswordHasher<User> _hasher = new();

        public UserService(ReTrackDbContext db) { _db = db; }

        public async Task<User> CreateUserAsync(CreateUserDto dto)
        {
            var role = await _db.Roles.FirstOrDefaultAsync(r => r.Name == dto.Role) ??
                       await _db.Roles.FirstOrDefaultAsync();

            var user = new User
            {
                Name = dto.Name,
                Email = dto.Email,
                Phone = dto.Phone,
                RoleId = role?.Id ?? 2,
                Dob = dto.Dob,
                Address = dto.Address
            };

            if (!string.IsNullOrEmpty(dto.Password))
            {
                user.PasswordHash = _hasher.HashPassword(user, dto.Password);
            }

            _db.Users.Add(user);
            await _db.SaveChangesAsync();
            return user;
        }

        public async Task<User?> AuthenticateAsync(string identifier, string password)
        {
            var user = await _db.Users.Include(u => u.Role)
                .FirstOrDefaultAsync(u => (u.Email != null && u.Email == identifier) || (u.Phone != null && u.Phone == identifier));

            if (user == null) return null;
            if (string.IsNullOrEmpty(user.PasswordHash)) return null;
            var res = _hasher.VerifyHashedPassword(user, user.PasswordHash, password);
            return res == PasswordVerificationResult.Success || res == PasswordVerificationResult.SuccessRehashNeeded ? user : null;
        }

        public Task<User?> GetByIdAsync(int id) => _db.Users.Include(u => u.Role).FirstOrDefaultAsync(u => u.Id == id);
    }
}

