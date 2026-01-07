// Controllers/Api/LocationController.cs
using Microsoft.AspNetCore.Mvc;
using System.Net.Http.Json;

namespace WebApplication1.Controllers.Api
{
    [ApiController]
    [Route("api/[controller]")]
    public class LocationController : ControllerBase
    {
        private readonly HttpClient _http;

        public LocationController(IHttpClientFactory httpFactory)
        {
            _http = httpFactory.CreateClient();
        }

        // GET: api/location/pincode/600001
        [HttpGet("pincode/{pincode}")]
        public async Task<IActionResult> GetByPincode(string pincode)
        {
            if (string.IsNullOrWhiteSpace(pincode) || pincode.Length != 6)
                return BadRequest("Invalid pincode");

            // Public India postal API (for demo)
            var url = $"https://api.postalpincode.in/pincode/{pincode}";
            var result = await _http.GetFromJsonAsync<List<PostOfficeResponse>>(url);

            var first = result?.FirstOrDefault();
            if (first == null || first.Status != "Success" || first.PostOffice == null || first.PostOffice.Count == 0)
                return NotFound("Pincode not found");

            var po = first.PostOffice[0];

            return Ok(new
            {
                city = po.District,
                state = po.State,
                country = "India"
            });
        }

        public class PostOfficeResponse
        {
            public string Status { get; set; } = "";
            public List<PostOfficeItem>? PostOffice { get; set; }
        }

        public class PostOfficeItem
        {
            public string Name { get; set; } = "";
            public string District { get; set; } = "";
            public string State { get; set; } = "";
        }
    }
}
