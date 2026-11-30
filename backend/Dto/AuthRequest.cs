using System.ComponentModel.DataAnnotations;

namespace Bokcitat.Api.Dto;

public class AuthRequest
{
    [Required(ErrorMessage = "Du måste ange ett användarnamn.")]
    [MaxLength(50, ErrorMessage = "Användarnamn får inte överstiga 50 tecken.")]
    public string Username { get; set; } = string.Empty;

    [Required(ErrorMessage = "Du måste ange ett lösenord.")]
    [MinLength(6, ErrorMessage = "Lösenord måste vara minst 6 tecken.")]
    public string Password { get; set; } = string.Empty;
}