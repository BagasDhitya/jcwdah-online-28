// -- Luas persegi panjang 

let rectangleLength = 5
let rectangleWidth = 3

// menghitung luas dengan rumus panjang * lebar
let rectangleArea = rectangleLength * rectangleWidth

console.log(" -- Soal 1 : Luas Persegi Panjang -- ")
console.log("Luas : " + rectangleArea)

// -- Diameter, kelililng, dan luas lingkaran

let radius = 5
let pi = Math.PI

// menghitung diameter, keliling, dan luas lingkaran
let diameter = 2 * radius
let circumference = 2 * pi * radius
let circleArea = pi * radius * radius

// membulatkan desimal agar rapi seperti contoh output
let formattedCircumference = Number(circumference.toFixed(4))
let formattedCircleArea = Number(circleArea.toFixed(4))

console.log(" -- Soal 3 : Menghitung Diameter, Keliling, dan Luas Lingkaran -- ")
console.log("diameter = " + diameter + " circumference = " + formattedCircumference + " circle of area = " + formattedCircleArea)

// -- Konversi hari ke tahun, bulan, dan hari

let totalDays = 400 // untuk 366 days bisa diganti 400 nya

// mencari jumlah tahun penuh dan sisa harinya
let years = Math.floor(totalDays / 365)
let remainingDaysAfterYears = totalDays % 365

// mencari jumlah bulan penuh dari sisa hari dan sisa hari terakhir
let months = Math.floor(remainingDaysAfterYears / 30)
let days = remainingDaysAfterYears % 30

console.log(" -- Soal 5 : Menghitung Diameter, Keliling, dan Luas Lingkaran -- ")
console.log(`${totalDays} days → ${years} year, ${months} month, ${days} days`)

// -- Menghitung selisih dua tanggal dalam satuan hari

let date1 = new Date("2022-01-20T00:00:00Z")
let date2 = new Date("2022-01-22T00:00:00Z")

// menghitung selisih waktu dalam milidetik lalu ubah ke hari (1000 ms * 60 detik * 60 menit * 24 jam)
let millisecondsPerDay = 1000 * 60 * 60 * 24
let diffInDays = Math.abs(date1 - date2) / millisecondsPerDay

console.log(" -- Soal 6 : Menghitung Selisih Dua tanggal dalam Satuan Hari -- ")
console.log("Selisih hari : ", diffInDays)