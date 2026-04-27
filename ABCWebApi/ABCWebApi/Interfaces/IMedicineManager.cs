using ABCWebApi.DTO;

namespace ABCWebApi.Interfaces
{
    public interface IMedicineManager
    {
        List<MedicineDto> GetAllMedicine();
        MedicineDto? GetAllMedicineByName(string name);
    }
}
