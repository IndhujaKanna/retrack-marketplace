using Microsoft.EntityFrameworkCore;
using WebApplication1.Models;

namespace WebApplication1.Data
{
    public class ReTrackDbContext : DbContext
    {
        public ReTrackDbContext(DbContextOptions<ReTrackDbContext> opts) : base(opts) { }

        public DbSet<Role> Roles => Set<Role>();
        public DbSet<User> Users => Set<User>();
        public DbSet<Product> Products => Set<Product>();
        public DbSet<ProductImage> ProductImages => Set<ProductImage>();
        public DbSet<Registration> Registrations => Set<Registration>();
        public DbSet<Order> Orders => Set<Order>();

        public DbSet<ShippingAddress> ShippingAddresses { get; set; } = null!;


        // ADD THIS LINE
        public DbSet<BagItem> BagItems => Set<BagItem>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<Role>().HasData(
                new Role { Id = 1, Name = "Admin" },
                new Role { Id = 2, Name = "Agent" },
                new Role { Id = 3, Name = "Warehouse" },
                new Role { Id = 4, Name = "QC" }
            );
            modelBuilder.Entity<User>().HasIndex(u => u.Email).IsUnique(false);
            modelBuilder.Entity<User>().Property(u => u.Phone).HasMaxLength(50);
      

            // Existing code...
            //modelBuilder.Entity<Role>().HasData(...);

            // ADD THESE LINES TO FIX DECIMAL WARNINGS
            modelBuilder.Entity<Product>()
                .Property(p => p.Price)
                .HasColumnType("decimal(18,2)");

            modelBuilder.Entity<Product>()
                .Property(p => p.Mrp)
                .HasColumnType("decimal(18,2)");

            modelBuilder.Entity<Order>()
                .Property(o => o.Total)
                .HasColumnType("decimal(18,2)");
        
        }
    }
}