
# What are some differences between interfaces and types in TypeScript?

Interface সহজেই অন্য interface বা type-কে extends করে তার গঠনকে বড় করতে পারে। যেমন interface A থেকে interface B তৈরি করা যায় খুব সহজে। type-এর ক্ষেত্রে extends ব্যবহার করা না গেলেও intersection (&) ব্যবহার করে একাধিক টাইপকে একসাথে মেশানো যায়। যদিও দুটিই বিস্তৃত করা সম্ভব, interface-এর সিনট্যাক্স তুলনামূলক সহজ এবং গঠনমূলক কাজের জন্য উপযোগী।



Interface-এর সবচেয়ে গুরুত্বপূর্ণ সুবিধা হলো declaration merging—অর্থাৎ একই নামে দুটি interface ঘোষণা করলে TypeScript সেগুলোকে স্বয়ংক্রিয়ভাবে একত্রিত করে ফেলে। কিন্তু type alias-এর ক্ষেত্রে এটি সম্ভব নয়। একই নামে দুটি type লিখলে TypeScript ত্রুটি দেখায়। তাই বড় প্রজেক্টে যেখানে একটি স্ট্রাকচারকে বিভিন্ন ফাইলে ভাগ করে লেখা হয়, সেখানে interface অধিক সুবিধাজনক।



Type alias ইউনিয়ন টাইপ, টিউপল, ফাংশন টাইপ ইত্যাদি জটিল ডিফিনিশন সহজে প্রকাশ করতে পারে। উদাহরণ হিসেবে "success" | "error" ধরনের union বা [number, number] ধরনের tuple শুধুমাত্র type দিয়েই প্রকাশ করা যায়। Interface এই ধরনের জটিল বা নন-অবজেক্ট টাইপ প্রকাশ করতে পারে না। তাই উন্নত বা বিশেষ ধরনের টাইপ তৈরির ক্ষেত্রে type alias বেশি শক্তিশালী।



সার্বিকভাবে interface সাধারণত অবজেক্টের স্ট্রাকচার বা ক্লাসের কনট্রাক্ট নির্ধারণের জন্য ব্যবহার হয়, আর type alias ব্যবহৃত হয় বিস্তৃত, জটিল বা কাস্টম টাইপ তৈরির ক্ষেত্রে। Interface-এ declaration merging-এর সুবিধা থাকলেও type alias-এ বেশি ফ্লেক্সিবিলিটি এবং বৈচিত্র্যপূর্ণ টাইপ প্রকাশের সুবিধা পাওয়া যায়।




## What is the use of the keyof keyword in TypeScript? Provide an example.

TypeScript-এ keyof অপারেটর এমন একটি শক্তিশালী বৈশিষ্ট্য, যা কোনো অবজেক্ট টাইপের সমস্ত প্রপার্টি নামকে টাইপ-লেভেলে ধরে রাখে এবং সেগুলোকে একটি ইউনিয়ন টাইপ হিসেবে উপস্থাপন করে। এই কারণে keyof মূলত অবজেক্টের “গঠন” বা “স্ট্রাকচার” সম্পর্কে পূর্ণ ধারণা প্রদান করে এবং নিশ্চিত করে যে কোনো ফাংশন বা কোড স্ট্রাকচার সেই অবজেক্টের বৈধ key-গুলোকেই ব্যবহার করতে পারবে। বাস্তবে, প্রোগ্রামিংয়ে প্রায়ই এমন পরিস্থিতি আসে যেখানে আমরা অবজেক্টের কোনো প্রপার্টি ডাইনামিকভাবে অ্যাক্সেস করি—যেমন একটি ফাংশনে key পাঠিয়ে তার মান নিতে চাই, অথবা কোনো অবজেক্টের ভিত্তিতে পুনরায় ব্যবহারযোগ্য generic ইউটিলিটি তৈরি করতে চাই। এই ক্ষেত্রে, key-কে সাধারণ string হিসেবে রাখলে ভুল key পাঠানোর সম্ভাবনা থাকে এবং রানটাইমে ত্রুটি সৃষ্টি হয়। কিন্তু keyof ব্যবহার করলে TypeScript কম্পাইল-টাইমেই তা ধরতে পারে। তাই টাইপ সেফটি, কোড নির্ভরযোগ্যতা এবং bug-free ডেভেলপমেন্টের জন্য keyof একটি অত্যন্ত প্রয়োজনীয় টুল।
এটি আরও ভালোভাবে বোঝার জন্য নিচের উদাহরণটি বিবেচনা করা যাক। ধরুন আমাদের কাছে একটি অবজেক্ট টাইপ আছে—

