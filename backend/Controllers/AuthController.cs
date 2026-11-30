using Bokcitat.Api.Dto;
using Bokcitat.Api.Models;
using Bokcitat.Api.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;

namespace Bokcitat.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _context;

    public AuthController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost("register")]
    public async Task<ActionResult> Register(AuthRequest request)
    {
        if (await _context.Users.AnyAsync(u => u.Username == request.Username))
        {
            return Conflict("Användarnamnet är redan taget.");
        }

        var user = new User
        {
            Username = request.Username,
        };

        var hasher = new PasswordHasher<User>();
        user.PasswordHash = hasher.HashPassword(user, request.Password);

        _context.Users.Add(user);
        await _context.SaveChangesAsync();

        return Ok();
    }
}