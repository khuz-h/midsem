function calculateAverage(numbers){
    let total = 0;
    for (let num of numbers){
        total += num;
    }
    return total / numbers.length;
}
console.log(calculateAverage([10,20,30,40,50]))