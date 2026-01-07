// Controllers/Api/AddressController.cs
using Microsoft.AspNetCore.Mvc;
using WebApplication1.Data;
using WebApplication1.Models;

namespace WebApplication1.Controllers.Api
{
    [ApiController]
    [Route("api/[controller]")]
    public class AddressController : ControllerBase
    {
        private readonly ReTrackDbContext _ctx;

        public AddressController(ReTrackDbContext ctx)
        {
            _ctx = ctx;
        }

        // POST: api/address
        [HttpPost]
        public async Task<ActionResult<object>> CreateAddress([FromBody] ShippingAddress dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            _ctx.ShippingAddresses.Add(dto);
            await _ctx.SaveChangesAsync();

            return Ok(new { addressId = dto.Id });
        }
    }
}
