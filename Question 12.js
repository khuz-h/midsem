//a
console.log("All Products Pricing:");
products.forEach (product => {
    console.log(' ${products.name}: {$products.price}')})

//b
let inStockProducts = products. filter(p => p.inStock);
console.log(inStockProducts);

//c
let electronics = products.filter(p =>
    p.tags.includes("electronic") || p.category === "Electronics ");
    console.log(electronics);

//d
let blender = products.find(p => p.name.toLowerCase() === "blender");
console.log(blender)
