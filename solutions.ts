//Problem-1
const filterEvenNumbers = (numbers: number[]): number[] => {
  return numbers.filter((num) => num % 2 === 0);
};
// Problem-2
const reverseString = (str: string): string => {
  return str.split("").reverse().join("");
};
// Problem-3
type StringOrNumber = string | number;
const checkType = (value: StringOrNumber): string => {
  return typeof value === "string" ? "string" : "number";
};
// Problem-4
const user = { id: 1, name: "John Doe", age: 21 };
const getProperty = <T, K extends keyof T>(obj: T, key: K): T[K] => {
  return obj[key];
};
//Problem-5
interface Book {
  title: string;
  author: string;
  publishedYear: number;
}
const myBook: Book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  publishedYear: 1925,
};
const toggleReadStatus = (book: Book): Book & { isRead: boolean } => {
  return { ...book, isRead: true };
};
// Problem-6
class Person {
  name: string;
  age: number;
  
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}
class Student extends Person {
  grade: number;
  
  constructor(name: string, age: number, grade: number) {
    super(name, age);
    this.grade = grade;
  }
  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}
const student = new Student("Alice", 20, 90);
// Problem-7
const  getIntersection  = (arr1: number[], arr2: number[]): number[] => {
  return arr1.filter((num) => arr2.includes(num));
};
// console.log(
//   filterEvenNumbers([1, 2, 3, 4, 5, 6]),
//   reverseString("typescript"),
//   checkType("Hello"),
//   checkType(42),
//   getProperty(user, "name"),
//   toggleReadStatus(myBook),
//   student.getDetails(),
//   getIntersection([1, 2, 3, 4,7], [3, 4, 5, 6,7])
// );

