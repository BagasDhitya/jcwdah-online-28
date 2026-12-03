// -- Conditional Statement (IF) --

// Case: Mengecek Suhu Tubuh Pegawai
// eksekusi conditional statement dilihat berdasarkan kondisi yang ditetapkan pada baris if

let employeeTemperature = 38
let thresholdTemperature = 37

if(employeeTemperature > thresholdTemperature){
    console.log("WARNING: Suhu tubuh pegawai melebihi ambang batas, perlu dilakukan observasi selama 7 hari")
}

// -- Conditional Statement (DOUBLE IF) --

// Case: Pengecekan Bandara Internasional
// untuk masuk ke boarding, harus melalui dua pengecekan: cek KTP, dan Paspor

let isPassport = true
let isIDCard = false

// jika ada double statement seperti dibawah, semuanya akan bergantung dengan statement paling atas
// jika statement paling atas bernilai false, maka semua statement dibawah tidak akan pernah dijalankan

if(isIDCard){
    if(isPassport){
        console.log("ACCESS GRANTED: Anda diperbolehkan masuk ke ruangan boarding")
    }
}

// -- Conditional Statement (IF - ELSE)

// Case: Mengecek Saldo Dompet Digital (cukup atau tidak) Untuk Beli Kopi
// akan dua status: APPROVE dan INSUFFICIENT

const walletBalance = 18000
const coffePrice = 25000
let paymentStatus = ""

// melihat kondisi lapangan: apakah 18000 itu lebih besar atau sama dengan 25000?
if(walletBalance >= coffePrice){
    paymentStatus = "Payment Approved"
} else {
    paymentStatus = "Insufficient Balance"
}

console.log("Payment Status: ", paymentStatus)

// -- Conditional Statement (ELSE - IF)

// Case: Menentukan Saran Pakaian Berdasarkan Kondisi Cuaca
// akan ada beberapa cuaca: heavy_rain, drizzle, sunny

const weatherCondition = "drizzle"
let outfitSuggestion = ""

if(weatherCondition === "heavy_rain"){
    outfitSuggestion = "Wear a raincoat and boots"
} else if (weatherCondition === "drizzle"){
    outfitSuggestion = "Bring an umbrella"
} else if (weatherCondition === "sunny"){
    outfitSuggestion = "Wear light cotton clothes"
} else {
    outfitSuggestion = "Check weather forecast again"
}

console.log("Outfit Suggestion: ", outfitSuggestion)

// -- Conditional Statement (SWITCH - CASE)

// Case: Menentukan Jadwal Pekerjaan Rumah Harian
// akan ada 3 hari: Monday, Tuesday, Wednesday

const dayName = "Friday"
let choreAssignment = ""

// cocokkan nilai dayName secara langsung
switch(dayName){
    case "Monday":
        choreAssignment = "Sweep and mop the living room"
        break // break -> untuk menghentikan program apabila statement terpenuhi
    case "Tuesday":
        choreAssignment = "Clean the kitchen and take out trash"
        break
    case "Wednesday":
        choreAssignment = "Wash bedsheets and towels"
        break
    default:
        choreAssignment = "Free day"
}

console.log("Today's chore: ", choreAssignment)

// -- Conditional Statement (LOGICAL OPERATOR)

// && (AND) -> bernilai true jika kedua statement bernilai true
// || (OR) -> bernilai true jika salah satu statement bernilai true
// ! (NOT) -> bernilai lawanan nya

// AND
// true + true = true
// true + false = false
// false + false = false

// OR
// true + true = true
// true + false = true
// false + false = false

// Case: Mengizinkan Anak Umur 17 Tahun Untuk Mengemudi (AND)

let age = 18
let isVerifiedLicense = false

if(age && isVerifiedLicense){
    console.log("Access Verified: Anda Diizinkan Untuk Mengemudi Mobil")
} else {
    console.log("Access Denied: Anda Tidak Diizinkan Untuk Mengemudi Mobil")
}

// Case: Pengecekan Username dan Password (OR)

// asumsinya sudah terdaftar akun sebagai berikut:
let userName = "admin"
let userPassword = "12345"

// "admin" === "admin" -> true (userName === userName)
// "12345" === "abc12345" -> false
if(userName === userName|| userPassword === "abc12345"){
    console.log("ACCESS GRANTED")
} else {
    console.log("ACCESS DENIED")
}

// -- Conditional Statement (TERNARY OPERATOR)
// untuk menyingkat if else statement supaya lebih ringkas
// tidak disarankan jika bercabang menggunakan else if

