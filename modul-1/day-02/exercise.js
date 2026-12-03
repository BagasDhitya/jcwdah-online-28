// ==========================================
// 1. Cek Bilangan Ganjil atau Genap
// ==========================================
// Input
const numOddEven = 25;

// Process
let oddEvenResult = "";
if (numOddEven % 2 === 0) {
    oddEvenResult = `${numOddEven} -> even number`;
} else {
    oddEvenResult = `${numOddEven} -> odd number`;
}

// Output
console.log(oddEvenResult);


// ==========================================
// 2. Cek Bilangan Prima
// ==========================================
// Input
const numPrime = 7;

// Process
let isPrime = true;
if (numPrime <= 1) {
    isPrime = false; // Angka <= 1 bukan bilangan prima
} else {
    // Cek pembagi dari 2 sampai akar kuadrat angka
    for (let i = 2; i * i <= numPrime; i++) {
        if (numPrime % i === 0) {
            isPrime = false;
            break;
        }
    }
}

let primeResult = "";
if (isPrime) {
    primeResult = `${numPrime} is a prime number`;
} else {
    primeResult = `${numPrime} is not a prime number`;
}

// Output
console.log(primeResult);


// ==========================================
// 3. Jumlah Bilangan 1 sampai N
// ==========================================
// Input
const nSum = 5;

// Process
let totalSum = 0;
let sumSteps = "";
for (let i = 1; i <= nSum; i++) {
    totalSum += i; // Akumulasi nilai i
    if (i === 1) {
        sumSteps += `${i}`;
    } else {
        sumSteps += ` + ${i}`;
    }
}

// Output
console.log(`${nSum} -> ${sumSteps} = ${totalSum}`);


// ==========================================
// 4. Faktorial dari Sebuah Bilangan
// ==========================================
// Input
const numFactorial = 4;

// Process
let factorialValue = 1;
let factorialSteps = "";
for (let i = numFactorial; i >= 1; i--) {
    factorialValue *= i; // Kalikan menurun dari N ke 1
    if (i === numFactorial) {
        factorialSteps += `${i}`;
    } else {
        factorialSteps += ` x ${i}`;
    }
}

// Output
console.log(`${numFactorial}! -> ${factorialSteps} = ${factorialValue}`);


// ==========================================
// 5. Deret Fibonacci ke-N (0, 1, 1, 2, 3, ...)
// ==========================================
// Input
const nFib = 15;

// Process
let prevFib = 0;
let currFib = 1;
let fibAtN = 0;

if (nFib === 0) {
    fibAtN = 0;
} else if (nFib === 1) {
    fibAtN = 1;
} else {
    // Geser dua nilai sebelumnya hingga mencapai indeks ke-N
    for (let i = 2; i <= nFib; i++) {
        const nextFib = prevFib + currFib;
        prevFib = currFib;
        currFib = nextFib;
    }
    fibAtN = currFib;
}

// Output
console.log(`${nFib} -> ${fibAtN}`);