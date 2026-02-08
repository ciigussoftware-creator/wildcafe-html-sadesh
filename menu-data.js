// Menu Data for Wild Café Ella
const menuData = [
    // Breakfast Items
    {
        id: 1,
        name: "Avocado Toast",
        category: "breakfast",
        price: "Rs. 850",
        description: "Fresh avocado on sourdough with poached eggs, cherry tomatoes, and microgreens",
        image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=600&h=400&fit=crop",
        tags: ["Vegetarian", "Healthy"],
        featured: true
    },
    {
        id: 2,
        name: "Ella Breakfast Plate",
        category: "breakfast",
        price: "Rs. 1200",
        description: "Traditional Sri Lankan breakfast with hoppers, sambol, dhal curry, and fresh fruit",
        image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600&h=400&fit=crop",
        tags: ["Local", "Signature"],
        featured: true
    },
    {
        id: 3,
        name: "Pancake Stack",
        category: "breakfast",
        price: "Rs. 950",
        description: "Fluffy pancakes with maple syrup, fresh berries, and whipped cream",
        image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&h=400&fit=crop",
        tags: ["Sweet", "Classic"]
    },
    {
        id: 4,
        name: "French Toast",
        category: "breakfast",
        price: "Rs. 900",
        description: "Brioche French toast with caramelized banana and honey",
        image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=600&h=400&fit=crop",
        tags: ["Sweet", "Popular"]
    },
    {
        id: 5,
        name: "Egg Benedict",
        category: "breakfast",
        price: "Rs. 1100",
        description: "Poached eggs on English muffin with hollandaise sauce and smoked salmon",
        image: "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=600&h=400&fit=crop",
        tags: ["Classic", "Premium"]
    },

    // Beverages
    {
        id: 6,
        name: "Ella Mountain Coffee",
        category: "beverages",
        price: "Rs. 450",
        description: "Premium Ceylon coffee beans, freshly roasted and brewed to perfection",
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=400&fit=crop",
        tags: ["Hot", "Signature"],
        featured: true
    },
    {
        id: 7,
        name: "Iced Matcha Latte",
        category: "beverages",
        price: "Rs. 650",
        description: "Premium matcha green tea with creamy milk over ice",
        image: "https://images.unsplash.com/photo-1536013665089-339208252f7f?w=600&h=400&fit=crop",
        tags: ["Cold", "Healthy"]
    },
    {
        id: 8,
        name: "Fresh Passion Fruit Juice",
        category: "beverages",
        price: "Rs. 550",
        description: "Locally sourced passion fruit, freshly squeezed",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600&h=400&fit=crop",
        tags: ["Fresh", "Local"]
    },
    {
        id: 9,
        name: "Cappuccino",
        category: "beverages",
        price: "Rs. 500",
        description: "Classic Italian cappuccino with velvety microfoam",
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&h=400&fit=crop",
        tags: ["Hot", "Classic"]
    },
    {
        id: 10,
        name: "Mango Smoothie",
        category: "beverages",
        price: "Rs. 600",
        description: "Creamy blend of fresh mango, yogurt, and honey",
        image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=600&h=400&fit=crop",
        tags: ["Cold", "Healthy"]
    },
    {
        id: 11,
        name: "Ceylon Tea Selection",
        category: "beverages",
        price: "Rs. 400",
        description: "Choose from our curated selection of premium Ceylon teas",
        image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=600&h=400&fit=crop",
        tags: ["Hot", "Local"]
    },

    // Main Dishes
    {
        id: 12,
        name: "Wild Burger",
        category: "mains",
        price: "Rs. 1350",
        description: "Signature beef burger with special sauce, cheddar, crispy bacon, and hand-cut fries",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop",
        tags: ["Signature", "Popular"],
        featured: true
    },
    {
        id: 13,
        name: "Kottu Roti",
        category: "mains",
        price: "Rs. 900",
        description: "Traditional Sri Lankan street food with chopped roti, vegetables, and your choice of protein",
        image: "https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=600&h=400&fit=crop",
        tags: ["Local", "Spicy"]
    },
    {
        id: 14,
        name: "Grilled Chicken Salad",
        category: "mains",
        price: "Rs. 1100",
        description: "Tender grilled chicken breast on mixed greens with balsamic vinaigrette",
        image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600&h=400&fit=crop",
        tags: ["Healthy", "Protein"]
    },
    {
        id: 15,
        name: "Fish & Chips",
        category: "mains",
        price: "Rs. 1250",
        description: "Beer-battered fish with crispy chips, tartar sauce, and mushy peas",
        image: "https://images.unsplash.com/photo-1579208575657-c595a05383b7?w=600&h=400&fit=crop",
        tags: ["Classic", "Seafood"]
    },
    {
        id: 16,
        name: "Vegetable Stir Fry",
        category: "mains",
        price: "Rs. 950",
        description: "Fresh seasonal vegetables wok-fried with aromatic spices and jasmine rice",
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&h=400&fit=crop",
        tags: ["Vegetarian", "Healthy"]
    },
    {
        id: 17,
        name: "Pasta Carbonara",
        category: "mains",
        price: "Rs. 1150",
        description: "Creamy carbonara with pancetta, parmesan, and fresh black pepper",
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&h=400&fit=crop",
        tags: ["Italian", "Creamy"]
    },
    {
        id: 18,
        name: "Chicken Curry Rice",
        category: "mains",
        price: "Rs. 1050",
        description: "Authentic Sri Lankan chicken curry with coconut rice and papadum",
        image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&h=400&fit=crop",
        tags: ["Local", "Spicy"]
    },

    // Desserts
    {
        id: 19,
        name: "Chocolate Lava Cake",
        category: "desserts",
        price: "Rs. 750",
        description: "Warm chocolate cake with a molten center, served with vanilla ice cream",
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600&h=400&fit=crop",
        tags: ["Sweet", "Popular"],
        featured: true
    },
    {
        id: 20,
        name: "Watalappan",
        category: "desserts",
        price: "Rs. 550",
        description: "Traditional Sri Lankan coconut custard pudding with jaggery and spices",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=400&fit=crop",
        tags: ["Local", "Traditional"]
    },
    {
        id: 21,
        name: "New York Cheesecake",
        category: "desserts",
        price: "Rs. 700",
        description: "Creamy cheesecake with berry compote and whipped cream",
        image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&h=400&fit=crop",
        tags: ["Sweet", "Classic"]
    },
    {
        id: 22,
        name: "Mango Sticky Rice",
        category: "desserts",
        price: "Rs. 650",
        description: "Sweet sticky rice with fresh mango and coconut cream",
        image: "https://images.unsplash.com/photo-1605888568898-c240e41fdd3f?w=600&h=400&fit=crop",
        tags: ["Sweet", "Tropical"]
    },
    {
        id: 23,
        name: "Tiramisu",
        category: "desserts",
        price: "Rs. 800",
        description: "Classic Italian dessert with coffee-soaked ladyfingers and mascarpone",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&h=400&fit=crop",
        tags: ["Italian", "Coffee"]
    },
    {
        id: 24,
        name: "Fresh Fruit Platter",
        category: "desserts",
        price: "Rs. 600",
        description: "Seasonal tropical fruits beautifully arranged",
        image: "https://images.unsplash.com/photo-1564093497595-593b96d80180?w=600&h=400&fit=crop",
        tags: ["Healthy", "Fresh"]
    }
];

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = menuData;
}
