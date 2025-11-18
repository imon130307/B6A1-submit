const formatValue = (param: string | number | boolean) => {
  if (typeof param === "number") {
    const result = param * 10;
    return result;
  } else if (typeof param === "string") {
    const result = param.toUpperCase();
    return result;
  } else if (typeof param === "boolean") {
    const result = param ? false : true;
    return result;
  } else {
    return "Your input is Invalid";
  }
};
const result1 = formatValue("hello");
const result2 = formatValue(5);
const result3 = formatValue(true);






function getLength(value: string | any[]): number {
  if (typeof value === "string") {
    return value.length;
  } else if (Array.isArray(value)) {
    return value.length;
  } else {
    return 0;
  }
}
const Length1 = getLength("typescript");
const Length2 = getLength([2, 4, 5, 6, 7, 8, 9, 10, 20, 30, 40]);






class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails(): string {
    return `'Name: ${this.name}, Age: ${this.age}'`;
  }
}

const person1 = new Person("John Doe", 30);
const person2 = new Person("Alice", 25);







type Item = {
  title: string;
  rating: number;
};

function filterByRating(items: Item[]): Item[] {
  return items.filter(item => item.rating >= 4);
}

const books = [
  { title: "Book A", rating: 4.5 },
  { title: "Book B", rating: 3.2 },
  { title: "Book C", rating: 5.0 },
];







type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

function filterActiveUsers(users: User[]): User[] {
  return users.filter((user) => user.isActive === true);
}

const users = [
  { id: 1, name: "Rakib", email: "rakib@example.com", isActive: true },
  { id: 2, name: "Asha", email: "asha@example.com", isActive: false },
  { id: 3, name: "Rumi", email: "rumi@example.com", isActive: true },
];







interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}
const myBook: Book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  publishedYear: 1925,
  isAvailable: true,
};
function printBookDetails(book: Book): void {
  const availability = book.isAvailable ? "Yes" : "No";
  console.log(
    `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availability}`
  );
}
printBookDetails(myBook);






function getUniqueValues<T extends string | number>(
  arr1: T[],
  arr2: T[]
): T[] {
  const combined = arr1.concat(arr2); 
  const unique: T[] = [];

  for (let i = 0; i < combined.length; i++) {
    if (!unique.includes(combined[i])) {
      unique.push(combined[i]);
    }
  }

  return unique;
}

const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];








interface Product {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
}

function calculateTotalPrice(products: Product[]): number {
  if (products.length === 0) {
    return 0;
  }

  const totalPrice = products.reduce((total, product) => {
    let cost = product.price * product.quantity;

    if (product.discount !== undefined) {
      const discountAmount = (cost * product.discount) / 100;
      cost = cost - discountAmount;
    }

    return total + cost;
  }, 0);
  return totalPrice;
}

const products = [
  { name: "Pen", price: 10, quantity: 2 },
  { name: "Notebook", price: 25, quantity: 3, discount: 10 },
  { name: "Bag", price: 50, quantity: 1, discount: 20 },
];
