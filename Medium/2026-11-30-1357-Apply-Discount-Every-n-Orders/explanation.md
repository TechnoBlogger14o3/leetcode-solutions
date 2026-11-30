# Apply Discount Every n Orders (Medium)

**Problem ID:** 1357  
**Date:** 2026-11-30  
**Link:** https://leetcode.com/problems/apply-discount-every-n-orders/

## Approach

To solve the problem of applying a discount every n orders in a cashier system, we can follow a structured approach:

### Main Idea:
The goal is to implement a `Cashier` class that calculates the total bill for customers while applying a discount to every n-th customer. The discount is a percentage off the subtotal calculated from the products purchased.

### Approach:
1. **Initialization**:
   - Store the values of `n`, `discount`, `products`, and `prices` during the initialization of the `Cashier` object.
   - Use a dictionary to map product IDs to their respective prices for O(1) lookup time.

2. **Bill Calculation**:
   - For each call to `getBill`, calculate the subtotal by iterating through the `product` and `amount` arrays. Multiply the quantity of each product by its price (using the dictionary) and sum these values to get the subtotal.
   - Keep track of the number of calls to `getBill` to determine if the current customer is eligible for a discount. This can be done using a simple counter.

3. **Discount Application**:
   - If the current call is the n-th customer (i.e., the counter is a multiple of n), apply the discount to the subtotal using the formula:
     \[
     \text{final bill} = \text{subtotal} \times \left( \frac{100 - \text{discount}}{100} \right)
     \]
   - Otherwise, the final bill is simply the subtotal.

4. **Return the Result**:
   - Return the computed final bill, ensuring that the result is formatted to meet the precision requirements.

### Data Structures:
- A dictionary (hash map) for product prices allows efficient lookup.
- A simple integer counter to track the number of customers served.

### Complexity:
- **Time Complexity**: O(m) for each `getBill` call, where m is the number of products in the current bill. This is due to the need to iterate through the product and amount arrays.
- **Space Complexity**: O(p), where p is the number of unique products, for storing the product-price mappings.

This approach is efficient and straightforward, leveraging basic data structures and arithmetic operations to achieve the desired functionality.
