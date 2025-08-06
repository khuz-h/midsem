function countNegatives (arr){
    let count = 0;
    for (let num of arr){
        if (num < 0) count++;
    }
    return count;
}
console.log(countNegatives([-7, 10, 5, 8, -2, 89, -909]))