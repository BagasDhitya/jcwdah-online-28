// === Basic Object

const coffeShop: {
  name: string;
  city?: string;
  isOpen: boolean;
  rating?: number;
} = {
  name: "Kopi Senja",
  city: "Jakarta",
  isOpen: true,
};

console.log("Coffe shop information: ", coffeShop);

// menambahkan properti baru
coffeShop.rating = 4.8;
coffeShop.isOpen = false;

console.log("Coffe shop [updated] information: ", coffeShop);

// menghapus properti opsional (city)
delete coffeShop.city;
console.log("Coffe shop [after deleted city] information: ", coffeShop);

// === Access Object
const memberProfile: { fullName: string; plan: string } = {
  fullName: "Budi",
  plan: "Starter",
};

// mengakses menggunakan dot .
console.log("Full Name: ", memberProfile.fullName);
// mengakses menggunakan index -> harus menunjuk propertiesnya menggunakan index array
console.log("Plan: ", memberProfile["plan"]);

// update Plan Starter -> Premium (tinggal menunjuk properties untuk melakukan perubahan nilai)
memberProfile.plan = "Premium";
console.log("After subscribe: ", {
  name: memberProfile.fullName,
  plan: memberProfile.plan,
});

// === Access Object [Safe Mode - Optional Chaining (?)]
// Optional chaining -> untuk memastikan apa yang diakses ada nilainya, jika tidak ada akan dikembalikan undefined

const customerOrder: {
  id: string;
  name: string;
  address: { street: string; zipCode?: string | undefined };
} = {
  id: "ORD-123",
  name: "Budi",
  address: {
    street: "Jalan Merah Putih",
  },
};

console.log("Mengambil data zip code: ", customerOrder.address?.zipCode); // optional chaining

// === IMMUTABLE & MUTABLE
// Immutable -> data di dalam variabel tidak dapat diubah (berlaku untuk data primitive)

let basePrice: number = 50000; // immutable: nilai ori tidak bisa diubah
let copiedPrice: number = basePrice;

copiedPrice = 75000;

console.log(
  "Original Base Price: ",
  basePrice,
  " | Copied Price: ",
  copiedPrice,
);

// Mutable -> data di dalam variabel bisa berubah, ketika kita copy akan mempengaruhi objek aslinya
const teamConfig: { theme: string; maxMembers: number } = {
  theme: "light",
  maxMembers: 5,
};
const sharedConfigRef: { theme: string; maxMembers: number } = teamConfig;

sharedConfigRef.theme = "dark";
teamConfig.maxMembers = 10;

console.log("Team Config: ", teamConfig, " | Shared Config: ", sharedConfigRef);

// === THIS REFERENCE
// this -> untuk menunjuk properti yang ada di dalam objek itu sendiri
// this biasanya digunakan ketika ada function di dalam object

const walletAccount: {
  owner: string;
  balance: number;
  formatSummary: () => string;
} = {
  owner: "Budi",
  balance: 3000000,
  formatSummary(): string {
    return `${this.owner} has IDR ${this.balance}`;
  },
};

console.log("Wallet Summary: ", walletAccount.formatSummary());

// === DESTRUCTURING ASSIGNMENT & SPREAD OPERATOR
// mengambil properties dengan {}
// menyalin properties dengan ...

const bookItem: { title: string; author: string; price: number } = {
  title: "Clean Habits",
  author: "Adit",
  price: 150000,
};
const copiedBookItem: { title: string; author: string; price: number } = {
  ...bookItem,
};

const { title, author } = bookItem;
console.log("Book information: ", { judul: title, penulis: author });
console.log("Copied book from Book item: ", copiedBookItem);

copiedBookItem.author = "Budi";
console.log("[Updated] Original book information: ", bookItem);

// === INTERFACE TYPESCRIPT
// untuk mendefinisikan kebutuhan properties di dalam object
// types bisa digunakan juga di dalam interfaces

type ProductStatus = "Deal" | "Reject";

interface ProductContract {
  id: number;
  name: string;
  price: number;
  status?: ProductStatus;
}

// cara sebelumnya:
// const sampleProduct: {id: number, name: string, price: number} = {
//   id: 1,
//   name: "Notebook",
//   price: 25000,
// };

