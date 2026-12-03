using System.ComponentModel.DataAnnotations;

namespace Bokcitat.Api.Dto;

public class QuoteRequest
{
    [Required(ErrorMessage = "Du måste ange ett citat.")]
    [MaxLength(500, ErrorMessage = "Citat får inte överstiga 500 tecken.")]
    public string Text { get; set; } = string.Empty;

    [Required(ErrorMessage = "Du måste ange en författare.")]
    [MaxLength(100, ErrorMessage = "Författarens namn får inte överstiga 100 tecken.")]
    public string Author { get; set; } = string.Empty;
}