type Product = {
  id: number;
  name: string;
  price: number;
  inStock: boolean;
};

এখন যদি আমরা keyof Product ব্যবহার করি—
type ProductKeys = keyof Product;
তাহলে ProductKeys স্বয়ংক্রিয়ভাবে হয়ে যাবে:
"id" | "name" | "price" | "inStock"

এখন ধরুন আমরা এমন একটি ফাংশন তৈরি করতে চাই, যা যেকোনো Product অবজেক্ট থেকে নির্দিষ্ট একটি key অনুযায়ী মান ফেরত দেবে। তখন আমরা keyof ব্যবহার করে সেই ফাংশনকে সম্পূর্ণ টাইপ-সেফ করতে পারি—

function getProductValue<T>(obj: T, key: keyof T) {
  return obj[key];
}

const product: Product = {
  id: 101,
  name: "Laptop",
  price: 65000,
  inStock: true
};

const value1 = getProductValue(product, "name");    
const value2 = getProductValue(product, "price");  
// const wrong = getProductValue(product, "discount");

এই উদাহরণ থেকে স্পষ্ট দেখা যায়, keyof শুধুমাত্র অবজেক্টের key ধরার জন্য নয়, বরং কোডকে এমনভাবে পরিচালনা করার জন্য ব্যবহৃত হয় যেন কোনো ভুল key ব্যবহার করা সম্ভব না হয়। এর ফলে কোড এমন পর্যায়ে নিরাপদ হয়ে ওঠে যে রানটাইম ত্রুটি হওয়ার সম্ভাবনা অনেক কমে যায়, কারণ ভুল key কম্পাইল-টাইমেই ব্লক হয়ে যায়।

keyof আরও গভীরভাবে কাজে লাগে mapped types, indexed access types, utility types (যেমন Pick, Record, Partial, Omit) এবং generic constraints-এ। উদাহরণ হিসেবে, TypeScript-এর জনপ্রিয় Pick utilityটি ঠিক keyof ব্যবহার করে কাজ করে—

type Pick<T, K extends keyof T> = {
  [P in K]: T[P];
};

এখানে K extends keyof T নিশ্চিত করে যে Pick-এর দ্বিতীয় আর্গুমেন্ট হিসাবে কেবলমাত্র বৈধ key-গুলোই পাঠানো যাবে। এভাবে TypeScript নিশ্চিত করে যে আপনি কোনো অবজেক্টের ভুল key পাস করতে পারবেন না।

সারসংক্ষেপে, keyof হলো এমন একটি টাইপ-অপারেটর যা শুধু key বের করাই নয়, বরং টাইপ-সেফ অ্যাপ্লিকেশন তৈরি, পুনর্ব্যবহারযোগ্য generic ফাংশন বানানো, ভুল key প্রতিরোধ করা, এবং উন্নত utility তৈরি করার ক্ষেত্রে সবচেয়ে গুরুত্বপূর্ণ ভূমিকা পালন করে। এটিকে বুঝতে পারলে TypeScript-এর শক্তিশালী টাইপ সিস্টেমের একটি বড় অংশ হাতের নাগালে চলে আসে।


## What is the use of enums in TypeScript? Provide an example of a numeric and string enum.

TypeScript-এ enum হলো এমন একটি বৈশিষ্ট্য, যা নির্দিষ্ট কিছু মানকে একটি গ্রুপ বা সেট হিসেবে সংজ্ঞায়িত করতে ব্যবহৃত হয়। যখন কোনো ভেরিয়েবল বা প্রপার্টি মাত্র কয়েকটি নির্দিষ্ট মান গ্রহণ করতে পারে—যেমন user role, status, direction, বা color—তখন enum ব্যবহার করলে কোড হয় আরও পরিষ্কার, সংগঠিত এবং সহজবোধ্য। enum ব্যবহারের মাধ্যমে “ম্যাজিক স্ট্রিং” বা “ম্যাজিক নাম্বার” ব্যবহারের প্রয়োজন পড়ে না, ফলে ভুল মান টাইপ করার সম্ভাবনাও কমে যায়। TypeScript দুই ধরনের enum সমর্থন করে—numeric enum ও string enum। numeric enum স্বয়ংক্রিয়ভাবে সংখ্যাকে ক্রমানুসারে মান দেয়, আর string enum প্রতিটি মানকে নির্দিষ্ট string হিসেবে ধরে রাখে। বড় প্রজেক্টে enum ব্যবহার করলে কোডের পুনঃব্যবহারযোগ্যতা বৃদ্ধি পায় এবং maintenance সহজ হয়।
Numeric Enum Example
enum Direction {
  Up = 1,
  Down,
  Left,
  Right
}

