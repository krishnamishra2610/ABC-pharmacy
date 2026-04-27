using ABCWebApi.DTO;
using ABCWebApi.Interfaces;
using ABCWebApi.Managers;
using Microsoft.AspNetCore.Mvc;

namespace ABCWebApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MedicineController: ControllerBase
    {
        private readonly IMedicineManager _medicineManager;
        public MedicineController(IMedicineManager medicineManager) 
        {
            _medicineManager = medicineManager;
        }

        [HttpGet]
        [Route("GetAllMedicine")]
        public ActionResult<List<MedicineDto>> GetAllMedicine()
        {
            return Ok(_medicineManager.GetAllMedicine());
        }

        [HttpGet]
        [Route("GetMedicine/{name}")]
        public ActionResult<MedicineDto> GetMedicine(string name)
        {
            var medicine = _medicineManager.GetAllMedicineByName(name);
            if(medicine == null) return BadRequest($"Medicine with name : {name} not found");

            return Ok(medicine);
        }

    }
}
