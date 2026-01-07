namespace WebApplication1.Services
{
    public interface IUploadService
    {
        Task<string> SaveFileAsync(IFormFile file, string subFolder = "misc");
    }
}
