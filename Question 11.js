//A
let order = {
    orderId: "ORD-2025-00456",
    customer: {
        id: "CUST-1001",
        name: "Joe Doe",
        email:"joe.doe@gmail.com"
    },
    address: {
        street: "45 Independence Drive",
        city: "Lilongwe",
        country: "Malawi",
        postalCode: 265
    },
    items: [
        {productId: "P-001", name:"Wireless Mouse", quantity: 2, price: 7500},
        {productId: "P-002", name: "Mechanical Keyboard", quantity: 1, price: 25500}
    ],
    payment: {
        method: "Mobile Money",
        phone: 999123456,
        transactionId: "TXN-900123",
        success: true,
    },
    delivery:{
        method: "Courier",
        status: "In Transit",
        estimatedDelivery: "2025-08-10"
    },
    discountCodes: "NEWUSER10, FREESHIP",
    orderTotal: 40500,
    createdAt: "2025-0804T14:25:00Z",
    updatedAt: "2025-08-05T09:00:00Z", 
}
//B
order.items.push({productId: "P-009", name:"iPhone 16 Pro", quantity: 1, price: 4250000})
order.orderTotal += 4250000
order.payment.transactionId = "TXN-NEWID16"
//C
let json = JSON.stringify(order);
let jsObject = JSON.parse(json);
console.log(json)
console.log(jsObject)