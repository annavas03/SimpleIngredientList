using api.Models;
using Microsoft.AspNetCore.Mvc;

namespace api.Controllers
{

    [ApiController]
    [Route("api/[controller]")]
    public class IngredientsController : ControllerBase
    {
        private static List<Ingredient> _ingredients = new List<Ingredient>
        {
            new Ingredient { Id = 1, Name = "Tomato", Quantity = "2 pcs" },
            new Ingredient { Id = 2, Name = "Cheese", Quantity = "200 g" },
            new Ingredient { Id = 3, Name = "Basil", Quantity = "5 leaves" }
        };

        [HttpGet]
        public IActionResult GetIngredients()
        {
            return Ok(_ingredients);
        }

        [HttpPost]
        public IActionResult AddIngredient([FromBody] Ingredient ingredient)
        {
            if (ingredient == null || string.IsNullOrWhiteSpace(ingredient.Name))
            {
                return BadRequest("Невірні дані інгредієнта");
            }

            ingredient.Id = _ingredients.Count > 0 ? _ingredients.Max(i => i.Id) + 1 : 1;

            _ingredients.Add(ingredient);

            return CreatedAtAction(nameof(GetIngredients), new { id = ingredient.Id }, ingredient);
        }
    }
}