let move: Direction = Direction.Up;
এখানে প্রথম মান 1 দিলে পরের মানগুলো 2, 3, 4 স্বয়ংক্রিয়ভাবে যোগ হয়।

String Enum Example
enum UserRole {
  Admin = "ADMIN",
  User = "USER",
  Guest = "GUEST"
}

let role: UserRole = UserRole.Admin;
এখানে প্রতিটি মান নির্দিষ্ট string, যা বেশি readable এবং API বা UI–এর সাথে সামঞ্জস্যপূর্ণ।


## Provide an example of using union and intersection types in TypeScript.

TypeScript-এ Union এবং Intersection টাইপ দুটি শক্তিশালী ফিচার, যা কোডকে আরও টাইপ-সেফ, নমনীয় ও পরিষ্কারভাবে গঠন করতে সাহায্য করে। Union টাইপ (|) ব্যবহার করা হয় যখন কোনো ভেরিয়েবল একাধিক সম্ভাব্য টাইপ ধারণ করতে পারে—মানে একটি মান হয় এটি হবে, নয় ওটি হবে। উদাহরণ: let value: string | number; এখানে value হয় স্ট্রিং নেবে, নয়তো নাম্বার নেবে। অন্যদিকে Intersection টাইপ (&) ব্যবহার হয় যখন একাধিক টাইপের বৈশিষ্ট্য একত্রিত করে একটি শক্তিশালী টাইপ তৈরি করতে হয়—মানে একটি অবজেক্টকে অবশ্যই সব টাইপের সব প্রপার্টি ধারণ করতে হবে। যেমন: type Employee = Person & Worker;—এখন Employee টাইপে Person এবং Worker টাইপের সব প্রপার্টি একসাথে থাকতে হবে। এই দুই টাইপের মাধ্যমে TypeScript জটিল অবজেক্ট স্ট্রাকচার সহজে তৈরি করতে পারে, যার ফলে কোড আরও নির্ভুল, কম ত্রুটিপূর্ণ এবং সহজবোধ্য হয়।
Union Type Example
function printId(id: string | number) {
  console.log("Your ID is:", id);
}
printId(101);
printId("A-500");

Intersection Type Example
type Person = {
  name: string;
  age: number;
};

type Address = {
  city: string;
  country: string;
};

type Employee = Person & Address;
const emp: Employee = {
  name: "Imon",
  age: 25,
  city: "Dhaka",
  country: "Bangladesh",
};

Union টাইপ মূলত "অথবা" সম্পর্ক নির্দেশ করে—এটি তখন ব্যবহৃত হয় যখন আপনি নিশ্চিত নন যে একটি ভেরিয়েবল কোন টাইপের মান ধারণ করবে, কিন্তু সম্ভাব্য টাইপগুলোকে সীমাবদ্ধ করতে চান। এতে কোডে স্বচ্ছতা আসে এবং TypeScript আপনাকে প্রতিটি টাইপের জন্য আলাদা লজিক লিখতে বাধ্য করে, ফলে ভুল কমে। Intersection টাইপ তার বিপরীত, এটি "এবং" সম্পর্ক তৈরি করে—মানে একটি টাইপকে একই সাথে একাধিক কাঠামো পূরণ করতে হবে। এটি বড় অ্যাপ্লিকেশনে খুব কাজে লাগে, যেখানে একটি অবজেক্ট একাধিক ভূমিকা পালন করে (যেমন একজন ইউজার একই সাথে Admin এবং Editor)। Intersection দিয়ে এমন টাইপ তৈরির ফলে কোডে পুনরাবৃত্তি কমে, টাইপ সিস্টেম শক্তিশালী হয়, আর অবজেক্টগুলো আরও স্পষ্ট কাঠামো পায়।