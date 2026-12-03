using Microsoft.EntityFrameworkCore;
using Bokcitat.Api.Models;

namespace Bokcitat.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }
    
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>()
            .HasIndex(u => u.Username)
            .IsUnique();
    }

    public DbSet<Book> Books { get; set; }
    public DbSet<User> Users { get; set; }

    public DbSet<Quote> Quotes { get; set; }

}