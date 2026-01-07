using System;
using WebApplication1.Services;

namespace WebApplication1.Services
{
    public class UploadService : IUploadService
    {
        private readonly IWebHostEnvironment _env;
        private readonly ILogger<UploadService> _logger;

        public UploadService(IWebHostEnvironment env, ILogger<UploadService> log)
        {
            _env = env;
            _logger = log;
        }

        public async Task<string> SaveFileAsync(IFormFile file, string subFolder = "misc")
        {
            if (file == null) throw new ArgumentNullException(nameof(file));
            var uploadsRoot = Path.Combine(_env.WebRootPath ?? "wwwroot", "uploads", subFolder);
            Directory.CreateDirectory(uploadsRoot);

            var ext = Path.GetExtension(file.FileName);
            var fileName = $"{Guid.NewGuid():N}{ext}";
            var filePath = Path.Combine(uploadsRoot, fileName);

            await using var stream = new FileStream(filePath, FileMode.Create);
            await file.CopyToAsync(stream);

            // return public url path
            var url = $"/uploads/{subFolder}/{fileName}";
            _logger.LogInformation("Saved file {File} => {Url}", filePath, url);
            return url;
        }
    }
}
