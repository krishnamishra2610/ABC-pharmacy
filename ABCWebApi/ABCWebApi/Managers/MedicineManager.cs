using ABCWebApi.DTO;
using ABCWebApi.Interfaces;
using ABCWebApi.Repository;

namespace ABCWebApi.Managers
{
    public class MedicineManager: IMedicineManager
    {
        public MedicineManager() { }

        public List<MedicineDto>GetAllMedicine()
        {
            var medicines = MedicineRepository.medicines;
            return medicines.Select(m => MapMedicineToDto(m)).ToList();
        }

        public MedicineDto? GetAllMedicineByName(string name)
        {
            return MedicineRepository.medicines
                    .Where(med => med.FullName.Equals(name, StringComparison.OrdinalIgnoreCase))
                    .Select(med => MapMedicineToDto(med))
                    .FirstOrDefault();
        }

        private MedicineDto MapMedicineToDto(Medicine medicine)
        {
            return new MedicineDto() 
            {
                FullName = medicine.FullName,
                Brand = medicine.Brand,
                ExpiryDate = medicine.ExpiryDate,
                Price = medicine.Price,
                Quantity = medicine.Quantity
            };
        }
    }
}
