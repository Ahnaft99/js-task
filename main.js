let marks = [78, 45, 90, 32, 67]

let total = 0

for (let i = 0; i < marks.length; i++) {
    total = total + marks[i]
}

let average = total / marks.length
console.log("total marks:",total)
console.log("Average marks:",average)

if (average >= 80) {
    console.log("excellent marks")
} else if (average >= 60) {
    console.log("good marks")
} else if (average >= 40) {
    console.log("finally pass")
} else {
    console.log("fail")
}

function findHighestMark(marksArray) {
    let highest = marksArray[0]

    for (let i = 1; i < marksArray.length; i++) {
        if (marksArray[i] > highest) {
            highest = marksArray[i]
        }
    }

    return highest
}

let highestMark = findHighestMark(marks)
console.log("highestMarks:",highestMark)


let studentName = "Rahim"
 let vowelCount = 0

 let vowels = "a,e,i,o,u,A,E,I,O,U"

 for(let i = 0; i < studentName.length; i++){
    if(vowels.includes(studentName[i])){
        vowelCount++;
    }
 }

console.log("Name:",studentName);
console.log("Vowel:",vowelCount);


console.log("---------------2nd question-----------------");


let prices = [1200, 450, 800, 300, 150]
let totalPrices = 0

for (let i = 0; i < prices.length; i++) {
    totalPrices = totalPrices + prices[i]
}

console.log("Total Prices:", totalPrices)

if (totalPrices >= 3000) {
    totalPrices = totalPrices - (totalPrices * 0.20)  
    console.log("discount 20% applied, final payable Amount:", totalPrices)
} else if (totalPrices >= 2000) {
    totalPrices = totalPrices - (totalPrices * 0.10)  
    console.log("discount 10% applied, final payable Amount:", totalPrices)
} else {
    console.log("No discount, total amount:", totalPrices)
}

function findLowestPrice(pricesArray) {
    let lowest = pricesArray[0]
     for (let i = 1; i < pricesArray.length; i++) {
        if (pricesArray[i] < lowest) {
            lowest = pricesArray[i]
        }
    }

    return lowest
}

let lowestPrices = findLowestPrice(prices)
console.log("lowestPrices:",lowestPrices)

let customerName = "Rezwana"
 let charCount = 0

for (let i = 0; i < customerName.length; i++) {
    charCount = charCount + 1
}

console.log("Customer Name:", customerName);
console.log("Character of Customer Name:", charCount);




 

