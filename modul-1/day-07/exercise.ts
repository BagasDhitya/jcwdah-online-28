function generate(numRows: number) {
  // menampung seluruh baris Segitiga Pascal
  const triangle: number[][] = [];

  for (let rowIndex = 0; rowIndex < numRows; rowIndex++) {
    // membuat baris baru dengan panjang (rowIndex + 1) dan nilai awal 1
    const currentRow: number[] = [];

    for (let colIndex = 0; colIndex <= rowIndex; colIndex++) {
      // elemen paling kiri atau paling kanan harus 1
      if (colIndex === 0 || colIndex === rowIndex) {
        currentRow.push(1);
      } else {
        // mengambil baris di atasnya untuk menjumlahkan dua elemen terkait
        const prevRow: number[] = triangle[rowIndex - 1];
        const sumAbove: number = prevRow[colIndex - 1] + prevRow[colIndex];
        currentRow.push(sumAbove);
      }
    }

    // menambahkan baris yang sudah selesai ke hasil akhir
    triangle.push(currentRow);
  }

  return triangle;
}

// Example: numRows = 0
// Output: [[1], [1,1], [1,2,1], [1,3,3,1], [1,4,6,4,1]]

console.log("Test 1 (numRows = 5) : ", generate(5));
console.log("Test 2 (numRows = 1) : ", generate(1));
