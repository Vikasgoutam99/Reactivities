using Microsoft.EntityFrameworkCore;
using Domain;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;

namespace Persistence;

public class AppDbContext(DbContextOptions options) :IdentityDbContext<User>(options)
{
    public required DbSet<Activity> Activities { get; set; }

    //protected override void OnModelCreating(ModelBuilder modelBuilder)
    //{
    //    modelBuilder.Entity<Activity>()
    //        .Property(activity => activity.Date)
    //        .HasConversion(
    //            date => date,
    //            date => DateTime.SpecifyKind(date, DateTimeKind.Utc));
    //}
}