// gunakan turunan interface biar lebih ringkas
// turunan interface bisa dipakai berulang kali

const sampleProductOne: ProductContract = {
  id: 1,
  name: "Notebook",
  price: 25000,
  status: "Deal",
};

const sampleProductTwo: ProductContract = {
  id: 2,
  name: "Office Tools",
  price: 150000,
  status: "Reject",
};

console.log("Product Summary: ", {
  name: sampleProductOne.name,
  price: sampleProductOne.price,
});

console.log(" ====================== CLASS ====================");

// === CLASS
// merupakan sebuah template yang terdiri dari beberapa properties dan method
class Motorbike {
  starter() {
    return "Motorbike starting ...";
  }
  honk() {
    return "Teeeeen ...";
  }
}

const motorbike = new Motorbike(); // menggunakan variabel lalu memanggil class induknya dengan sebutan "new"

console.log(motorbike.starter());
console.log(motorbike.honk());

// -- constructor -> parameter yang diberikan terhadap suatu Class
class UserProfile {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  greeting() {
    return `Hi, my name is ${this.name} and I ${this.age} years old. Nice to meet you!`;
  }
}

const userOne = new UserProfile("John Doe", 25);
const userTwo = new UserProfile("Bob Smith", 30);

console.log(userOne.greeting());
console.log(userTwo.greeting());

// -- encapsulation -> menyembunyikan atau membuka properti yang ada di dalam Class
// properti yang diprivate hanya bisa diakses jika ada method yang memanggilnya

class BankVault {
  private balance: number;
  public userName: string;

  constructor(initialBalance: number, userName: string) {
    this.balance = initialBalance;
    this.userName = userName;
  }

  deposit(amount: number) {
    // menolak nominal yang tidak valid, misalkan negatif (-1,-2)
    if (amount > 0) {
      this.balance = this.balance + amount;
    }
  }

  infoBalance() {
    return this.balance;
  }
}

const vault = new BankVault(100000, "John Doe");
vault.deposit(500000);

// jika kita memaksa untuk akses balance, maka akan ditolak karena sudah dilabeli private
// console.log("Trying to access balance directly: ", vault.balance) // Property 'balance' is private and only accessible within class 'BankVault'.ts(2341)

console.log("Trying to access userName directly: ", vault.userName);
console.log("Vault balance: ", vault.infoBalance());

// -- setter & getter
// setter: fungsinya untuk menetapkan nilai
// getter: fungsinya untuk mengambil nilai yang sudah ditetapkan

class StudentAccount {
  private _points: number;
  public _userName: string;

  constructor(initialPoints: number, userName: string) {
    this._points = initialPoints;
    this._userName = userName;
  }

  get points() {
    return this._points;
  }

  set points(newPoints: number) {
    // Setter akan mengontrol perubahan poin
    if (newPoints > 0) {
      this._points = newPoints;
    }
  }

  get userName() {
    return this._userName;
  }

  set userName(name: string) {
    this._userName = name;
  }
}

const studentAcc = new StudentAccount(50, "John doe");
studentAcc.points = 85;

console.log("Student points: ", studentAcc.points);
console.log("Student name: ", studentAcc.userName);

// -- inheritance: mewariskan sifat induk Class (parent Class) ke anak Class (child Class)
// Employee bisa terdiri dari Engineer, Designer, Finance

class Employee {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  work() {
    return `${this.name} is working on general tasks`;
  }
}

class Engineer extends Employee {
  tool: string;
  // kita tidak perlu mendefinisikan properti name kalo sudah melakukan inheritance

  constructor(name: string, tool: string) {
    // super wajib dipanggil sebelum memakai this di subclass
    // super berguna untuk menarik properti yang ada di parent Class
    // NOTES: kenapa tidak pake this? karena this tidak bisa memanggil properti di luar Classnya sendiri

    super(name);
    this.tool = tool;
  }

  // override seperti super, dia akan menarik method work() dari Employee
  override work() {
    return "Sprint planning ...";
  }
}

// Employee mewariskan sifatnya kepada para Designer dan Finance
class Designer extends Employee {}
class Finance extends Employee {}

const fullStackEngineer = new Engineer("Budi", "TypeScript");

console.log(
  "Inherited name & work: ",
  fullStackEngineer.name,
  " | ",
  fullStackEngineer.work(),
);
