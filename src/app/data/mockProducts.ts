// src/app/data/mockProducts.ts
export type Product = {
  id: string;
  title: string;
  category: string;
  grade: "A" | "B" | "C";
  price: number;
  mrp?: number;
  image: string;
  images?: string[];
  summary: string;
  description?: string;
  location?: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    title: "Refurbished Smartphone — Model X",
    category: "Electronics",
    grade: "A",
    price: 11999,
    mrp: 27999,
    image: "/phone.jpg",
    images: ["/phone.jpg", "/phone2.jpg"],
    summary: "Open-box smartphone, fully tested. 6-month limited warranty.",
    location: "Chennai",
  },
  {
    id: "p2",
    title: "Laptop Messenger Bag — Like New",
    category: "Apparel",
    grade: "B",
    price: 499,
    mrp: 1999,
    image: "/bag.jpg",
    images: ["/bag.jpg"],
    summary: "Lightly used laptop bag with minor marks.",
    location: "Bengaluru",
  },
  {
    id: "p3",
    title: "Wooden Side Table (Refurbished)",
    category: "Furniture",
    grade: "B",
    price: 2200,
    mrp: 8000,
    image: "/table.jpg",
    images: ["/table.jpg"],
    summary: "Sturdy side table, small surface scratches.",
    location: "Coimbatore",
  },
  {
    id: "p4",
    title: "Bluetooth Headphones — Good Condition",
    category: "Electronics",
    grade: "A",
    price: 2199,
    mrp: 6999,
    image: "/headphone.jpg",
    images: ["/headphone.jpg"],
    summary: "Lightly used headphones with good battery life.",
    location: "Chennai",
  }
];
