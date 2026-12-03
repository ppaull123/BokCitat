using Bokcitat.Api.Dto;
using Bokcitat.Api.Models;
using Bokcitat.Api.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;

namespace Bokcitat.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly IConfiguration _config;

    public AuthController(AppDbContext context, IConfiguration config)
    {
        _context = context;
        _config = config;
    }

    [HttpPost("register")]
    public async Task<ActionResult> Register(AuthRequest request)
    {
        var username = request.Username.Trim().ToLowerInvariant();

        if (await _context.Users.AnyAsync(u => u.Username == username))
        {
            return Conflict("Användarnamnet är redan taget.");
        }

        var user = new User
        {
            Username = username
        };

        var hasher = new PasswordHasher<User>();
        user.PasswordHash = hasher.HashPassword(user, request.Password);

        _context.Users.Add(user);
        await _context.SaveChangesAsync();

        var startQuotes = new List<Quote>
        {
            new Quote { Text = "En läsare lever tusen liv innan han dör. Den som aldrig läser lever bara ett.", Author = "George R.R. Martin", UserId = user.Id },
            new Quote { Text = "Livet är som att cykla. För att hålla balansen måste du fortsätta framåt.", Author = "Albert Einstein", UserId = user.Id },
            new Quote { Text = "Mörker kan inte driva ut mörker, bara ljus kan göra det. Hat kan inte driva ut hat, bara kärlek kan göra det.", Author = "Martin Luther King Jr.", UserId = user.Id },
            new Quote { Text = "Utbildning är det mäktigaste vapnet du kan använda för att förändra världen.", Author = "Nelson Mandela", UserId = user.Id },
            new Quote { Text = "Du måste vara den förändring du vill se i världen.", Author = "Mahatma Gandhi", UserId = user.Id }
        };

        _context.Quotes.AddRange(startQuotes);
        await _context.SaveChangesAsync();

        return Ok();
    }

    [HttpPost("login")]
    public async Task<ActionResult> Login(AuthRequest request)
    {
        var username = request.Username.Trim().ToLowerInvariant();
        var user = await _context.Users.FirstOrDefaultAsync(u => u.Username == username);
        if (user == null)
        {
            return Unauthorized("Felaktigt användarnamn eller lösenord.");
        }
        var hasher = new PasswordHasher<User>();
        var result = hasher.VerifyHashedPassword(user, user.PasswordHash, request.Password);
        if (result == PasswordVerificationResult.Failed)
        {
            return Unauthorized("Felaktigt användarnamn eller lösenord.");
        }
        return Ok(new { token = CreateToken(user), username = user.Username });

    }

    private String CreateToken(User user)
    {
        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Name, user.Username)
        };

        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]!));
        var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var token = new JwtSecurityToken(
                issuer: _config["Jwt:Issuer"],
                audience: _config["Jwt:Audience"],
                claims: claims,
                expires: DateTime.UtcNow.AddHours(2),
                signingCredentials: credentials
        );
        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}