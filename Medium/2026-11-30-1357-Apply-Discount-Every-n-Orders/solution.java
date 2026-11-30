import java.util.HashMap;
import java.util.Map;

class Cashier {
    private int n;
    private double discount;
    private int customerCount;
    private Map<Integer, Integer> productPriceMap;

    public Cashier(int n, int discount, int[] products, int[] prices) {
        this.n = n;
        this.discount = discount;
        this.customerCount = 0;
        productPriceMap = new HashMap<>();
        for (int i = 0; i < products.length; i++) {
            productPriceMap.put(products[i], prices[i]);
        }
    }

    public double getBill(int[] product, int[] amount) {
        customerCount++;
        double total = 0.0;

        for (int i = 0; i < product.length; i++) {
            total += productPriceMap.get(product[i]) * amount[i];
        }

        if (customerCount % n == 0) {
            total *= (100 - discount) / 100;
        }

        return total;
    }
}