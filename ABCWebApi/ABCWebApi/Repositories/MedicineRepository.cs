namespace ABCWebApi.Repository
{
    public class MedicineRepository
    {
        public MedicineRepository() { }

        public static List<Medicine> medicines = new List<Medicine>()
        {
            new Medicine(){ FullName = "Paracetamol", Brand = "Dolo", ExpiryDate = new DateOnly(2027, 04, 03), Notes = "heloooo hellooo", Price = 23.65, Quantity = 20},
            new Medicine(){ FullName = "xyz", Brand = "Mankind", ExpiryDate = new DateOnly(2026, 04, 03), Notes = "byee byee", Price = 50.00, Quantity = 10},
            new Medicine(){ FullName = "cita", Brand = "Bajaj", ExpiryDate = new DateOnly(2026, 09, 03), Notes = "hahahah hellooo", Price = 103.65, Quantity = 5}
        };
    }
}
