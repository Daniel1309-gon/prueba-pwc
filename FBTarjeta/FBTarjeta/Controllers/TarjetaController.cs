using FBTarjeta.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace FBTarjeta.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TarjetaController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TarjetaController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/<TarjetaController>
        [HttpGet]
        public async Task<IActionResult> Get()
        {
            try
            {
                var listaTarjetas = await _context.TarjetasCredito.ToListAsync();
                return Ok(listaTarjetas);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Error al obtener las tarjetas de crédito: {ex.Message}");
            }
        }

        // GET api/<TarjetaController>/5
        [HttpGet("{id}")]
        public string Get(int id)
        {
            return "value";
        }

        // POST api/<TarjetaController>
        [HttpPost]
        public async Task<IActionResult> Post([FromBody] TarjetaCredito tarjeta)
        {
            try
            {
                _context.TarjetasCredito.Add(tarjeta);
                await _context.SaveChangesAsync();
                return Ok(tarjeta);
            } catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        // PUT api/<TarjetaController>/5
        [HttpPut("{id}")]
        public async Task<IActionResult> Put(int id, [FromBody] TarjetaCredito tarjetaEdit)
        {
            try
            {
                if (tarjetaEdit == null) return null;

                tarjetaEdit.Id = id;


                _context.TarjetasCredito.Update(tarjetaEdit);
                await _context.SaveChangesAsync();
                return Ok(tarjetaEdit);

            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        // DELETE api/<TarjetaController>/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                var tarjeta = await _context.TarjetasCredito.FindAsync(id);
                if (tarjeta == null) return NotFound();

                _context.TarjetasCredito.Remove(tarjeta);
                await _context.SaveChangesAsync();
                return Ok(new { message = "tarjeta eliminada con exito" });

            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}
