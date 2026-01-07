using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Configuration;
using Razorpay.Api;
namespace WebApplication1.Controllers.Api
{
    [ApiController]
    [Route("api/[controller]")]
    public class PaymentsController : ControllerBase
    {
        private readonly IConfiguration _config;

        public PaymentsController(IConfiguration config)
        {
            _config = config;
        }

        // This endpoint uses ONLY Razorpay TEST keys from config.
        // As long as you keep test keys here, it will never charge real money.
        [HttpPost("create-order")]
        public IActionResult CreateOrder([FromBody] CreateOrderRequest req)
        {
            if (req.Amount <= 0)
            {
                return BadRequest("Amount must be greater than 0");
            }

            // 🔐 Test keys from appsettings.Development.json
            var keyId = _config["Razorpay:KeyId"];
            var keySecret = _config["Razorpay:KeySecret"];


            if (string.IsNullOrWhiteSpace(keyId) || string.IsNullOrWhiteSpace(keySecret))
            {
                throw new Exception("Razorpay keys are missing from configuration.");
            }

            Console.WriteLine($"KeyId (first 6): {keyId[..6]}"); // for debug only, then remove

            // Razorpay expects amount in paise
            int amountPaise = (int)(req.Amount * 100);

            var shortId = Guid.NewGuid().ToString("N")[..20]; // 20 chars

            var options = new Dictionary<string, object>
{
    { "amount", amountPaise },
    { "currency", "INR" },
    { "receipt", $"rcpt_{shortId}" }  // total < 40 chars
};

            // ✅ This client uses ONLY test keys, so it hits Razorpay Test Mode.
            var client = new RazorpayClient(keyId, keySecret);
            var order = client.Order.Create(options);

            return Ok(new
            {
                orderId = order["id"].ToString(),
                amount = req.Amount
            });
        }

        public class CreateOrderRequest
        {
            public decimal Amount { get; set; }
        }
    }

}