let examScore = 60
let result = examScore >= 70 ? "Passed Exam" : "Remidial"

console.log("Exam Result: ", result)

console.log(" ======= LOOPING STATEMENT ======= ")

// -- Looping For
// untuk melakukan perulangan (iterasi) yang sudah diketahui jumlahnya, misal menghitung anak tangga
// for selalu ada 3 bagian: awal, akhir, dan action

// ITERASI dibacakan menggunakan urutan index, bukan angka
// misal ada angka 3,9,7,1,2 -> indexnya 0,1,2,3,4

let start = 0
let end = 5

for(let i = start; i <= 5; i++){
    console.log(i)
}

console.log("------------------")

// Case: Menjumlahkan total angka berurutan dari 1 sampai 5 (1+2+3+4+5)

const targetLimit = 5
let totalSum = 0 // buat menampung hasil penjumlahan angka berurutan

for(let currentNumber = 1; currentNumber <= targetLimit; currentNumber++){
    totalSum = totalSum + currentNumber

    // iterasi pertama -> 0 = 0 + 1
    // iterasi kedua -> 1 = 1 + 2
    // iterasi ketiga -> 3 = 3 + 3
    // iterasi keempat -> 6 = 6 + 4
    // iterasi kelima -> 10 = 10 + 5
    // (tidak ada iterasi) -> 15 (ITERASI SELESAI)
}

console.log("Hasil Penjumlahan Angka Berurutan: ", totalSum)
console.log("------------------")

// -- Looping While
// untuk melakukan perulangan (iterasi) yang TIDAK DIKETAHUI jumlahnya, misal mematikan keran bak mandi saat mengisi air
// hanya akan berhenti jika KONDISI TERPENUHI

// Case: Mematikan Air Keran Ketika Sudah Hampir Mencapai Batas Ember

let bucketVolume = 15 // asumsinya bak mandi bervolume 15 liter
let waterVolume = 3 // mengisi air setiap 3 liter
let totalVolume = 0

while (totalVolume < bucketVolume){
    waterVolume = waterVolume + totalVolume
    totalVolume++

    // iterasi pertama -> 3 = 3 + 0
    // iterasi kedua -> 3 = 3 + 1
    // iterasi ketiga -> 4 = 4 + 2
    // iterasi keempat -> 6 = 6 + 3
    // iterasi kelima -> 9 = 9 + 4
    // iterasi keenam -> 13 = 13 + 5 --> udah nggak bisa karena mencapai batas iterasi bucketVolume

    // total volume = 0+1+2+3+4+5 -> 15
}

console.log("Final Volume: ", totalVolume)

console.log("------------------")

// -- Looping Do While
// untuk melakukan perulangan (iterasi) yang TIDAK DIKETAHUI jumlahnya
// jika kondisi tidak terpenuhi, akan tetap dijalankan walaupun hanya 1x

// Case: Menghitung dari 1 sampai 5

let count = 5
let thresholdCount = 5

do {
    console.log("Still Counting with Do While...")
} while (count < thresholdCount)

// bandingkan dengan while biasa, while biasa tidak akan mencetak sekalipun

while (count < thresholdCount) {
    console.log("Still Counting with While")
}

console.log("------------------")

// -- Nested For
// ada perulangan di dalam perulangan

// case: memberikan daftar nomor meja dan pilihan paket menu
// array -> untuk menampung daftar meja dan paket makanan

const tableNumbers = ["Meja 1", "Meja 2"]
const foodPackages = ["Paket Ayam", "Paket Ikan"]
let orderSummary = ""

for (let tableIdx = 0; tableIdx < tableNumbers.length; tableIdx++){
    for(let packageIdx = 0; packageIdx < foodPackages.length; packageIdx++){
        orderSummary = orderSummary +  `${tableNumbers[tableIdx]} -> ${foodPackages[packageIdx]} \n`
    }
}

console.log(orderSummary)

console.log("------------------")

// -- Nested While

// case: pelayanan antrean per loker teller

const totalTellers = 2
const customerPerTeller = 3
let currentTeller = 1
let serviceLog = ""

while (currentTeller <= totalTellers){
    let currentCustomer = 1

    while (currentCustomer <= customerPerTeller){
        serviceLog = serviceLog + `Teller ${currentTeller} melayani Antrean ${currentCustomer} \n`
        currentCustomer++
    }

    currentTeller++
}

console.log(serviceLog)
