function calculateDiscount (price, customerType, isHoliday){
    if (price < 5000) return price;
    
    let discount = 0 

    switch (customerType){
        case "Regular":
        discount = 0.05;
        break;
        case "Member":
            discount = 0.1;
            break;
        case "VIP:":
        discount = 0.2;
        if (isHoliday) discount += 0.05;
        break;
    }
    return price - (price * discount);
}
console.log(calculateDiscount(10000, "VIP", true));
