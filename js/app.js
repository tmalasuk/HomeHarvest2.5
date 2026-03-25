import { createApp } from "https://unpkg.com/vue@3/dist/vue.esm-browser.js";
import AddItemModal from "./components/AddItemModal.js";
import PantryTable from "./components/PantryTable.js";
import EditItemModal from "./components/EditItemModal.js";
import EditCatModal from "./components/EditCatModal.js";
import AddCatModal from "./components/AddCatModal.js";
import AddRecipeModal from "./components/AddRecipeModal.js";
import ImportUrlModal from "./components/ImportUrlModal.js";
import CategoryPanel from "./components/CategoryPanel.js";
import ThemeToggle from "./components/ThemeToggle.js";
import ShopSection from "./components/ShopSection.js";
import { computeExpirationDate } from "./utils.js";
import { getIngredientCategory } from "./ingredientCategories.js";

const app = createApp({
    components: {
        AddItemModal,
        PantryTable,
        EditItemModal,
        AddRecipeModal,
        ImportUrlModal,
        CategoryPanel,
        ThemeToggle,
        ShopSection,
        EditCatModal,
        AddCatModal,
    },
    // data: all the data for the app
    data: function () {
        return {
            //objects
            categories: [
                { id: 1, name: 'Produce', products: [], custom: false },
                { id: 2, name: 'Dairy', products: [], custom: false },
                { id: 3, name: 'Meat', products: [], custom: false },
                { id: 4, name: 'Grains', products: [], custom: false },
                { id: 5, name: 'Frozen', products: [], custom: false },
                { id: 6, name: 'Canned Goods', products: [], custom: false },
                { id: 7, name: 'Snacks', products: [], custom: false },
                { id: 8, name: 'Condiments', products: [], custom: false },
                { id: 9, name: 'Spices', products: [], custom: false },
                { id: 10, name: 'Baking', products: [], custom: false },
                { id: 11, name: 'Beverages', products: [], custom: false },
                { id: 13, name: 'Breakfast', products: [], custom: false },
                { id: 12, name: 'Misc', products: [], custom: false },
            ],

            pantry: {
                products: [
                    {
                        id: 1, name: 'Milk', category: 'Dairy', restock: false, isOpen: false, batch: [
                            { id: 1, name: 'Milk', category: 'Dairy', dateAdded: new Date("2026-02-20"), expiration: new Date("2026-03-26"), qty: 10 },
                            { id: 2, name: 'Milk', category: 'Dairy', dateAdded: new Date("2026-02-20"), expiration: new Date("2026-03-26"), qty: 100 },

                        ]
                    },
                    {
                        id: 2, name: 'Yogurt', category: 'Dairy', isOpen: false, restock: true, restockQty: 3, batch: [
                            {
                                id: 1, name: 'Yogurt', category: 'Dairy', dateAdded: new Date("2026-02-18"), expiration: new Date("2026-03-25"), qty: 100,
                            }
                        ]
                    },
                    {
                        id: 4, name: 'Bread', category: 'Grains', isOpen: false, restock: true, restockQty: 2, batch: [
                            {
                                id: 1, name: 'Bread', category: 'Grains', dateAdded: new Date("2026-02-18"), expiration: new Date("2026-03-23"), qty: 50,
                            }
                        ]
                    },
                    {
                        id: 4, name: 'Apple', category: 'Produce', isOpen: false, restock: false, batch: [

                            { id: 1, name: 'Apple', category: 'Produce', dateAdded: new Date("2026-02-18"), expiration: new Date("2026-03-24"), qty: 100 },
                            { id: 2, name: 'Apple', category: 'Produce', dateAdded: new Date("2026-02-18"), expiration: new Date("2026-03-24"), qty: 100, },
                            { id: 3, name: 'Apple', category: 'Produce', dateAdded: new Date("2026-02-18"), expiration: new Date("2027-03-16"), qty: 100, },
                            { id: 4, name: 'Apple', category: 'Produce', dateAdded: new Date("2026-02-18"), expiration: new Date("2027-03-16"), qty: 100, },

                        ]
                    },
                    {
                        id: 4, name: 'Chicken', category: 'Meat', isOpen: false, restock: false, batch: [
                            {
                                id: 1, name: 'Chicken', category: 'Meat', dateAdded: new Date("2026-02-18"), expiration: new Date("2026-03-12"), qty: 100,
                            }
                        ]
                    },
                    {
                        id: 4, name: 'Strawberries', category: 'Produce', isOpen: false, restock: true, restockQty: 4, batch: [
                            {
                                id: 1, name: 'Strawberries', category: 'Produce', dateAdded: new Date("2026-02-18"), expiration: new Date("2026-03-14"), qty: 30,
                            }
                        ]
                    },
                ]
            },

            shoppingList: {
                products: [
                    //Dairy
                    { id: 1, name: 'Eggs', qty: 2, category: 'Dairy', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    { id: 2, name: 'Coffee Creamer', qty: 1, category: 'Dairy', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    { id: 3, name: 'Sour Cream', qty: 1, category: 'Dairy', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    { id: 4, name: 'String Cheese', qty: 2, category: 'Dairy', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    // Produce        
                    { id: 5, name: 'Apples', qty: 6, category: 'Produce', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    { id: 6, name: 'Peppers', qty: 3, category: 'Produce', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    { id: 7, name: 'Mushrooms', qty: 1, category: 'Produce', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    { id: 8, name: 'Carrots', qty: 1, category: 'Produce', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    { id: 9, name: 'Onions', qty: 1, category: 'Produce', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    { id: 10, name: 'Grapes', qty: 1, category: 'Produce', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    { id: 11, name: 'Kiwi', qty: 1, category: 'Produce', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    { id: 12, name: 'Onions', qty: 1, category: 'Produce', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    // Meat
                    { id: 13, name: 'Ground Beef', qty: 2, category: 'Meat', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    // Grains 
                    { id: 14, name: 'Rice', qty: 1, category: 'Grains', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    { id: 15, name: 'Spaghetti Noodles', qty: 1, category: 'Grains', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    { id: 16, name: 'Quinoa', qty: 1, category: 'Grains', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    // Frozen
                    { id: 17, name: 'Pizza', qty: 2, category: 'Frozen', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    { id: 18, name: 'Waffles', qty: 2, category: 'Frozen', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    { id: 19, name: 'Ice Cream', qty: 2, category: 'Frozen', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    { id: 20, name: 'Chicken Nuggets', qty: 2, category: 'Frozen', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    // Canned Goods
                    { id: 21, name: 'Black Beans', qty: 4, category: 'Canned Goods', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    { id: 22, name: 'Crushed Tomatoes', qty: 4, category: 'Canned Goods', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    // Snacks
                    { id: 23, name: 'Chips', qty: 3, category: 'Snacks', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    { id: 24, name: 'Goldfish', qty: 3, category: 'Snacks', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    { id: 25, name: 'Triscuits', qty: 3, category: 'Snacks', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    { id: 26, name: 'Crackers', qty: 3, category: 'Snacks', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                    { id: 27, name: 'Oreos', qty: 3, category: 'Snacks', expiration: new Date('2026-02-18'), action: false, bought: false, durationValue: 2, selectedUnit: 1 },
                ]
            },
            recipes: [
                {
                    id: 1,
                    name: 'Honey Garlic Chicken',
                    description: 'Tender pan-seared chicken glazed with a sweet and savory honey garlic sauce.',
                    tags: ['chicken', 'quick', 'savory'],
                    prepTime: 10,
                    cookTime: 20,
                    servings: 4,
                    categories: ['Dinner', 'Meat', 'Quick'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Chicken', qty: 2, unit: 'lbs', category: 'Meat' },
                        { name: 'Garlic', qty: 4, unit: 'cloves', category: 'Produce' },
                        { name: 'Honey', qty: 3, unit: 'tbsp', category: 'Misc' },
                        { name: 'Soy Sauce', qty: 2, unit: 'tbsp', category: 'Misc' },
                        { name: 'Butter', qty: 1, unit: 'tbsp', category: 'Dairy' },
                        { name: 'Olive Oil', qty: 1, unit: 'tbsp', category: 'Misc' },
                    ],
                    instructions: [
                        'Season chicken with salt and pepper on both sides.',
                        'Heat olive oil in a large skillet over medium-high heat.',
                        'Sear chicken for 6–7 minutes per side until golden and cooked through. Remove and set aside.',
                        'In the same pan, melt butter and sauté garlic for 1 minute.',
                        'Add honey and soy sauce, stir and simmer 2 minutes until slightly thickened.',
                        'Return chicken to the pan, coat in sauce, and serve.',
                    ],
                },
                {
                    id: 2,
                    name: 'Strawberry Yogurt Parfait',
                    description: 'A quick layered breakfast with creamy yogurt, fresh strawberries, and crunchy granola.',
                    tags: ['breakfast', 'quick', 'no-cook', 'strawberry'],
                    prepTime: 5,
                    cookTime: 0,
                    servings: 1,
                    categories: ['Breakfast', 'Quick'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Yogurt', qty: 1, unit: 'cup', category: 'Dairy' },
                        { name: 'Strawberries', qty: 0.5, unit: 'cup', category: 'Produce' },
                        { name: 'Granola', qty: 0.25, unit: 'cup', category: 'Grains' },
                        { name: 'Honey', qty: 1, unit: 'tsp', category: 'Misc' },
                    ],
                    instructions: [
                        'Wash and slice strawberries.',
                        'Spoon half the yogurt into a glass or bowl.',
                        'Add a layer of strawberries and granola.',
                        'Repeat layers with remaining yogurt and toppings.',
                        'Drizzle with honey and serve immediately.',
                    ],
                },
                {
                    id: 3,
                    name: 'French Toast',
                    description: 'Classic thick-cut French toast with a custardy egg-and-milk soak, served with maple syrup.',
                    tags: ['breakfast', 'bread', 'quick'],
                    prepTime: 5,
                    cookTime: 10,
                    servings: 2,
                    categories: ['Breakfast', 'Quick'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Bread', qty: 4, unit: 'slices', category: 'Grains' },
                        { name: 'Eggs', qty: 2, unit: 'whole', category: 'Dairy' },
                        { name: 'Milk', qty: 0.25, unit: 'cup', category: 'Dairy' },
                        { name: 'Cinnamon', qty: 0.5, unit: 'tsp', category: 'Misc' },
                        { name: 'Butter', qty: 1, unit: 'tbsp', category: 'Dairy' },
                        { name: 'Maple Syrup', qty: 2, unit: 'tbsp', category: 'Misc' },
                    ],
                    instructions: [
                        'Whisk together eggs, milk, and cinnamon in a shallow bowl.',
                        'Heat a skillet over medium heat and melt butter.',
                        'Dip each bread slice in the egg mixture, coating both sides.',
                        'Cook for 2–3 minutes per side until golden brown.',
                        'Serve warm with maple syrup.',
                    ],
                },
                {
                    id: 4,
                    name: 'Apple Cinnamon Oatmeal',
                    description: 'Warm stovetop oatmeal with sautéed apple, brown sugar, and cinnamon.',
                    tags: ['breakfast', 'apple', 'quick'],
                    prepTime: 5,
                    cookTime: 10,
                    servings: 2,
                    categories: ['Breakfast', 'Quick'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Apple', qty: 1, unit: 'whole', category: 'Produce' },
                        { name: 'Oats', qty: 1, unit: 'cup', category: 'Grains' },
                        { name: 'Milk', qty: 1, unit: 'cup', category: 'Dairy' },
                        { name: 'Brown Sugar', qty: 1, unit: 'tbsp', category: 'Misc' },
                        { name: 'Cinnamon', qty: 0.5, unit: 'tsp', category: 'Misc' },
                        { name: 'Butter', qty: 1, unit: 'tsp', category: 'Dairy' },
                    ],
                    instructions: [
                        'Dice the apple into small cubes.',
                        'Melt butter in a small pan, add apple, cinnamon, and brown sugar. Cook 3 minutes.',
                        'Meanwhile, combine oats and milk in a saucepan over medium heat.',
                        'Cook oats, stirring frequently, until thickened, about 5 minutes.',
                        'Top oatmeal with the sautéed apple mixture and serve.',
                    ],
                },
                {
                    id: 5,
                    name: 'Chicken Noodle Soup',
                    description: 'Comforting homemade chicken soup with vegetables and egg noodles.',
                    tags: ['chicken', 'soup', 'comfort food'],
                    prepTime: 15,
                    cookTime: 40,
                    servings: 6,
                    categories: ['Dinner', 'Soup', 'Meat', 'Comfort Food'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Chicken', qty: 1.5, unit: 'lbs', category: 'Meat' },
                        { name: 'Carrots', qty: 3, unit: 'whole', category: 'Produce' },
                        { name: 'Onions', qty: 1, unit: 'whole', category: 'Produce' },
                        { name: 'Garlic', qty: 2, unit: 'cloves', category: 'Produce' },
                        { name: 'Egg Noodles', qty: 2, unit: 'cups', category: 'Grains' },
                        { name: 'Chicken Broth', qty: 6, unit: 'cups', category: 'Canned Goods' },
                        { name: 'Olive Oil', qty: 1, unit: 'tbsp', category: 'Misc' },
                    ],
                    instructions: [
                        'Dice onion and carrots. Mince garlic.',
                        'Heat oil in a large pot over medium heat. Sauté onion, carrots, and garlic for 5 minutes.',
                        'Add chicken and broth. Bring to a boil, then reduce heat and simmer 25 minutes.',
                        'Remove chicken, shred with forks, and return to pot.',
                        'Add egg noodles and cook another 8 minutes until tender.',
                        'Season with salt and pepper and serve hot.',
                    ],
                },
                {
                    id: 6,
                    name: 'Spaghetti Bolognese',
                    description: 'A hearty Italian meat sauce slow-simmered with crushed tomatoes over spaghetti.',
                    tags: ['pasta', 'beef', 'savory'],
                    prepTime: 10,
                    cookTime: 35,
                    servings: 4,
                    categories: ['Dinner', 'Pasta', 'Meat'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Spaghetti Noodles', qty: 12, unit: 'oz', category: 'Grains' },
                        { name: 'Ground Beef', qty: 1, unit: 'lb', category: 'Meat' },
                        { name: 'Crushed Tomatoes', qty: 1, unit: 'can', category: 'Canned Goods' },
                        { name: 'Onions', qty: 1, unit: 'whole', category: 'Produce' },
                        { name: 'Garlic', qty: 3, unit: 'cloves', category: 'Produce' },
                        { name: 'Olive Oil', qty: 1, unit: 'tbsp', category: 'Misc' },
                        { name: 'Italian Seasoning', qty: 1, unit: 'tsp', category: 'Misc' },
                    ],
                    instructions: [
                        'Boil salted water and cook spaghetti according to package directions.',
                        'Heat olive oil in a skillet. Sauté diced onion and garlic 3 minutes.',
                        'Add ground beef, breaking it up, and cook until browned.',
                        'Stir in crushed tomatoes and Italian seasoning. Simmer 20 minutes.',
                        'Drain pasta and serve topped with meat sauce.',
                    ],
                },
                {
                    id: 7,
                    name: 'Black Bean Tacos',
                    description: 'Quick weeknight tacos with seasoned black beans, peppers, and fresh toppings.',
                    tags: ['vegetarian', 'quick', 'tacos'],
                    prepTime: 10,
                    cookTime: 10,
                    servings: 4,
                    categories: ['Lunch', 'Vegetarian', 'Quick'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Black Beans', qty: 1, unit: 'can', category: 'Canned Goods' },
                        { name: 'Peppers', qty: 2, unit: 'whole', category: 'Produce' },
                        { name: 'Onions', qty: 0.5, unit: 'whole', category: 'Produce' },
                        { name: 'Tortillas', qty: 8, unit: 'whole', category: 'Grains' },
                        { name: 'Cumin', qty: 1, unit: 'tsp', category: 'Misc' },
                        { name: 'Sour Cream', qty: 0.5, unit: 'cup', category: 'Dairy' },
                        { name: 'Lime', qty: 1, unit: 'whole', category: 'Produce' },
                    ],
                    instructions: [
                        'Drain and rinse black beans.',
                        'Slice peppers and onion into strips. Sauté in oil over medium heat 5 minutes.',
                        'Add beans and cumin to the pan. Cook 3 minutes until warmed through.',
                        'Warm tortillas in a dry skillet or microwave.',
                        'Fill tortillas with bean mixture, top with sour cream and a squeeze of lime.',
                    ],
                },
                {
                    id: 8,
                    name: 'Strawberry Smoothie',
                    description: 'A creamy three-ingredient smoothie perfect for using up strawberries before they turn.',
                    tags: ['breakfast', 'quick', 'no-cook', 'strawberry'],
                    prepTime: 5,
                    cookTime: 0,
                    servings: 1,
                    categories: ['Breakfast', 'Drink', 'Quick'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Strawberries', qty: 1, unit: 'cup', category: 'Produce' },
                        { name: 'Yogurt', qty: 0.5, unit: 'cup', category: 'Dairy' },
                        { name: 'Milk', qty: 0.5, unit: 'cup', category: 'Dairy' },
                        { name: 'Honey', qty: 1, unit: 'tsp', category: 'Misc' },
                    ],
                    instructions: [
                        'Hull and halve strawberries.',
                        'Add all ingredients to a blender.',
                        'Blend on high for 30–45 seconds until smooth.',
                        'Pour into a glass and serve immediately.',
                    ],
                },
                {
                    id: 9,
                    name: 'Chicken Fried Rice',
                    description: 'Better-than-takeout fried rice with chicken, eggs, and vegetables.',
                    tags: ['chicken', 'rice', 'savory'],
                    prepTime: 10,
                    cookTime: 15,
                    servings: 4,
                    categories: ['Dinner', 'Meat', 'Quick'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Chicken', qty: 1, unit: 'lb', category: 'Meat' },
                        { name: 'Rice', qty: 2, unit: 'cups cooked', category: 'Grains' },
                        { name: 'Eggs', qty: 2, unit: 'whole', category: 'Dairy' },
                        { name: 'Onions', qty: 0.5, unit: 'whole', category: 'Produce' },
                        { name: 'Carrots', qty: 1, unit: 'whole', category: 'Produce' },
                        { name: 'Soy Sauce', qty: 3, unit: 'tbsp', category: 'Misc' },
                        { name: 'Sesame Oil', qty: 1, unit: 'tsp', category: 'Misc' },
                    ],
                    instructions: [
                        'Dice chicken into bite-sized pieces. Season with salt and pepper.',
                        'Cook chicken in a wok or large skillet over high heat. Set aside.',
                        'In the same pan, scramble the eggs. Push to the side.',
                        'Add diced onion and carrots, stir-fry 3 minutes.',
                        'Add cold cooked rice, breaking up clumps. Stir-fry 3 minutes.',
                        'Return chicken to the pan. Add soy sauce and sesame oil. Toss and serve.',
                    ],
                },
                {
                    id: 10,
                    name: 'Mushroom Omelette',
                    description: 'A fluffy three-egg omelette stuffed with sautéed mushrooms and a touch of cheese.',
                    tags: ['breakfast', 'quick', 'eggs'],
                    prepTime: 5,
                    cookTime: 8,
                    servings: 1,
                    categories: ['Breakfast', 'Vegetarian', 'Quick'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Eggs', qty: 3, unit: 'whole', category: 'Dairy' },
                        { name: 'Mushrooms', qty: 0.5, unit: 'cup', category: 'Produce' },
                        { name: 'Butter', qty: 1, unit: 'tbsp', category: 'Dairy' },
                        { name: 'Shredded Cheese', qty: 2, unit: 'tbsp', category: 'Dairy' },
                        { name: 'Chives', qty: 1, unit: 'tbsp', category: 'Produce' },
                    ],
                    instructions: [
                        'Slice mushrooms and sauté in half the butter for 3 minutes. Set aside.',
                        'Whisk eggs with a pinch of salt.',
                        'Melt remaining butter in a non-stick pan over medium heat.',
                        'Pour in eggs. When edges set, lift and tilt pan to let raw egg flow underneath.',
                        'Add mushrooms and cheese to one side. Fold omelette and slide onto a plate.',
                        'Garnish with chives and serve.',
                    ],
                },
                {
                    id: 11,
                    name: 'Apple Walnut Salad',
                    description: 'A crisp autumn salad with sliced apple, candied walnuts, and a honey-dijon dressing.',
                    tags: ['salad', 'apple', 'no-cook', 'quick'],
                    prepTime: 10,
                    cookTime: 0,
                    servings: 2,
                    categories: ['Lunch', 'Salad', 'Vegetarian', 'Quick'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Apple', qty: 1, unit: 'whole', category: 'Produce' },
                        { name: 'Mixed Greens', qty: 3, unit: 'cups', category: 'Produce' },
                        { name: 'Walnuts', qty: 0.25, unit: 'cup', category: 'Snacks' },
                        { name: 'Feta Cheese', qty: 2, unit: 'oz', category: 'Dairy' },
                        { name: 'Honey', qty: 1, unit: 'tsp', category: 'Misc' },
                        { name: 'Dijon Mustard', qty: 1, unit: 'tsp', category: 'Misc' },
                        { name: 'Olive Oil', qty: 2, unit: 'tbsp', category: 'Misc' },
                    ],
                    instructions: [
                        'Thinly slice the apple.',
                        'Whisk together honey, dijon mustard, and olive oil for the dressing.',
                        'Toss greens with dressing in a large bowl.',
                        'Top with apple slices, walnuts, and crumbled feta.',
                        'Serve immediately.',
                    ],
                },
                {
                    id: 12,
                    name: 'Tomato Rice',
                    description: 'Simple one-pot rice cooked in seasoned crushed tomatoes — great as a side or base.',
                    tags: ['vegetarian', 'rice', 'side dish'],
                    prepTime: 5,
                    cookTime: 25,
                    servings: 4,
                    categories: ['Dinner', 'Vegetarian', 'One-Pot'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Rice', qty: 1.5, unit: 'cups', category: 'Grains' },
                        { name: 'Crushed Tomatoes', qty: 1, unit: 'can', category: 'Canned Goods' },
                        { name: 'Onions', qty: 0.5, unit: 'whole', category: 'Produce' },
                        { name: 'Garlic', qty: 2, unit: 'cloves', category: 'Produce' },
                        { name: 'Chicken Broth', qty: 1, unit: 'cup', category: 'Canned Goods' },
                        { name: 'Olive Oil', qty: 1, unit: 'tbsp', category: 'Misc' },
                    ],
                    instructions: [
                        'Sauté diced onion and garlic in olive oil in a medium pot for 3 minutes.',
                        'Add rice and toast for 1 minute, stirring.',
                        'Pour in crushed tomatoes and chicken broth. Season with salt.',
                        'Bring to a boil, then cover and reduce heat to low.',
                        'Cook 18 minutes until liquid is absorbed. Fluff with a fork and serve.',
                    ],
                },
                {
                    id: 13,
                    name: 'Chicken Quesadillas',
                    description: 'Crispy flour tortillas stuffed with seasoned chicken and melted cheese.',
                    tags: ['chicken', 'quick', 'savory'],
                    prepTime: 10,
                    cookTime: 10,
                    servings: 2,
                    categories: ['Lunch', 'Meat', 'Quick'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Chicken', qty: 1, unit: 'lb', category: 'Meat' },
                        { name: 'Tortillas', qty: 4, unit: 'whole', category: 'Grains' },
                        { name: 'Shredded Cheese', qty: 1, unit: 'cup', category: 'Dairy' },
                        { name: 'Peppers', qty: 1, unit: 'whole', category: 'Produce' },
                        { name: 'Sour Cream', qty: 0.25, unit: 'cup', category: 'Dairy' },
                        { name: 'Cumin', qty: 0.5, unit: 'tsp', category: 'Misc' },
                    ],
                    instructions: [
                        'Dice chicken and season with cumin, salt, and pepper. Cook in a skillet until done.',
                        'Slice peppers and sauté in the same pan 3 minutes.',
                        'Lay a tortilla flat, top half with cheese, chicken, and peppers. Fold over.',
                        'Cook in a dry skillet over medium heat 2 minutes per side until golden and crispy.',
                        'Slice into wedges and serve with sour cream.',
                    ],
                },
                {
                    id: 14,
                    name: 'Carrot Ginger Soup',
                    description: 'A velvety blended soup with sweet carrots and warming fresh ginger.',
                    tags: ['vegetarian', 'soup', 'comfort food'],
                    prepTime: 10,
                    cookTime: 30,
                    servings: 4,
                    categories: ['Lunch', 'Soup', 'Vegetarian'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Carrots', qty: 6, unit: 'whole', category: 'Produce' },
                        { name: 'Onions', qty: 1, unit: 'whole', category: 'Produce' },
                        { name: 'Garlic', qty: 2, unit: 'cloves', category: 'Produce' },
                        { name: 'Ginger', qty: 1, unit: 'inch knob', category: 'Produce' },
                        { name: 'Vegetable Broth', qty: 4, unit: 'cups', category: 'Canned Goods' },
                        { name: 'Coconut Milk', qty: 0.5, unit: 'cup', category: 'Canned Goods' },
                        { name: 'Olive Oil', qty: 1, unit: 'tbsp', category: 'Misc' },
                    ],
                    instructions: [
                        'Peel and chop carrots. Dice onion. Mince garlic and ginger.',
                        'Sauté onion in olive oil over medium heat 4 minutes.',
                        'Add garlic and ginger, cook 1 minute.',
                        'Add carrots and broth. Bring to a boil, then simmer 20 minutes until carrots are soft.',
                        'Blend until smooth using an immersion blender.',
                        'Stir in coconut milk, adjust seasoning, and serve.',
                    ],
                },
                {
                    id: 15,
                    name: 'Beef and Rice Bowls',
                    description: 'Seasoned ground beef over fluffy white rice with a savory soy-garlic glaze.',
                    tags: ['beef', 'rice', 'quick', 'savory'],
                    prepTime: 5,
                    cookTime: 20,
                    servings: 4,
                    categories: ['Dinner', 'Meat', 'Quick'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Ground Beef', qty: 1, unit: 'lb', category: 'Meat' },
                        { name: 'Rice', qty: 2, unit: 'cups', category: 'Grains' },
                        { name: 'Garlic', qty: 3, unit: 'cloves', category: 'Produce' },
                        { name: 'Soy Sauce', qty: 3, unit: 'tbsp', category: 'Misc' },
                        { name: 'Brown Sugar', qty: 1, unit: 'tbsp', category: 'Misc' },
                        { name: 'Sesame Oil', qty: 1, unit: 'tsp', category: 'Misc' },
                        { name: 'Green Onions', qty: 2, unit: 'stalks', category: 'Produce' },
                    ],
                    instructions: [
                        'Cook rice according to package directions.',
                        'Brown ground beef in a skillet over medium-high heat, breaking up clumps.',
                        'Add minced garlic and cook 1 minute.',
                        'Stir in soy sauce, brown sugar, and sesame oil. Simmer 3 minutes.',
                        'Serve beef mixture over rice, garnished with sliced green onions.',
                    ],
                },
                {
                    id: 16,
                    name: 'Banana Yogurt Pancakes',
                    description: 'Fluffy pancakes with mashed banana and yogurt folded into the batter.',
                    tags: ['breakfast', 'quick'],
                    prepTime: 5,
                    cookTime: 15,
                    servings: 2,
                    categories: ['Breakfast', 'Quick'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Yogurt', qty: 0.5, unit: 'cup', category: 'Dairy' },
                        { name: 'Eggs', qty: 1, unit: 'whole', category: 'Dairy' },
                        { name: 'Flour', qty: 0.75, unit: 'cup', category: 'Grains' },
                        { name: 'Milk', qty: 0.25, unit: 'cup', category: 'Dairy' },
                        { name: 'Baking Powder', qty: 1, unit: 'tsp', category: 'Misc' },
                        { name: 'Butter', qty: 1, unit: 'tbsp', category: 'Dairy' },
                    ],
                    instructions: [
                        'Whisk together yogurt, egg, and milk in a bowl.',
                        'Stir in flour and baking powder until just combined — do not overmix.',
                        'Heat butter in a non-stick skillet over medium heat.',
                        'Pour ¼ cup of batter per pancake. Cook until bubbles form, then flip.',
                        'Cook 1–2 more minutes until golden. Serve with maple syrup or fresh fruit.',
                    ],
                },
                {
                    id: 17,
                    name: 'Strawberry Avocado Toast',
                    description: 'Toasted bread topped with smashed avocado and fresh strawberry slices.',
                    tags: ['breakfast', 'quick', 'no-cook', 'strawberry', 'bread'],
                    prepTime: 5,
                    cookTime: 2,
                    servings: 1,
                    categories: ['Breakfast', 'Quick'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Bread', qty: 2, unit: 'slices', category: 'Grains' },
                        { name: 'Avocado', qty: 1, unit: 'whole', category: 'Produce' },
                        { name: 'Strawberries', qty: 4, unit: 'whole', category: 'Produce' },
                        { name: 'Lemon Juice', qty: 1, unit: 'tsp', category: 'Produce' },
                        { name: 'Red Pepper Flakes', qty: 1, unit: 'pinch', category: 'Misc' },
                    ],
                    instructions: [
                        'Toast bread to your liking.',
                        'Mash avocado with lemon juice, salt, and pepper.',
                        'Spread avocado on toast.',
                        'Slice strawberries and layer on top.',
                        'Finish with a pinch of red pepper flakes.',
                    ],
                },
                {
                    id: 18,
                    name: 'Pepper and Egg Scramble',
                    description: 'A quick, colorful scrambled egg skillet with sautéed bell peppers and onions.',
                    tags: ['breakfast', 'quick', 'eggs'],
                    prepTime: 5,
                    cookTime: 10,
                    servings: 2,
                    categories: ['Breakfast', 'Vegetarian', 'Quick'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Eggs', qty: 4, unit: 'whole', category: 'Dairy' },
                        { name: 'Peppers', qty: 2, unit: 'whole', category: 'Produce' },
                        { name: 'Onions', qty: 0.5, unit: 'whole', category: 'Produce' },
                        { name: 'Butter', qty: 1, unit: 'tbsp', category: 'Dairy' },
                        { name: 'Shredded Cheese', qty: 0.25, unit: 'cup', category: 'Dairy' },
                    ],
                    instructions: [
                        'Dice peppers and onion.',
                        'Melt butter in a skillet over medium heat. Sauté peppers and onion 4 minutes.',
                        'Whisk eggs with salt and pepper. Pour over vegetables.',
                        'Stir gently as eggs cook, about 3 minutes.',
                        'Top with shredded cheese, let melt, and serve.',
                    ],
                },
                {
                    id: 19,
                    name: 'Chicken and Rice Casserole',
                    description: 'A creamy baked casserole with tender chicken, rice, and a golden crust.',
                    tags: ['chicken', 'rice', 'comfort food', 'baked'],
                    prepTime: 10,
                    cookTime: 50,
                    servings: 6,
                    categories: ['Dinner', 'Meat', 'Casserole', 'Comfort Food', 'Baked'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Chicken', qty: 2, unit: 'lbs', category: 'Meat' },
                        { name: 'Rice', qty: 1.5, unit: 'cups', category: 'Grains' },
                        { name: 'Chicken Broth', qty: 2, unit: 'cups', category: 'Canned Goods' },
                        { name: 'Milk', qty: 1, unit: 'cup', category: 'Dairy' },
                        { name: 'Onions', qty: 1, unit: 'whole', category: 'Produce' },
                        { name: 'Garlic', qty: 2, unit: 'cloves', category: 'Produce' },
                        { name: 'Butter', qty: 2, unit: 'tbsp', category: 'Dairy' },
                    ],
                    instructions: [
                        'Preheat oven to 375°F. Dice onion and mince garlic.',
                        'Sauté onion and garlic in butter in an oven-safe pot 3 minutes.',
                        'Add rice, broth, and milk. Stir to combine.',
                        'Nestle chicken pieces into the rice mixture. Season with salt and pepper.',
                        'Cover tightly and bake 45 minutes until rice is cooked and chicken is tender.',
                        'Let rest 5 minutes before serving.',
                    ],
                },
                {
                    id: 20,
                    name: 'Strawberry Shortcake',
                    description: 'Sweet biscuit-style shortcakes layered with macerated strawberries and whipped cream.',
                    tags: ['dessert', 'strawberry', 'baked'],
                    prepTime: 20,
                    cookTime: 15,
                    servings: 6,
                    categories: ['Dessert', 'Baked'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Strawberries', qty: 2, unit: 'cups', category: 'Produce' },
                        { name: 'Flour', qty: 2, unit: 'cups', category: 'Grains' },
                        { name: 'Butter', qty: 6, unit: 'tbsp', category: 'Dairy' },
                        { name: 'Milk', qty: 0.75, unit: 'cup', category: 'Dairy' },
                        { name: 'Sugar', qty: 0.5, unit: 'cup', category: 'Misc' },
                        { name: 'Baking Powder', qty: 2, unit: 'tsp', category: 'Misc' },
                        { name: 'Heavy Cream', qty: 1, unit: 'cup', category: 'Dairy' },
                    ],
                    instructions: [
                        'Hull and slice strawberries. Toss with 2 tbsp sugar and let sit 15 minutes.',
                        'Preheat oven to 425°F.',
                        'Mix flour, remaining sugar, and baking powder. Cut in cold butter until crumbly.',
                        'Stir in milk until dough just comes together. Drop onto a baking sheet.',
                        'Bake 13–15 minutes until golden.',
                        'Whip cream until soft peaks form.',
                        'Split shortcakes, layer with strawberries and whipped cream.',
                    ],
                },
            ],

            generatedRecipes: [
                {
                    id: 'g1',
                    name: 'Apple Yogurt Parfait',
                    description: 'A quick layered parfait using fresh apple slices and creamy yogurt from your fridge.',
                    tags: ['quick', 'no-cook', 'breakfast'],
                    prepTime: 5,
                    cookTime: 0,
                    servings: 1,
                    savedToBook: false,
                    categories: ['Breakfast', 'Quick'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Yogurt', qty: 1, unit: 'cup', category: 'Dairy' },
                        { name: 'Apple', qty: 1, unit: 'whole', category: 'Produce' },
                        { name: 'Honey', qty: 1, unit: 'tsp', category: 'Misc' },
                        { name: 'Granola', qty: 0.25, unit: 'cup', category: 'Grains' },
                    ],
                    instructions: [
                        'Core and dice the apple into small cubes.',
                        'Spoon half the yogurt into a bowl or glass.',
                        'Add a layer of diced apple and granola.',
                        'Repeat with remaining yogurt and toppings.',
                        'Drizzle with honey and serve.',
                    ],
                },
                {
                    id: 'g2',
                    name: 'Honey Garlic Chicken Skillet',
                    description: 'Quick pan-seared chicken glazed with honey and garlic — great way to use up chicken before it turns.',
                    tags: ['chicken', 'quick', 'savory'],
                    prepTime: 5,
                    cookTime: 20,
                    servings: 2,
                    savedToBook: false,
                    categories: ['Dinner', 'Meat', 'Quick'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Chicken', qty: 1, unit: 'lb', category: 'Meat' },
                        { name: 'Garlic', qty: 3, unit: 'cloves', category: 'Produce' },
                        { name: 'Honey', qty: 2, unit: 'tbsp', category: 'Misc' },
                        { name: 'Butter', qty: 1, unit: 'tbsp', category: 'Dairy' },
                        { name: 'Soy Sauce', qty: 1, unit: 'tbsp', category: 'Misc' },
                    ],
                    instructions: [
                        'Season chicken with salt and pepper.',
                        'Sear in a hot skillet over medium-high heat, 6 minutes per side. Set aside.',
                        'Melt butter in the same pan, add minced garlic and cook 1 minute.',
                        'Stir in honey and soy sauce, simmer 2 minutes.',
                        'Return chicken to pan, coat in glaze, and serve.',
                    ],
                },
                {
                    id: 'g3',
                    name: 'Strawberry French Toast',
                    description: 'Classic French toast topped with fresh strawberries — uses up both the bread and berries expiring soon.',
                    tags: ['breakfast', 'quick', 'strawberry'],
                    prepTime: 5,
                    cookTime: 10,
                    servings: 2,
                    savedToBook: false,
                    categories: ['Breakfast', 'Quick'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Bread', qty: 4, unit: 'slices', category: 'Grains' },
                        { name: 'Milk', qty: 0.25, unit: 'cup', category: 'Dairy' },
                        { name: 'Eggs', qty: 2, unit: 'whole', category: 'Dairy' },
                        { name: 'Strawberries', qty: 0.5, unit: 'cup', category: 'Produce' },
                        { name: 'Butter', qty: 1, unit: 'tbsp', category: 'Dairy' },
                    ],
                    instructions: [
                        'Whisk eggs and milk together in a shallow bowl.',
                        'Melt butter in a skillet over medium heat.',
                        'Dip each bread slice in the egg mixture and cook 2–3 minutes per side until golden.',
                        'Slice strawberries and layer on top of the toast.',
                        'Serve warm with maple syrup or a dusting of powdered sugar.',
                    ],
                },
                {
                    id: 'g4',
                    name: 'Creamy Milk & Apple Oatmeal',
                    description: 'Warm oatmeal cooked in milk with sautéed apple — uses up the milk and apples before they go.',
                    tags: ['breakfast', 'quick', 'apple'],
                    prepTime: 3,
                    cookTime: 8,
                    servings: 1,
                    savedToBook: false,
                    categories: ['Breakfast', 'Quick'],
                    source: 'ai',
                    ingredients: [
                        { name: 'Milk', qty: 1, unit: 'cup', category: 'Dairy' },
                        { name: 'Apple', qty: 1, unit: 'whole', category: 'Produce' },
                        { name: 'Oats', qty: 0.5, unit: 'cup', category: 'Grains' },
                        { name: 'Cinnamon', qty: 0.25, unit: 'tsp', category: 'Misc' },
                        { name: 'Honey', qty: 1, unit: 'tsp', category: 'Misc' },
                    ],
                    instructions: [
                        'Dice the apple into small cubes.',
                        'Combine oats and milk in a small saucepan over medium heat.',
                        'Cook, stirring, until thickened — about 5 minutes.',
                        'Stir in apple, cinnamon, and honey.',
                        'Cook 2 more minutes and serve warm.',
                    ],
                },
            ],

            //
            //new objects
            newCategory: {
                name: ''
            },
            //
            // general
            searchQuery: '',
            isDesktop: window.innerWidth >= 1400,
            isMobile: window.innerWidth < 1400,
            //edit item modal
            showEditModal: false,
            itemToEdit: null,
            productOfEditItem: null,
            units: ['day(s)', 'week(s)', 'month(s)', 'year(s)'],
            showAddRecipeModal: false,
            showImportUrlModal: false,
            //
            // add item modal
            modalMode: 'pantry',
            showAddModal: false,
            selectedCategory: null,
            //
            // grocery - organize
            selectedCategoryGrocery: { name: '' },
            showEditCatModal: false,
            editCategoryName: '',
            showAddCatModal: false,
            //
            // user category overrides - idea and implementation by claude
            userOverrides: {},
            selectedCategoryMove: null,
            showCategoryDropdown: false,
            restockShoppingList: [],
            saveState: null,
            newlyAddedIngredients: [],
            //
            checkAll: false,
            deletedItemToast: null,
            toastTimer: null,

            // recipes
            recipeMode: 'book',
            recipeBookSearch: '',
            selectedBookRecipe: null,
            // discover
            selectedDiscoverRecipe: null,
            discoverPrompt: '',
            // recipe categories & filtering
            recipeCategories: [
                'Soup', 'Salad', 'Sandwich', 'Pasta', 'Stew', 'Casserole',
                'Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack', 'Drink',
                'Vegetarian', 'Vegan', 'Meat', 'Seafood',
                'Quick', 'Slow Cooker', 'One-Pot',
                'Comfort Food', 'Baked', 'Spicy', 'International',
            ],
            selectedRecipeCategories: [],
            showAddRecipeCategoryInput: false,
            managingRecipeCats: false,
            editingRecipeCat: null,
            editingRecipeCatName: '',
            recipePage: 1,
            recipesPerPage: 12,
        };
    },

    // methods: usually "events" triggered by v-on:
    methods: {

        // ── User overrides ────────────────────────────────────────
        learnCategoryOverride(itemName, categoryName) {
            const key = itemName.trim().toLowerCase();
            if (!key || !categoryName) return;
            this.userOverrides[key] = categoryName;
        },

        // checks if the user had an override for this item, if so return the override and dont query further - written by claude
        getCategoryForItem(name) {
            const key = name.trim().toLowerCase();
            if (this.userOverrides[key]) return this.userOverrides[key];
            return getIngredientCategory(name);
        },

        // ── Category management ───────────────────────────────────
        openEditCatModal(category) {
            this.selectedCategoryGrocery = category;
            this.editCategoryName = category.name;
            this.showEditCatModal = true;
        },

        deleteCategory() {
            //if its a default category dont do anything
            if (!this.selectedCategoryGrocery.custom) return;
            //move the category items into misc
            this.pantry.products.forEach(p => {
                if (p.category === this.selectedCategoryGrocery.name) {
                    p.category = 'Misc';
                    p.batch.forEach(i => { i.category = 'Misc'; });
                }
            });
            this.shoppingList.products.forEach(p => {
                if (p.category === this.selectedCategoryGrocery.name) p.category = 'Misc';
            });
            const index = this.categories.findIndex(c => c.name === this.selectedCategoryGrocery.name);
            this.selectedCategoryGrocery = { name: '' };
            this.categories.splice(index, 1);
            this.isPanelVisible = false;
            this.updateRestockShoppingList();
        },

        saveCategory() {
            if (!this.selectedCategoryGrocery.custom) return;
            const oldName = this.selectedCategoryGrocery.name;
            const newName = this.editCategoryName.trim();
            if (!newName || oldName === newName) return;
            this.pantry.products.forEach(p => {
                if (p.category === oldName) {
                    p.category = newName;
                    p.batch.forEach(i => { i.category = newName; });
                }
            });
            this.shoppingList.products.forEach(p => {
                if (p.category === oldName) p.category = newName;
            });
            // migrate any overrides pointing at the old name
            for (const key in this.userOverrides) {
                if (this.userOverrides[key] === oldName) this.userOverrides[key] = newName;
            }
            this.selectedCategoryGrocery.name = newName;
        },

        getNextCategoryId() {
            if (this.categories.length === 0) return 1;
            return Math.max(...this.categories.map(c => c.id)) + 1;
        },

        submitNewCategory(name) {
            const id = this.getNextCategoryId();
            this.categories.unshift({ id, name, products: [], custom: true });
            this.showAddCatModal = false;
        },

        editProduct(product, item) {
            this.itemToEdit = item;
            this.productOfEditItem = product;
            this.showEditModal = true;
        },


        categoryChanged() {
            if (this.itemToEdit.category != this.productOfEditItem.category) {
                this.learnCategoryOverride(this.itemToEdit.name, this.itemToEdit.category);
                let oldProduct = this.productOfEditItem;
                const indexInBatch = this.productOfEditItem.batch.findIndex(b => b.id === this.itemToEdit.id);
                if (indexInBatch !== -1) {
                    const [movedItem] = this.productOfEditItem.batch.splice(indexInBatch, 1);

                    let targetProduct = this.pantry.products.find(p =>
                        p.name === movedItem.name && p.category === movedItem.category
                    );

                    if (targetProduct) {
                        this.productOfEditItem = targetProduct
                        targetProduct.batch.push(movedItem);
                    } else {
                        const newProductId = this.pantry.products.length
                            ? Math.max(...this.pantry.products.map(p => p.id)) + 1
                            : 1;
                        targetProduct = {
                            id: newProductId,
                            name: movedItem.name,
                            category: movedItem.category,
                            restock: false,
                            restockQty: 1,
                            isOpen: false,
                            batch: [movedItem]
                        };


                        const originalProductIndex = this.pantry.products.findIndex(p => p.id === this.productOfEditItem.id);
                        if (originalProductIndex !== -1) {
                            this.pantry.products.splice(originalProductIndex + 1, 0, targetProduct);
                            this.productOfEditItem = targetProduct
                        } else {
                            this.pantry.products.push(targetProduct);
                            this.productOfEditItem = targetProduct
                        }
                    }

                    if (oldProduct.batch.length === 0) {
                        const indexProduct = this.pantry.products.findIndex(p => p.id === oldProduct.id);
                        if (indexProduct !== -1) {
                            this.pantry.products.splice(indexProduct, 1);
                        }
                    }
                    else if (oldProduct.batch.length === 1) {
                        oldProduct.isOpen = false;
                    }
                }
            }
        },

        stopEditingName(item, product) {
            let oldProduct = product;
            const indexInBatch = product.batch.findIndex(b => b.id === item.id);

            if (indexInBatch !== -1) {
                const [movedItem] = product.batch.splice(indexInBatch, 1);

                let targetProduct = this.pantry.products.find(p =>
                    p.name === movedItem.name && p.category === movedItem.category
                );

                if (targetProduct) {
                    this.productOfEditItem = targetProduct;
                    targetProduct.batch.push(movedItem);
                } else {
                    const newProductId = this.pantry.products.length
                        ? Math.max(...this.pantry.products.map(p => p.id)) + 1
                        : 1;
                    targetProduct = {
                        id: newProductId,
                        name: movedItem.name,
                        category: movedItem.category,
                        restock: false,
                        restockQty: 1,
                        isOpen: false,
                        batch: [movedItem]
                    };

                    const originalProductIndex = this.pantry.products.findIndex(p => p.id === oldProduct.id);
                    if (originalProductIndex !== -1) {
                        this.pantry.products.splice(originalProductIndex + 1, 0, targetProduct);
                        this.productOfEditItem = targetProduct;
                    } else {
                        this.pantry.products.push(targetProduct);
                        this.productOfEditItem = targetProduct;
                    }
                }

                if (oldProduct.batch.length === 0) {
                    const indexProduct = this.pantry.products.findIndex(p => p.id === oldProduct.id);
                    if (indexProduct !== -1) {
                        this.pantry.products.splice(indexProduct, 1);
                    }
                } else if (oldProduct.batch.length === 1) {
                    oldProduct.isOpen = false;
                }
            }
        },

        deleteProduct(product) {
            const index = this.pantry.products.findIndex(p => p === product);
            if (index !== -1) this.pantry.products.splice(index, 1);
        },

        deleteItem(item, product) {
            const productIndex = this.pantry.products.findIndex(
                p => p.name === product.name
            )
            const targetProduct = this.pantry.products[productIndex]
            const itemIndex = targetProduct.batch.findIndex(
                i => i.name === item.name
            )
            targetProduct.batch.splice(itemIndex, 1)

            if (targetProduct.batch.length === 0) {
                this.pantry.products.splice(productIndex, 1)
            }
            else if (targetProduct.batch.length === 1) {
                targetProduct.isOpen = false
            }
        },


        openAddModal(mode) {
            this.modalMode = mode;
            this.showAddModal = true;
        },

        handleAddItem({ name, quantity, mode }) {
            const catName = this.getCategoryForItem(name);
            const category = this.categories.find(c => c.name === catName)
                ?? this.categories.find(c => c.name === 'Misc')
                ?? this.categories[0];
            if (mode === 'pantry') {
                this.addToPantry(name, category, quantity);
            } else {
                this.addToShoppingList(name, category, quantity);
            }
        },

        addToPantry(name, category, quantity) {
            let matchProduct = this.pantry.products.find(p => p.name === name && p.category === category.name);
            const newItems = [];
            const now = new Date();

            for (let i = 0; i < quantity; i++) {
                newItems.push({
                    id: crypto.randomUUID(),
                    name: name,
                    category: category.name,
                    dateAdded: now,
                    expiration: new Date(now.getTime() + (7 * 24 * 60 * 60 * 1000) * 2), // 7 days default
                    qty: 100
                });
            }

            if (matchProduct) {
                matchProduct.batch.unshift(...newItems);
            } else {
                const newProduct = {
                    id: crypto.randomUUID(),
                    name: name,
                    category: category.name,
                    restock: false,
                    restockQty: 1,
                    isOpen: false,
                    batch: newItems
                };
                this.pantry.products.unshift(newProduct);
            }

            this.showAddModal = false;
        },

        addToShoppingList(name, newCategory, quantity) {
            let matchItem = null
            for (const category of this.sortedByCat) {
                matchItem = category.products.find(
                    p => p.name === name && p.category === newCategory.name
                );
                if (matchItem) break;
            }

            if (matchItem) {
                matchItem.qty += quantity

            }
            else {
                let newThing = ({
                    id: crypto.randomUUID(),
                    name: name,
                    qty: quantity,
                    category: newCategory.name,
                    expiration: null,
                    action: false,
                    bought: false,
                    durationValue: 2,
                    selectedUnit: 1,
                })
                this.shoppingList.products = [...this.shoppingList.products, newThing];
            }

            this.showAddModal = false;
        },

        isIngredientInPantry(name) {
            const key = name.trim().toLowerCase();
            return this.pantry.products.some(p => p.name.trim().toLowerCase() === key);
        },

        isIngredientOnShoppingList(name) {
            const key = name.trim().toLowerCase();
            return this.shoppingList.products.some(p => p.name.trim().toLowerCase() === key);
        },

        addRecipeToGroceryList(recipe) {
            const newItems = [];
            recipe.ingredients.forEach(ingredient => {
                if (this.isIngredientInPantry(ingredient.name)) return;
                const wasOnList = this.isIngredientOnShoppingList(ingredient.name);
                const catName = this.getCategoryForItem(ingredient.name);
                const category = this.categories.find(c => c.name === catName)
                    ?? this.categories.find(c => c.name === 'Misc')
                    ?? this.categories[0];
                this.addToShoppingList(ingredient.name, category, 1);
                if (!wasOnList) newItems.push(ingredient.name);
            });
            this.newlyAddedIngredients = newItems;
            setTimeout(() => {
                this.newlyAddedIngredients = [];
            }, newItems.length * 150 + 600);
        },

        toggleCategoryDropdown() {
            this.showCategoryDropdown = !this.showCategoryDropdown
        },

        selectCategory(category) {
            this.selectedCategory = category;
            this.showCategoryDropdown = false
        },

        selectCategoryGrocery(category) {
            if (this.selectedCategoryGrocery && this.selectedCategoryGrocery.id === category.id) {
                this.selectedCategoryGrocery = { name: '' };
            }
            else {
                this.selectedCategoryGrocery = category;
            }
        },


        lowerQty(product) {
            if (product.qty > 1) {
                product.qty--;
            } else {
                // Delete the item and show undo toast
                const index = this.shoppingList.products.findIndex(p => p.id === product.id);
                if (index === -1) return;
                const [removed] = this.shoppingList.products.splice(index, 1);

                if (this.toastTimer) clearTimeout(this.toastTimer);
                this.deletedItemToast = { item: removed, index };
                this.toastTimer = setTimeout(() => { this.deletedItemToast = null; }, 5000);
            }
        },

        undoDelete() {
            if (!this.deletedItemToast) return;
            clearTimeout(this.toastTimer);
            this.shoppingList.products.splice(this.deletedItemToast.index, 0, this.deletedItemToast.item);
            this.deletedItemToast = null;
        },

        dismissToast() {
            clearTimeout(this.toastTimer);
            this.deletedItemToast = null;
        },

        increaseQty(product) {
            product.qty++
        },

        handleResize() {
            this.isDesktop = window.innerWidth >= 1400;
            this.isMobile = window.innerWidth < 1400;
        },

        updateRestockShoppingList() {
            this.restockShoppingList = this.pantry.products
                .filter(p => p.restock === true)
                .map(item => ({
                    id: crypto.randomUUID(),
                    name: item.name,
                    category: item.category,
                    qty: item.restockQty || 1,
                    notes: '',
                    originalPantryItem: item,
                    action: false,
                    bought: false,
                    durationValue: 2,
                    selectedUnit: 1,
                }));
        },

        updateMoveCat(catName) {
            this.selectedCategoryMove = this.categories.find(c => c.name == catName)
        },

        runAction() {
            if (this.saveState == 'delete') {

                this.filteredShoppingList.forEach(item => {
                    if (item.action && item.originalPantryItem) {
                        item.originalPantryItem.restock = false;
                    }
                });

                this.shoppingList.products = this.shoppingList.products.filter(item => !item.action);
                this.restockShoppingList = this.restockShoppingList.filter(item => !item.action);
            }
            else if (this.saveState == 'move') {
                this.filteredShoppingList.forEach(item => {
                    if (item.action) {
                        this.learnCategoryOverride(item.name, this.selectedCategoryMove.name);
                        item.category = this.selectedCategoryMove.name;
                        item.action = false;
                    }
                });
            }
        },




        checkAllMethod() {
            this.checkAll = !this.checkAll
            if (this.checkAll == true) {
                this.sortedByCat.forEach(c => {
                    c.products.forEach(i => {
                        i.bought = true;
                    })
                })
            }
            else {
                this.sortedByCat.forEach(c => {
                    c.products.forEach(i => {
                        i.bought = false;
                    })
                })
            }
        },

        addBoughtToPantry() {
            this.boughtItems.forEach(c => {
                c.products.forEach(p => {

                    let matchProduct = this.pantry.products.find(product => product.name === p.name && product.category === p.category);
                    const newItems = [];
                    const now = new Date();

                    for (let i = 0; i < p.qty; i++) {
                        newItems.push({
                            id: crypto.randomUUID(),
                            name: p.name,
                            category: p.category,
                            dateAdded: now,
                            expiration: computeExpirationDate(p.durationValue, this.units[p.selectedUnit]),
                            qty: 100
                        });
                    }

                    if (matchProduct) {
                        matchProduct.batch.unshift(...newItems);
                    } else {
                        const newProduct = {
                            id: crypto.randomUUID(),
                            name: p.name,
                            category: p.category,
                            restock: false,
                            restockQty: 1,
                            isOpen: false,
                            batch: newItems
                        };
                        this.pantry.products.unshift(newProduct);
                    }
                })
            })

            this.shoppingList.products = this.shoppingList.products.filter(p => !p.bought);
            this.updateRestockShoppingList()

        },

        updateExpiration(product) {
            const unit = this.units[product.selectedUnit];
            product.expiration = computeExpirationDate(product.durationValue, unit);
        },

        handleOutsideClick(event) {
            let menu = this.$refs.categoryMenu;
            if (!menu.contains(event.target)) {
                this.showCategoryDropdown = false;
            }
        },

        changeSaveState(state) {
            if (this.saveState === state) {
                this.saveState = null;
                this.filteredShoppingList.forEach(p => p.action = false);
            } else {
                this.filteredShoppingList.forEach(p => p.action = false);
                this.saveState = state;
            }
        },

        runActionAndReset() {
            this.runAction();
            this.saveState = null;
        },

        //generates random colors for placeholder - created by claude
        recipeCardStyle(recipe) {
            const string = recipe.name || String(recipe.id);
            let hash = 0;
            for (let i = 0; i < string.length; i++) {
                hash = string.charCodeAt(i) + ((hash << 5) - hash);
                hash |= 0;
            }
            // Constrain hue to earthy warm range: terracotta → amber → gold → sage green
            const hue = 20 + (Math.abs(hash) % 150);
            return {
                background: `linear-gradient(135deg, hsla(${hue}, 45%, 40%, 0.28), hsla(${hue + 25}, 40%, 35%, 0.22))`
            };
        },


        // click and unclick category
        toggleRecipeCategoryFilter(cat) {
            const idx = this.selectedRecipeCategories.indexOf(cat);
            if (idx === -1) this.selectedRecipeCategories.push(cat);
            else this.selectedRecipeCategories.splice(idx, 1);
            //reset page so they can see new results
            this.recipePage = 1;
        },

        addRecipeCategory(name) {
            if (name && !this.recipeCategories.includes(name)) {
                this.recipeCategories.push(name);
            }
        },

        deleteRecipeCategory(cat) {
            this.recipeCategories = this.recipeCategories.filter(c => c !== cat);
            this.selectedRecipeCategories = this.selectedRecipeCategories.filter(c => c !== cat);
        },

        submitNewRecipe({ name, description, servings, prepTime, cookTime, categories, ingredients, steps }) {
            const newId = this.recipes.length > 0 ? Math.max(...this.recipes.map(r => r.id)) + 1 : 1;
            const newRecipe = {
                id: newId,
                name,
                description,
                servings,
                prepTime,
                cookTime,
                categories,
                source: 'manual',
                ingredients: ingredients ?? [],
                instructions: steps ?? [],
                notes: '',
                photo: null,
                savedAt: new Date(),
            };
            (categories || []).forEach(cat => this.addRecipeCategory(cat));
            this.recipes.push(newRecipe);
            this.recipeMode = 'book';
            this.selectedBookRecipe = newRecipe;
        },

        saveToBook(recipe) {
            if (recipe.savedToBook) return;
            const { savedToBook, ...recipeData } = recipe;
            const newId = this.recipes.length > 0 ? Math.max(...this.recipes.map(r => r.id)) + 1 : 1;
            (recipeData.categories || []).forEach(cat => this.addRecipeCategory(cat));
            this.recipes.push({ ...recipeData, id: newId, notes: '', photo: null, savedAt: new Date() });
            recipe.savedToBook = true;
        },

    },

    // computed: values that are updated and cached if dependencies change
    computed: {
        pantryTable() {
            if (this.selectedCategory == null) {
                if (this.searchQuery.trim() !== '') {
                    let query = this.searchQuery.toLowerCase();

                    let productMatch = this.pantry.products.filter(product => product.name.toLowerCase().includes(query))
                    return productMatch;
                }
                return this.pantry.products

            }
            else {
                let filteredPantry = this.pantry.products.filter(p => p.category == this.selectedCategory.name)
                if (this.searchQuery.trim() !== '') {
                    let query = this.searchQuery.toLowerCase();

                    let productMatch = filteredPantry.filter(product => product.name.toLowerCase().includes(query))
                    return productMatch;
                }
                return filteredPantry;
            }
        },

        filteredShoppingList() {

            const combined = [
                ...this.shoppingList.products,
                ...this.restockShoppingList
            ];

            if (!this.selectedCategoryGrocery.name) {
                return combined;
            }

            return combined.filter(p =>
                p.category === this.selectedCategoryGrocery.name
            );
        },
        moveCategories() {
            return this.categories.filter(cat =>
                cat.name !== this.selectedCategoryGrocery.name
            )
        },

        sortedByCat() {

            let sortedArray = this.categories.map(c => ({
                ...c,
                products: []
            }));

            this.shoppingList.products.forEach(p => {
                let category = sortedArray.find(c => c.name === p.category);
                if (category) category.products.push(p);
            });


            this.restockShoppingList.forEach(p => {
                let category = sortedArray.find(c => c.name === p.category);
                if (category) category.products.push(p);
            });

            return sortedArray;
        },
        boughtItems() {
            return this.sortedByCat
                .map(c => ({
                    ...c,
                    products: c.products.filter(i => i.bought)
                }))
                .filter(c => c.products.length > 0);
        },
        checkedCount() {
            return this.filteredShoppingList.filter(p => p.action).length;
        },

        confirmLabel() {
            const n = this.checkedCount;
            if (this.saveState === 'delete') return `Delete ${n} item${n !== 1 ? 's' : ''}`;
            if (this.saveState === 'move') return `Move ${n} item${n !== 1 ? 's' : ''}`;
            return '';
        },

        confirmVisible() {
            return this.saveState !== null && this.checkedCount > 0;
        },

        recentlySaved() {
            return [...this.recipes]
                .filter(r => r.savedAt)
                .sort((a, b) => b.savedAt - a.savedAt)
                .slice(0, 4);
        },

        //search recipes
        filteredBookRecipes() {
            let results = [...this.recipes];
            const q = this.recipeBookSearch.toLowerCase();
            if (q) results = results.filter(r => r.name.toLowerCase().includes(q));
            if (this.selectedRecipeCategories.length > 0) {
                results = results.filter(r =>
                    this.selectedRecipeCategories.every(cat => (r.categories || []).includes(cat))
                );
            }
            return results.sort((a, b) => a.name.localeCompare(b.name));
        },

        recipePageCount() {
            return Math.max(1, Math.ceil(this.filteredBookRecipes.length / this.recipesPerPage));
        },

        paginatedBookRecipes() {
            const start = (this.recipePage - 1) * this.recipesPerPage;
            return this.filteredBookRecipes.slice(start, start + this.recipesPerPage);
        },

        expiringPantryItems() {
            const today = new Date();
            const cutoff = new Date(today);
            cutoff.setDate(today.getDate() + 7);
            const seen = new Set();
            const items = [];
            this.pantry.products.forEach(p => {
                p.batch.forEach(b => {
                    const daysUntil = Math.ceil((b.expiration - today) / (1000 * 60 * 60 * 24));
                    if (daysUntil <= 7 && !seen.has(b.name)) {
                        seen.add(b.name);
                        items.push({ name: b.name, daysUntil });
                    }
                });
            });
            //use 5 items expiring the soonest
            return items.sort((a, b) => a.daysUntil - b.daysUntil).slice(0, 5);
        },



    },

    //mounted:  called after the instance has been mounted,
    mounted: function () {
        window.addEventListener('resize', this.handleResize);
        this.updateRestockShoppingList()

        document.addEventListener('click', this.handleOutsideClick);
    },
    beforeDestroy() {
        document.removeEventListener('click', this.handleOutsideClick);
        window.removeEventListener('resize', this.handleResize);
        this.addCat = false;
    },

    // watch:   calls the function if the value changes
    // https://travishorn.com/add-localstorage-to-your-vue-app-in-2-lines-of-code-56eb2c9f371b
    watch: {
        recipeBookSearch() { this.recipePage = 1; },

        //animate recipe grid so it doesn't jump around when you toggle categories
        selectedRecipeCategories() {
            const el = this.$refs.recipeGrid;
            if (!el) return;
            const fromHeight = el.offsetHeight;
            this.$nextTick(() => {
                el.style.transition = 'none';
                el.style.height = 'auto';
                const toHeight = el.offsetHeight;
                el.style.height = fromHeight + 'px';
                void el.offsetHeight; // force reflow
                el.style.transition = '';
                el.style.height = toHeight + 'px';
                el.addEventListener('transitionend', () => {
                    el.style.height = 'auto';
                }, { once: true });
            });
        },
    },

});

export default app;
