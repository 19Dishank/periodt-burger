import type { MenuItem } from "../types";

export const categories: string[] = ["Small Plates", "Mains", "Breads", "Drinks"];

export const menuItems: MenuItem[] = [
  { id: 1, category: "Small Plates", name: "Charred corn chaat", description: "Sweet corn, lime, chilli and coriander", price: 220, veg: true, tags: ["Chef's pick", "Spicy 1"], image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=82" },
  { id: 2, category: "Small Plates", name: "Pepper chicken", description: "Curry leaf, black pepper and shallots", price: 290, veg: false, tags: ["Popular", "Spicy 2"], image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=82" },
  { id: 3, category: "Small Plates", name: "Crisp lotus stem", description: "Honey chilli glaze and toasted sesame", price: 260, veg: true, available: false, tags: ["Spicy 1"] },
  { id: 4, category: "Mains", name: "Paneer khurchan", description: "Peppers, tomato, ginger and warm spices", price: 360, veg: true, tags: ["Chef's pick", "Popular"], image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=82" },
  { id: 5, category: "Mains", name: "Coastal fish curry", description: "Coconut, kokum and red chilli", price: 490, veg: false, tags: ["Spicy 2"], image: "https://images.unsplash.com/photo-1626500154744-e4b394ffea16?auto=format&fit=crop&w=800&q=82" },
  { id: 6, category: "Mains", name: "Dal olive", description: "Slow-cooked black lentils, butter and fenugreek", price: 320, veg: true, tags: ["Popular"], image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=82" },
  { id: 7, category: "Breads", name: "Garlic naan", description: "Tandoor baked, garlic and butter", price: 95, veg: true, tags: ["Popular"], image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=82" },
  { id: 8, category: "Breads", name: "Roomali roti", description: "Soft, thin handkerchief bread", price: 75, veg: true },
  { id: 9, category: "Drinks", name: "Kokum cooler", description: "Kokum, lime and sparkling water", price: 180, veg: true, tags: ["Chef's pick"], image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=82" },
  { id: 10, category: "Drinks", name: "Fresh lime soda", description: "Sweet, salted or mixed", price: 140, veg: true, image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=800&q=82" },
];
