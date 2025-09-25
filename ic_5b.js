// Esports Arena catalog (price per unit)
const products = [
  { id: 201, name: "Pro Mouse (wired)",   category: "gear",    price: 39.99 },
  { id: 202, name: "Team Jersey",         category: "apparel", price: 49.5  },
  { id: 203, name: "Energy Drink 6-pack", category: "snacks",  price: 12.0  },
  { id: 204, name: "Arena Day Pass",      category: "access",  price: 15.0  },
  { id: 205, name: "Switchable Keycaps",  category: "gear",    price: 19.0  }
];

// Example cart (product & quantity)
const cart = [
  { productId: 202, qty: 1 },
  { productId: 203, qty: 2 },
  { productId: 204, qty: 1 },
  { productId: 205, qty: 1 }
];

// Try: "regular", "student", "member", or "vip"
const customerType = "member";

// Task 1
function getCatDis(category) {
switch (category) {
    case "gear":
        return .10
        break;
    case "apparel":
        return .15
        break;
    case "snacks":
         return .008
        break;
    case "access":
        return .05
        break;
     default:
        return 0
        break;
}
}
console.log(getCatDis("gear"))

// Task 2
function priceAfterCategoryDiscount(product) {
    let rate = getCatDis(product.category)
    return product.price * (1-rate)
}

console.log(priceAfterCategoryDiscount(products[1]))

// Task 3

function findProductById(id) {
for (let p of products) {
    if (p.id === id)
        return products.find(p => p.id === id);
}
    
    return null;
} 

console.log(findProductById(products[0]))

// Task 4

function lineItemTotal(cartItem) {
    const product = findProductById(cartItem.id)

if (cartItem.qty <= 0) {
    return 0;
}
const disUnitPrice = priceAfterCategoryDiscount(product)
return cartItem.qty * disUnitPrice

}