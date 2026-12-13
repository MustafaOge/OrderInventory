using Microsoft.AspNetCore.Mvc;
using OrderInventory.Application.DTOs;
using OrderInventory.Application.Interfaces;

namespace OrderInventory.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OrderController(IOrderService orderService) : ControllerBase
    {


        [HttpPost("CreateOrder")]
        [ProducesResponseType<OrderCreatedDto>(StatusCodes.Status201Created)]
        public async Task<IActionResult> CreateOrder([FromBody] CreateOrderDto createOrderDto)
        {
            var id = await orderService.CreateAsync(createOrderDto);

            return CreatedAtAction(nameof(GetOrder), new { id }, new OrderCreatedDto(id));
        }

        [HttpPost("{id:int}/cancel")]
        public async Task<IActionResult> CancelOrder(int id, CancellationToken cancellationToken)
        {
            await orderService.CancelOrderAsync(id, cancellationToken);

            return NoContent();
        }

        [HttpGet("{id:int}")]
        public async Task<OrderDto> GetOrder(int id)
        {
            return await orderService.GetByIdAsync(id);
        }
    }
}
