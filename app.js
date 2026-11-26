// Суммы чётных и нечётных чисел
function evenOddSum(numbers) {
    let evenSum = 0;
    let oddSum = 0;

    for (let i = 0; i < numbers.length; i++) {
        const number = numbers[i];

        if (number % 2 === 0) {
            evenSum += number;
        } else {
            oddSum += number;
        }
    }

    return [evenSum, oddSum];
}

// Цена покупки со скидкой
function getPrice(price, discountPercent) {
    const discountAmount = price * discountPercent / 100;

    return price - discountAmount;
}

// Разделение счёта
function splitBill(total, peopleCount) {
    const share = Math.floor(total / peopleCount);
    const remainder = total % peopleCount;
    const payments = [];

    for (let i = 0; i < peopleCount; i++) {
        payments.push(share);
    }

    payments[0] += remainder;

    return payments;
}

// Проверка 
console.log(evenOddSum([50, 60, 60, 45, 71])); // [170, 116]
console.log(getPrice(1000, 50)); // 500
console.log(getPrice(4000, 25)); // 3000
console.log(splitBill(100, 4));  // [25, 25, 25, 25]
console.log(splitBill(2500, 5)); // [500, 500, 500, 500, 500]
console.log(splitBill(1000, 3)); // [334, 333, 333]