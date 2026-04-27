namespace ABCWebApi
{
    public class Medicine
    {
        public string FullName { get; set; }
        public string Brand { get; set; }
        public string Notes { get; set; }
        public DateOnly ExpiryDate { get; set; }
        public int Quantity { get; set; }
        public double Price { get; set; }
    }
}
