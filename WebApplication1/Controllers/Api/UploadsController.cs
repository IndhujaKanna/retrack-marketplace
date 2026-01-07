using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using WebApplication1.DTOs;
using WebApplication1.Services;

namespace WebApplication1.Controllers.Api
{
    [Route("api/uploads")]
    [ApiController]
    public class UploadsController : ControllerBase
    {
        private readonly IUploadService _svc;

        public UploadsController(IUploadService svc) { _svc = svc; }

        [HttpPost]
        public async Task<IActionResult> Upload([FromForm] IFormFile file, [FromForm] string? folder)
        {
            if (file == null) return BadRequest("No file provided");
            var url = await _svc.SaveFileAsync(file, folder ?? "misc");
            return Ok(new UploadResultDto { Url = url });
        }
    }
}
