const products = [
  { id: 1, name: "Shirt", price: 20 },
  { id: 2, name: "Shoes", price: 50 }
]

const container = document.getElementById("products")

products.forEach(product => {
  const div = document.createElement("div")
  div.innerHTML = `
    <p>${product.name} - $${product.price}</p>
    <button>Add to Cart</button>
  `
  container.appendChild(div)
})
