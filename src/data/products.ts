import product1 from "@/assets/product-1.png";
import product2 from "@/assets/product-2.png";
import product3 from "@/assets/product-3.png";
import product4 from "@/assets/product-4.png";
import product5 from "@/assets/product-5.png";
import product6 from "@/assets/product-6.png";
import product7 from "@/assets/product-7.png";
import product8 from "@/assets/product-8.png";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  description: string;
  badge?: "sale" | "new";
  sizes?: string[];
  colors?: { name: string; value: string }[];
  rating: number;
  reviews: number;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Classic Leather Tote",
    price: 129.99,
    originalPrice: 179.99,
    image: product1,
    images: [product1, product3, product7, product4],
    category: "Bags",
    description: "Crafted from premium full-grain leather, this timeless tote bag combines elegance with everyday functionality. Features a spacious interior with zippered pocket and magnetic snap closure.",
    badge: "sale",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Black", value: "#1a1a1a" },
      { name: "Tan", value: "#c4956a" },
      { name: "Brown", value: "#6b4226" },
    ],
    rating: 4.8,
    reviews: 124,
  },
  {
    id: "2",
    name: "Minimalist Sneakers",
    price: 89.99,
    image: product2,
    images: [product2, product5, product8, product1],
    category: "Shoes",
    description: "Clean, modern sneakers designed for all-day comfort. Made with breathable materials and a cushioned sole that supports your every step.",
    badge: "new",
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: [
      { name: "White", value: "#f5f5f5" },
      { name: "Black", value: "#1a1a1a" },
      { name: "Grey", value: "#9ca3af" },
    ],
    rating: 4.6,
    reviews: 89,
  },
  {
    id: "3",
    name: "Heritage Wristwatch",
    price: 249.99,
    image: product3,
    images: [product3, product7, product4, product1],
    category: "Accessories",
    description: "An elegant timepiece featuring a Japanese quartz movement, genuine leather strap, and scratch-resistant mineral crystal. Water resistant to 50 meters.",
    colors: [
      { name: "Silver", value: "#c0c0c0" },
      { name: "Gold", value: "#d4a853" },
      { name: "Rose Gold", value: "#b76e79" },
    ],
    rating: 4.9,
    reviews: 203,
  },
  {
    id: "4",
    name: "Aviator Sunglasses",
    price: 64.99,
    originalPrice: 89.99,
    image: product4,
    images: [product4, product3, product7, product2],
    category: "Accessories",
    description: "Classic aviator frames with polarized lenses for superior UV protection. Lightweight metal construction with adjustable nose pads for a perfect fit.",
    badge: "sale",
    colors: [
      { name: "Gold", value: "#d4a853" },
      { name: "Silver", value: "#c0c0c0" },
      { name: "Black", value: "#1a1a1a" },
    ],
    rating: 4.5,
    reviews: 67,
  },
  {
    id: "5",
    name: "Denim Jacket",
    price: 119.99,
    image: product5,
    images: [product5, product2, product8, product6],
    category: "Clothing",
    description: "A wardrobe essential crafted from premium selvedge denim. Features a classic fit with button closure, chest pockets, and adjustable waist tabs.",
    badge: "new",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Indigo", value: "#3f51b5" },
      { name: "Light Wash", value: "#8faabe" },
      { name: "Black", value: "#1a1a1a" },
    ],
    rating: 4.7,
    reviews: 156,
  },
  {
    id: "6",
    name: "Ceramic Planter",
    price: 34.99,
    image: product6,
    images: [product6, product8, product5, product3],
    category: "Home",
    description: "Handcrafted ceramic planter with a smooth matte finish. Perfect for succulents and small plants. Includes drainage hole and matching saucer.",
    colors: [
      { name: "White", value: "#f5f5f5" },
      { name: "Sage", value: "#9caf88" },
      { name: "Terracotta", value: "#c1644c" },
    ],
    rating: 4.4,
    reviews: 42,
  },
  {
    id: "7",
    name: "Leather Bi-Fold Wallet",
    price: 59.99,
    image: product7,
    images: [product7, product1, product3, product4],
    category: "Accessories",
    description: "Slim bi-fold wallet crafted from genuine leather with hand-stitched edges. Features 6 card slots, 2 bill compartments, and RFID blocking technology.",
    colors: [
      { name: "Black", value: "#1a1a1a" },
      { name: "Brown", value: "#6b4226" },
      { name: "Navy", value: "#1e3a5f" },
    ],
    rating: 4.6,
    reviews: 91,
  },
  {
    id: "8",
    name: "Artisan Soy Candle",
    price: 28.99,
    image: product8,
    images: [product8, product6, product5, product2],
    category: "Home",
    description: "Hand-poured soy wax candle in a reusable glass vessel. Features notes of sandalwood, vanilla, and amber. Burns cleanly for up to 45 hours.",
    badge: "new",
    rating: 4.8,
    reviews: 78,
  },
];

export const categories = ["All", "Clothing", "Shoes", "Bags", "Accessories", "Home"];
