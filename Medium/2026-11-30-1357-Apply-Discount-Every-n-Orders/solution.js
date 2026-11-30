class Cashier {
    constructor(n, discount, products, prices) {
        this.n = n;
        this.discount = discount;
        this.products = new Map();
        for (let i = 0; i < products.length; i++) {
            this.products.set(products[i], prices[i]);
        }
        this.customerCount = 0;
    }

    getBill(product, amount) {
        let total = 0;
        for (let i = 0; i < product.length; i++) {
            total += this.products.get(product[i]) * amount[i];
        }
        this.customerCount++;
        if (this.customerCount % this.n === 0) {
            total *= (100 - this.discount) / 100;
        }
        return total;
    }
}