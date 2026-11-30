using System.ComponentModel.DataAnnotations;

namespace Bokcitat.Api.Dto;

public class BookRequest
{
    [Required(ErrorMessage = "Du måste ange en titel.")]
    [MaxLength(200, ErrorMessage = "Titel får inte överstiga 200 tecken.")]
    public string Title { get; set; } = string.Empty;

    [Required(ErrorMessage = "Du måste ange en författare.")]
    [MaxLength(100, ErrorMessage = "Författare får inte överstiga 100 tecken.")]
    public string Author { get; set; } = string.Empty;

    [Required(ErrorMessage = "Publiceringsdatum är obligatoriskt.")]
    public DateOnly? PublicationDate { get; set; }
}