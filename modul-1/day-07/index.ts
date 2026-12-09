// === Big O Notation O(1) Constant VS O(N) Linear

const queueMembers: string[] = [
  "Rina",
  "Budi",
  "Sari",
  "Dedi",
  "Tono",
  "Rudi",
  "Dodi",
];
const targetMember: string = "Dedi";

// ambil posisi terdepan selalu 1 langkah (O(1)) meski antrean makin panjang
const firstInLine: string = queueMembers[0];

// O(1) -> data input bertambah, waktu tetap konstan
// O(N) -> data input bertambah, waktu juga bertambah

// cari nama satu per satu dari depan, maksimal sebanyak jumlah orang(O(n))
let foundIndex: number = -1;
let checkedSteps: number = 0;

// menggunakan LINEAR SEARCH
for (let i = 0; i < queueMembers.length; i++) {
  checkedSteps++;
  if (queueMembers[i] === targetMember) {
    foundIndex = i;
  }
}

console.log("First in Line O(1): ", firstInLine);
console.log("Linear search O(n):", { foundIndex, checkedSteps });

console.log(" =============== ");

// === BINARY SEARCH
// menggunakan binary search harus punya input yang terurut
// kalo input tidak urut, maka akan gagal

const sortedPrices: number[] = [10, 20, 30, 40, 50, 60, 70, 80];
const wantedPrice: number = 60;

let low: number = 0;
let high: number = sortedPrices.length - 1;
let foundPriceIndex: number = -1; // menemukan target
let binaryChecks: number = 0; // berapa step yang dibutuhkan untuk looping

// belah dua rentang pencarian, data harus sudah dalam keadaan terurut
while (low <= high) {
  binaryChecks++;
  const mid: number = low + Math.floor((high - low) / 2);

  if (sortedPrices[mid] === wantedPrice) {
    foundPriceIndex = mid;
    break;
  } else if (sortedPrices[mid] < wantedPrice) {
    low = mid + 1; // low digeser ke kanan
  } else {
    high = mid - 1; // high digeser ke kiri
  }
}

console.log("Binary search result: ", { foundPriceIndex, binaryChecks });

console.log(" =============== ");

// === BUBBLE SORT
// salah satu teknik mengurutkan data dengan cara kita menukar tempat (swapped)

const rawScores: number[] = [65, 90, 50, 80, 70];
const bubbleSorted: number[] = [...rawScores];

for (let i = 0; i < bubbleSorted.length - 1; i++) {
  let swapped: boolean = false; // variabel pembantu untuk memutuskan posisi ditukar atau tidak

  for (let j = 0; j < bubbleSorted.length - 1 - i; j++) {
    if (bubbleSorted[j] > bubbleSorted[j + 1]) {
      const temp: number = bubbleSorted[j];
      bubbleSorted[j] = bubbleSorted[j + 1];
      bubbleSorted[j + 1] = temp;
      swapped = true;
    }
  }

  if (!swapped) {
    break;
  }
}

console.log("Bubble sorted scores: ", bubbleSorted);

console.log(" =============== ");

// == Data Structure (STACK - LIFO)
// Stack merupakan salah satu jenis struktur data berbentuk LIFO (Last-In-First-Out)

interface StackBox {
  push(item: string): void;
  pop(): string | undefined;
  peek(): string | undefined;
}

class PlateStack implements StackBox {
  private data: string[] = [];

  push(item: string) {
    this.data.push(item);
  }

  pop() {
    return this.data.pop();
  }

  peek() {
    return this.data[this.data.length - 1];
  }
}

const plateStack = new PlateStack();

plateStack.push("Plate A");
plateStack.push("Plate B");
plateStack.push("Plate C");

// C
// B
// A

console.log("Piring paling atas sekarang: ", plateStack.peek());

plateStack.pop();
console.log(plateStack.peek());

console.log(" =============== ");

// == Data Structure (QUEUE - First-In-First-Out)
// Struktur data yang berbentuk seperti antrian, dimana yang datang pertama itulah yang dilayani

class FastQueue {
  private items: string[] = [];

  enqueue(customer: string) {
    this.items.push(customer);
  }

  dequeue() {
    this.items.shift();
  }

  printQueue() {
    return this.items;
  }
}

const fastQueue = new FastQueue();

fastQueue.enqueue("C1");
fastQueue.enqueue("C2");
fastQueue.enqueue("C3");

console.log("Antrean saat ini: ", fastQueue.printQueue());

fastQueue.dequeue();
console.log("C1 dilayani ...");
console.log("Sisa antrean saat ini: ", fastQueue.printQueue());

fastQueue.dequeue();
console.log("C2 dilayani");
console.log("Sisa antrean saat ini: ", fastQueue.printQueue());

console.log(" =============== ");

// === HASH MAP
// memberikan identitas terhadap suatu data

interface MemberInfo {
  name: string;
  tier: string;
}

const memberMap: Map<string, MemberInfo> = new Map<string, MemberInfo>();
// Map<kunci, data> = new Map<kunci, data>

memberMap.set("M-001", { name: "Budi", tier: "Gold" });
memberMap.set("M-002", { name: "Tono", tier: "Silver" });
memberMap.set("M-003", { name: "Sari", tier: "Bronze" });
memberMap.set("M-004", { name: "Budi", tier: "Platinum" });

// untuk ngecek apakah M-002 itu ada isinya atau enggak
console.log(memberMap.has("M-002"));
console.log(memberMap.has("M-009")); // false: karena M-009 tidak disetting sebagai identifier

// untuk ngecek isi dari M-001
console.log(memberMap.get("M-001"));

// jika ingin menghapus daftar identifier dari list
memberMap.delete("M-003");
console.log(memberMap.size);
