namespace ABCWebApi.DTO
{
    public class MedicineDto
    {
        public string FullName { get; set; }
        public string Brand { get; set; }
        public DateOnly ExpiryDate { get; set; }
        public int Quantity { get; set; }
        public double Price { get; set; }
    }
}
