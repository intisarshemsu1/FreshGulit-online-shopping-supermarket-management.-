
"use strict";

var defaultProducts = [
    {name:"Banana",price:80,category:"Produce",image:"img/banana..jpeg"},
    {name:"Avocado",price:60,category:"Produce",image:"img/Avocado.jpeg"},
    {name:"Orange",price:120,category:"Produce",image:"img/orange.jpeg"},
    {name:"Tomato",price:70,category:"Produce",image:"img/tomato.jpeg"},
    {name:"Carrot",price:65,category:"Produce",image:"img/carrot.jpeg"},
    {name:"Potato",price:55,category:"Produce",image:"img/potato.jpeg"},
    {name:"Apple",price:180,category:"Produce",image:"img/apple.jpeg"},
    {name:"Onion",price:90,category:"Produce",image:"img/onion.jpeg"},
    {name:"Cabbage",price:75,category:"Produce",image:"img/cabbage.jpeg"},
    {name:"Strawberry",price:150,category:"Produce",image:"img/strawberry.jpeg"},
    {name:"Pineapple", price:180, category:"Produce", image:"img/pineapple.jpeg"},
    {name:"Mango", price:150, category:"Produce", image:"img/mango.jpeg"},
    {name:"Watermelon", price:250, category:"Produce", image:"img/watermelon.jpeg"},
    {name:"Grapes", price:220, category:"Produce", image:"img/grapes.jpeg"},
    {name:"Lemon", price:30, category:"Produce", image:"img/lemon.jpeg"},
    {name:"Papaya", price:130, category:"Produce", image:"img/papaya.jpeg"},
    {name:"Cucumber", price:50, category:"Produce", image:"img/cucumber.jpeg"},
    {name:"Broccoli", price:180, category:"Produce", image:"img/broccoli.jpeg"},
    {name:"Green Pepper", price:90, category:"Produce", image:"img/green-pepper.jpeg"},
    {name:"Garlic", price:100, category:"Produce", image:"img/garlic.jpeg"},



    {name:"Smartphone",price:15000,category:"Electronics",image:"img/smartphone.jpeg"},
    {name:"Laptop",price:45000,category:"Electronics",image:"img/laptop.jpeg"},
    {name:"Tablet",price:12000,category:"Electronics",image:"img/tablet.jpeg"},
    {name:"Smart TV 32\"",price:25000,category:"Electronics",image:"img/smart-tv.jpeg"},
    {name:"Headphones",price:1800,category:"Electronics",image:"img/headphones.jpeg"},
    {name:"Earphones",price:450,category:"Electronics",image:"img/earphones.jpeg"},
    {name:"Bluetooth Speaker",price:2500,category:"Electronics",image:"img/speaker.jpeg"},
    {name:"Smartwatch",price:3500,category:"Electronics",image:"img/smartwatch.jpeg"},
    {name:"Power Bank 10000mAh",price:1500,category:"Electronics",image:"img/power-bank.jpeg"},
    {name:"USB Flash Drive 32GB",price:500,category:"Electronics",image:"img/usb-drive.jpeg"},
    {name:"Wireless Mouse",price:800,category:"Electronics",image:"img/mouse.jpeg"},
    {name:"Keyboard",price:1200,category:"Electronics",image:"img/keyboard.jpeg"},
    {name:"Phone Charger",price:350,category:"Electronics",image:"img/charger.jpeg"},
    {name:"Extension Cord",price:400,category:"Electronics",image:"img/extension-cord.jpeg"},
    {name:"Printer",price:8500,category:"Electronics",image:"img/printer.jpeg"},
    {name:"Digital Camera",price:32000,category:"Electronics",image:"img/camera.jpeg"},
    {name:"Wi-Fi Router",price:2200,category:"Electronics",image:"img/router.jpeg"},
    {name:"Microphone",price:3000,category:"Electronics",image:"img/microphone.jpeg"},
    {name:"Gaming Console",price:35000,category:"Electronics",image:"img/console.jpeg"},
    {name:"Electric Kettle",price:900,category:"Electronics",image:"img/kettle.jpeg"},
    {name:"Blender",price:3500,category:"Electronics",image:"img/blender.jpeg"},
    {name:"Electric Iron",price:1200,category:"Electronics",image:"img/iron.jpeg"},
    {name:"Microwave Oven",price:8000,category:"Electronics",image:"img/microwave.jpeg"},
    {name:"Electric Fan",price:2200,category:"Electronics",image:"img/fan.jpeg"},
    {name:"AA Batteries Pack",price:120,category:"Electronics",image:"img/batteries.jpeg"},
    {name:"HDMI Cable",price:300,category:"Electronics",image:"img/hdmi.jpeg"},
    {name:"Webcam",price:1800,category:"Electronics",image:"img/webcam.jpeg"},
    {name:"Monitor",price:12000,category:"Electronics",image:"img/monitor.jpeg"},
    {name:"External Hard Drive",price:6500,category:"Electronics",image:"img/hard-drive.jpeg"},
    {name:"Surge Protector",price:600,category:"Electronics",image:"img/surge-protector.jpeg"},
    {name:"True Wireless Earbuds",price:2200,category:"Electronics",image:"img/wireless-earbuds.jpeg"},
    {name:"Noise-Cancelling Headphones",price:4500,category:"Electronics",image:"img/noise-cancelling-headphones.jpeg"},
    {name:"Camera Drone",price:28000,category:"Electronics",image:"img/camera-drone.jpeg"},
    {name:"Action Camera",price:9500,category:"Electronics",image:"img/action-camera.jpeg"},
    {name:"Graphics Tablet",price:7800,category:"Electronics",image:"img/graphics-tablet.jpeg"},
    {name:"Ring Light",price:1300,category:"Electronics",image:"img/ring-light.jpeg"},
    {name:"Smart Doorbell",price:4200,category:"Electronics",image:"img/smart-doorbell.jpeg"},
    {name:"USB-C Hub",price:900,category:"Electronics",image:"img/usb-c-hub.jpeg"},
    {name:"E-Reader",price:11000,category:"Electronics",image:"img/e-reader.jpeg"},
    {name:"Gaming Mouse",price:1600,category:"Electronics",image:"img/gaming-mouse.jpeg"},
    {name:"Air Conditioner",price:35000,category:"Electronics",image:"img/air-conditioner.jpeg"},



    {name:"Fresh Milk",price:100,category:"Dairy",image:"img/milk.jpeg"},
    {name:"Yogurt",price:90,category:"Dairy",image:"img/yogurt.jpeg"},
    {name:"Cheese",price:250,category:"Dairy",image:"img/cheese.jpeg"},
    {name:"Butter",price:180,category:"Dairy",image:"img/butter.jpeg"},
    {name:"Cream",price:160,category:"Dairy",image:"img/cream.jpeg"},
    {name:"Strawberry Yogurt",price:110,category:"Dairy",image:"img/strawberry-yogurt.jpeg"},
    {name:"Eggs",price:25,category:"Dairy",image:"img/eggs.jpeg"},
    {name:"Milk",price:220,category:"Dairy",image:"img/milk.jpeg"},
    {name:"Ice Cream",price:200,category:"Dairy",image:"img/ice-cream.jpeg"},
    {name:"Condensed Milk",price:170,category:"Dairy",image:"img/condensed-milk.jpeg"},
    {name:"Mozzarella Cheese", price:350, category:"Dairy", image:"img/mozzarella.jpeg"},
    {name:"Greek Yogurt", price:180, category:"Dairy", image:"img/greek-yogurt.jpeg"},
    {name:"Chocolate Milk", price:130, category:"Dairy", image:"img/chocolate-milk.jpeg"},
    {name:"Vanilla Ice Cream", price:250, category:"Dairy", image:"img/vanilla-ice-cream.jpeg"},
    {name:"Whipping Cream", price:280, category:"Dairy", image:"img/whipping-cream.jpeg"},
    {name:"Cheddar Cheese", price:320, category:"Dairy", image:"img/cheddar-cheese.jpeg"},


    
    {name:"Chicken Breast",price:450,category:"Meat",image:"img/chicken breast.jpeg"},
    {name:"Whole Chicken",price:700,category:"Meat",image:"img/whole chicken.jpeg"},
    {name:"Beef",price:550,category:"Meat",image:"img/beef.jpeg"},
    {name:"Minced Beef",price:500,category:"Meat",image:"img/Minced Beef.jpeg"},
    {name:"Fish Fillet",price:400,category:"Meat",image:"img/Fish Fillet.jpeg"},
    {name:"Tilapia",price:350,category:"Meat",image:"img/Tilapia.jpeg"},
    {name:"Chicken Wings",price:380,category:"Meat",image:"img/Chicken Wings.jpeg"},
    {name:"Beef Sausage",price:300,category:"Meat",image:"img/beef sausage.jpeg"},
    {name:"Lamb Meat",price:650,category:"Meat",image:"img/lamb meat.jpeg"},
    {name:"Chicken Drumsticks",price:420,category:"Meat",image:"img/chicken drumsticks.jpeg"},
    {name:"Turkey", price:1200, category:"Meat", image:"img/turkey.jpeg"},
    {name:"Salmon", price:850, category:"Meat", image:"img/salmon.jpeg"},
    {name:"Shrimp", price:750, category:"Meat", image:"img/shrimp.jpeg"},
    {name:"Beef Steak", price:700, category:"Meat", image:"img/beef-steak.jpeg"},
    {name:"Chicken Sausage", price:320, category:"Meat", image:"img/chicken-sausage.jpeg"},
    {name:"Smoked Fish", price:500, category:"Meat", image:"img/smoked-fish.jpeg"},

   
    {name:"White Bread",price:30,category:"Bakery",image:"img/white-bread.jpeg"},
    {name:"Barely Bread",price:45,category:"Bakery",image:"img/barely bread.jpeg"},
    {name:"Croissant",price:80,category:"Bakery",image:"img/croissant.jpeg"},
    {name:"Doughnut",price:100,category:"Bakery",image:"img/doughnut.jpeg"},
    {name:"Cupcake",price:110,category:"Bakery",image:"img/cupcake.jpeg"},
    {name:"Cookies",price:150,category:"Bakery",image:"img/cookies.jpeg"},
    {name:"Chocolate Cake",price:250,category:"Bakery",image:"img/Chocolate cake.jpeg"},
    {name:"Baguette",price:90,category:"Bakery",image:"img/baguette.jpeg"},
    {name:"Banana Bread",price:120,category:"Bakery",image:"img/banana-bread.jpeg"},
    {name:"Muffin",price:85,category:"Bakery",image:"img/muffin.jpeg"},
    {name:"Chocolate Croissant", price:120, category:"Bakery", image:"img/chocolate-croissant.jpeg"},
    {name:"Garlic Bread", price:110, category:"Bakery", image:"img/garlic-bread.jpeg"},
    {name:"Cheese Pizza", price:350, category:"Bakery", image:"img/cheese-pizza.jpeg"},
    {name:"Cinnamon Roll", price:130, category:"Bakery", image:"img/cinnamon-roll.jpeg"},
    {name:"Brownies", price:150, category:"Bakery", image:"img/brownies.jpeg"},
    {name:"Apple Pie", price:200, category:"Bakery", image:"img/apple-pie.jpeg"},
    {name:"Pancakes", price:180, category:"Bakery", image:"img/pancakes.jpeg"},
    {name:"French Toast", price:160, category:"Bakery", image:"img/french-toast.jpeg"},


    {name:"Rice",price:180,category:"Pantry",image:"img/rice.jpeg"},
    {name:"Pasta",price:120,category:"Pantry",image:"img/pasta.jpeg"},
    {name:"Macaroni",price:110,category:"Pantry",image:"img/macaroni.jpeg"},
    {name:"Cooking Oil",price:250,category:"Pantry",image:"img/cooking-oil.jpeg"},
    {name:"Sugar",price:100,category:"Pantry",image:"img/sugar.jpeg"},
    {name:"Flour",price:90,category:"Pantry",image:"img/flour.jpeg"},
    {name:"Red Lentils",price:140,category:"Pantry",image:"img/red-lentils.jpeg"},
    {name:"Chickpeas",price:130,category:"Pantry",image:"img/chickpeas.jpeg"},
    {name:"Spaghetti",price:125,category:"Pantry",image:"img/spaghetti.jpeg"},
    {name:"Salt",price:35,category:"Pantry",image:"img/salt.jpeg"},
    {name:"Peanut Butter", price:280, category:"Pantry", image:"img/peanut-butter.jpeg"},
    {name:"Honey", price:350, category:"Pantry", image:"img/honey.jpeg"},
    {name:"Tomato Sauce", price:120, category:"Pantry", image:"img/tomato-sauce.jpeg"},
    {name:"Mayonnaise", price:180, category:"Pantry", image:"img/mayonnaise.jpeg"},
    {name:"Ketchup", price:150, category:"Pantry", image:"img/ketchup.jpeg"},
    {name:"Corn Flakes", price:220, category:"Pantry", image:"img/corn-flakes.jpeg"},
    {name:"Oatmeal", price:170, category:"Pantry", image:"img/oatmeal.jpeg"},
    {name:"Black Beans", price:140, category:"Pantry", image:"img/black-beans.jpeg"},


   
    {name:"Bottled Water",price:25,category:"Drinks",image:"img/bottled water.jpeg"},
    {name:"Orange Juice",price:100,category:"Drinks",image:"img/orange juice.jpeg"},
    {name:"Mango Juice",price:110,category:"Drinks",image:"img/mango juice.jpeg"},
    {name:"Apple Juice",price:120,category:"Drinks",image:"img/apple juice.jpeg"},
    {name:"Coca Cola",price:45,category:"Drinks",image:"img/coca cola.jpeg"},
    {name:"Sprite",price:45,category:"Drinks",image:"img/sprite.jpeg"},
    {name:"Mineral Water",price:40,category:"Drinks",image:"img/mineral water.jpeg"},
    {name:"Coffee",price:180,category:"Drinks",image:"img/coffee.jpeg"},
    {name:"Tea",price:100,category:"Drinks",image:"img/tea.jpeg"},
    {name:"Chocolate Drink",price:130,category:"Drinks",image:"img/chocolate drink.jpeg"},
    {name:"Energy Drink", price:100, category:"Drinks", image:"img/energy-drink.jpeg"},
    {name:"Iced Coffee", price:180, category:"Drinks", image:"img/iced-coffee.jpeg"},
    {name:"Lemonade", price:90, category:"Drinks", image:"img/lemonade.jpeg"},
    {name:"Strawberry Smoothie", price:200, category:"Drinks", image:"img/strawberry-smoothie.jpeg"},
    {name:"Green Tea", price:120, category:"Drinks", image:"img/green-tea.jpeg"},
    {name:"Milkshake", price:180, category:"Drinks", image:"img/milkshake.jpeg"},
    {name:"Pineapple Juice", price:130, category:"Drinks", image:"img/pineapple-juice.jpeg"},



    {name:"Chips",price:50,category:"Snacks",image:"img/chips.jpeg"},
    {name:"Popcorn",price:60,category:"Snacks",image:"img/popcorn.jpeg"},
    {name:"Chocolate Bar",price:90,category:"Snacks",image:"img/chocolate bar.jpeg"},
    {name:"Biscuits",price:70,category:"Snacks",image:"img/biscuits.jpeg"},
    {name:"Crackers",price:65,category:"Snacks",image:"img/crackers.jpeg"},
    {name:"Peanuts",price:80,category:"Snacks",image:"img/peanuts.jpeg"},
    {name:"Candy",price:40,category:"Snacks",image:"img/candy.jpeg"},
    {name:"Cashew Nuts",price:180,category:"Snacks",image:"img/cashew nuts.jpeg"},
    {name:"Cookies",price:100,category:"Snacks",image:"img/cookies.jpeg"},
    {name:"Granola Bar",price:85,category:"Snacks",image:"img/granola bar.jpeg"},
    {name:"Potato Chips", price:65, category:"Snacks", image:"img/potato-chips.jpeg"},
    {name:"Chocolate Cookies", price:130, category:"Snacks", image:"img/chocolate-cookies.jpeg"},
    {name:"Popcorn Caramel", price:100, category:"Snacks", image:"img/caramel-popcorn.jpeg"},
    {name:"Almonds", price:220, category:"Snacks", image:"img/almonds.jpeg"},
    {name:"Chocolate Wafers", price:90, category:"Snacks", image:"img/chocolate-wafers.jpeg"},
    {name:"Gummy Bears", price:80, category:"Snacks", image:"img/gummy-bears.jpeg"},
    {name:"Potato Crackers", price:75, category:"Snacks", image:"img/potato-crackers.jpeg"},

    
    {name:"Face Washer",price:250,category:"Skincare",image:"img/Face Washer.jpeg"},
    {name:"Moisturizer",price:300,category:"Skincare",image:"img/Moisturizer.jpeg"},
    {name:"Sunscreen",price:450,category:"Skincare",image:"img/Sunscreen.jpeg"},
    {name:"Body Lotion",price:280,category:"Skincare",image:"img/Body Lotion.jpeg"},
    {name:"Facial Cleaner",price:320,category:"Skincare",image:"img/Facial Cleaner.jpeg"},
    {name:"Lip Balm",price:120,category:"Skincare",image:"img/Lip Balm.jpeg"},
    {name:"Face Serum",price:500,category:"Skincare",image:"img/Face Serum.jpeg"},
    {name:"Toner",price:350,category:"Skincare",image:"img/Toner.jpeg"},
    {name:"Hand Cream",price:180,category:"Skincare",image:"img/Hand Cream.jpeg"},
    {name:"Aloe Vera Gel",price:220,category:"Skincare",image:"img/Aloe Vera Gel.jpeg"},
    {name:"Vitamin C Cream",price:380,category:"Skincare",image:"img/Vitamin C Cream.jpeg"},
    {name:"Night Cream",price:420,category:"Skincare",image:"img/Night Cream.jpeg"},
    {name:"Hand Sanitizer",price:150,category:"Skincare",image:"img/Hand Sanitizer.jpeg"},
    {name:"Makeup Remover",price:260,category:"Skincare",image:"img/Makeup Remover.jpeg"},
    {name:"Baby Lotion",price:240,category:"Skincare",image:"img/Baby Lotion.jpeg"},
    {name:"Foot Cream",price:200,category:"Skincare",image:"img/Foot Cream.jpeg"},
    {name:"Exfoliating Scrub",price:330,category:"Skincare",image:"img/Exfoliating Scrub.jpeg"},



    {name:"Foundation", price:550, category:"Makeup", image:"img/Foundation.png"},
    {name:"Concealer", price:350, category:"Makeup", image:"img/Concealer.png"},
    {name:"Face Powder", price:400, category:"Makeup", image:"img/Face Powder.png"},
    {name:"Blush", price:300, category:"Makeup", image:"img/Blush.png"},
    {name:"Highlighter", price:380, category:"Makeup", image:"img/Highlighter.png"},
    {name:"Contour Palette", price:450, category:"Makeup", image:"img/Contour Palette.png"},
    {name:"Eyeshadow Palette", price:600, category:"Makeup", image:"img/Eyeshadow Palette.png"},
    {name:"Mascara", price:280, category:"Makeup", image:"img/Mascara.png"},
    {name:"Liquid Eyeliner", price:220, category:"Makeup", image:"img/Liquid Eyeliner.png"},
    {name:"Eyebrow Pencil", price:150, category:"Makeup", image:"img/Eyebrow Pencil.png"},
    {name:"Lipstick", price:250, category:"Makeup", image:"img/Lipstick.png"},
    {name:"Lip Gloss", price:200, category:"Makeup", image:"img/Lip Gloss.png"},
    {name:"Lip Liner", price:180, category:"Makeup", image:"img/Lip Liner.png"},
    {name:"Makeup Primer", price:420, category:"Makeup", image:"img/Makeup Primer.png"},
    {name:"Setting Spray", price:400, category:"Makeup", image:"img/Setting Spray.png"},
    {name:"Makeup Brush Set", price:650, category:"Makeup", image:"img/Makeup Brush Set.png"},
    {name:"Beauty Blender", price:180, category:"Makeup", image:"img/Beauty Blender.png"},
    {name:"False Eyelashes", price:220, category:"Makeup", image:"img/False Eyelashes.png"},
    {name:"Makeup Remover Wipes", price:160, category:"Makeup", image:"img/Makeup Remover Wipes.png"},
    {name:"Makeup Palette", price:750, category:"Makeup", image:"img/Makeup Palette.png"},

    
    {name:"Laundry Detergent",price:180,category:"Household",image:"img/laundry-detergent.jpeg"},
    {name:"Dishwashing Liquid",price:100,category:"Household",image:"img/dishwashing-liquid.jpeg"},
    {name:"Bar Soap",price:35,category:"Household",image:"img/bar-soap.jpeg"},
    {name:"Toilet Cleaner",price:150,category:"Household",image:"img/toilet-cleaner.jpeg"},
    {name:"Tissue Paper",price:80,category:"Household",image:"img/tissue-paper.jpeg"},
    {name:"Floor Cleaner",price:130,category:"Household",image:"img/floor-cleaner.jpeg"},
    {name:"Sponge",price:30,category:"Household",image:"img/sponge.jpeg"},
    {name:"Bleach",price:90,category:"Household",image:"img/bleach.jpeg"},
    {name:"Garbage Bags",price:70,category:"Household",image:"img/garbage-bags.jpeg"},
    {name:"Air Freshener",price:160,category:"Household",image:"img/air-freshener.jpeg"},

    {name:"Cozy Sweater",price:850,category:"Holiday",image:"img/cozy-sweater.jpeg"},
    {name:"Winter Scarf",price:450,category:"Holiday",image:"img/holiday-scarf.jpeg"},
    {name:"Gift Box",price:600,category:"Holiday",image:"img/gift-box.jpeg"},
    {name:"Holiday Pajamas",price:750,category:"Holiday",image:"img/holiday-pajamas.jpeg"},
    {name:"Christmas Hat",price:300,category:"Holiday",image:"img/christmas-hat.jpeg"},
    {name:"Holiday Slippers",price:550,category:"Holiday",image:"img/holiday-slippers.jpeg"},
    {name:"Christmas Tree",price:1800,category:"Holiday",image:"img/christmas-tree.jpeg"},
    {name:"Christmas Lights",price:650,category:"Holiday",image:"img/christmas-lights.jpeg"},
    {name:"Christmas Ornaments",price:400,category:"Holiday",image:"img/christmas-ornaments.jpeg"},
    {name:"Holiday Candle Set",price:350,category:"Holiday",image:"img/holiday-candles.jpeg"},
    {name:"Gift Basket",price:950,category:"Holiday",image:"img/gift-basket.jpeg"},
    {name:"Gift Wrapping Paper",price:200,category:"Holiday",image:"img/gift-wrapping.jpeg"},
    {name:"Christmas Greeting Card",price:100,category:"Holiday",image:"img/greeting-card.jpeg"},
    {name:"Holiday Tablecloth",price:700,category:"Holiday",image:"img/holiday-tablecloth.jpeg"},
    {name:"Decorative Wreath",price:550,category:"Holiday",image:"img/christmas-wreath.jpeg"},
    {name:"Festive Mug",price:300,category:"Holiday",image:"img/festive-mug.jpeg"},
    {name:"Holiday Blanket",price:1100,category:"Holiday",image:"img/holiday-blanket.jpeg"},
    {name:"Christmas Stockings",price:250,category:"Holiday",image:"img/christmas-stockings.jpeg"},
    {name:"White Celebration Dress",price:1600,category:"Holiday",image:"img/white-dress.jpeg"},
    {name:"Traditional Ethiopian Netela",price:1200,category:"Holiday",image:"img/netela.jpeg"},
    {name:"Genna Gift Package",price:1300,category:"Holiday",image:"img/genna-gift.jpeg"},
    {name:"habesha kemis",price:1300,category:"Holiday",image:"img/habesha-kemis.jpeg"},
    {name:"mens' cultural",price:1300,category:"Holiday",image:"img/men's cultural.jpeg"},
    {name:"geregem",price:1300,category:"Holiday",image:"img/geregem.jpeg"},

{name:"Running Shoes",price:2500,category:"Shoes",image:"img/Running Shoes.jpeg"},
{name:"Sneakers",price:2200,category:"Shoes",image:"img/Sneakers.jpeg"},
{name:"Formal Leather Shoes",price:3200,category:"Shoes",image:"img/Formal Leather Shoes.jpeg"},
{name:"Casual Loafers",price:1800,category:"Shoes",image:"img/Casual Loafers.jpeg"},
{name:"Sandals",price:900,category:"Shoes",image:"img/Sandals.jpeg"},
{name:"House Slippers",price:450,category:"Shoes",image:"img/House Slippers.jpeg"},
{name:"High Heels",price:2800,category:"Shoes",image:"img/High Heels.jpeg"},
{name:"Ankle Boots",price:3500,category:"Shoes",image:"img/Ankle Boots.jpeg"},
{name:"School Shoes",price:1200,category:"Shoes",image:"img/School Shoes.jpeg"},
{name:"Football Cleats",price:2600,category:"Shoes",image:"img/Football Cleats.jpeg"},
{name:"Canvas Shoes",price:1100,category:"Shoes",image:"img/Canvas Shoes.jpeg"},
{name:"Kids Shoes",price:850,category:"Shoes",image:"img/Kids Shoes.jpeg"},
{name:"Flip Flops",price:350,category:"Shoes",image:"img/Flip Flops.jpeg"},
{name:"Ballet Flats",price:1400,category:"Shoes",image:"img/Ballet Flats.jpeg"},
{name:"Basketball Shoes",price:2900,category:"Shoes",image:"img/basketball-shoes.jpeg"},
{name:"Tennis Shoes",price:2300,category:"Shoes",image:"img/tennis-shoes.jpeg"},
{name:"Dress Boots",price:3800,category:"Shoes",image:"img/dress-boots.jpeg"},
{name:"Espadrilles",price:1100,category:"Shoes",image:"img/espadrilles.jpeg"},
{name:"Slip-On Sneakers",price:1500,category:"Shoes",image:"img/slip-on-sneakers.jpeg"},
{name:"Trail Running Shoes",price:3100,category:"Shoes",image:"img/trail-running-shoes.jpeg"},
{name:"Mary Jane Shoes",price:1700,category:"Shoes",image:"img/mary-jane-shoes.jpeg"},
{name:"Work Safety Boots",price:2700,category:"Shoes",image:"img/safety-boots.jpeg"},
{name:"Cycling Shoes",price:3400,category:"Shoes",image:"img/cycling-shoes.jpeg"},
{name:"Wedge Sandals",price:1600,category:"Shoes",image:"img/wedge-sandals.jpeg"}, 
{name:"Hiking Boots",price:4200,category:"Shoes",image:"img/Hiking Boots.jpeg"},


{name:"A4 Exercise Notebook",price:45,category:"Student Materials",image:"img/Notebook.jpeg"},
{name:"Spiral Notebook",price:85,category:"Student Materials",image:"img/Spiral Notebook.jpeg"},
{name:"Ballpoint Pens Pack",price:120,category:"Student Materials",image:"img/Pens.jpeg"},
{name:"Pencil Set",price:90,category:"Student Materials",image:"img/Pencils.jpeg"},
{name:"Scientific Calculator",price:850,category:"Student Materials",image:"img/Calculator.jpeg"},
{name:"College Textbook",price:650,category:"Student Materials",image:"img/College Textbook.jpeg"},
{name:"University Reference Book",price:950,category:"Student Materials",image:"img/University Book.jpeg"},
{name:"School Backpack",price:1200,category:"Student Materials",image:"img/Backpack.jpeg"},
{name:"College Laptop Bag",price:1500,category:"Student Materials",image:"img/Laptop Bag.jpeg"},
{name:"Geometry Set",price:180,category:"Student Materials",image:"img/Geometry Set.jpeg"},
{name:"Highlighter Pack",price:160,category:"Student Materials",image:"img/Highlighters.jpeg"},
{name:"Sticky Notes Pack",price:75,category:"Student Materials",image:"img/Sticky Notes.jpeg"},
{name:"Ring Binder Folder",price:140,category:"Student Materials",image:"img/Binder.jpeg"},
{name:"Art & Drawing Kit",price:320,category:"Student Materials",image:"img/Drawing Kit.jpeg"},
{name:"Student Desk Lamp",price:750,category:"Student Materials",image:"img/Desk Lamp.jpeg"},
{name:"School Uniform Set",price:950,category:"Student Materials",image:"img/Uniform.jpeg"},
{name:"Student Water Bottle",price:250,category:"Student Materials",image:"img/Water Bottle.jpeg"},
{name:"Lunch Box",price:300,category:"Student Materials",image:"img/Lunch Box.jpeg"},
{name:"Marker & Whiteboard Set",price:480,category:"Student Materials",image:"img/Marker Set.jpeg"},
{name:"Graph Paper Notebook",price:60,category:"Student Materials",image:"img/graph-notebook.jpeg"},
{name:"Eraser Pack",price:40,category:"Student Materials",image:"img/erasers.jpeg"},
{name:"Pencil Sharpener",price:35,category:"Student Materials",image:"img/pencil-sharpener.jpeg"},
{name:"Drafting Compass Set",price:210,category:"Student Materials",image:"img/compass-set.jpeg"},
{name:"Index Cards Pack",price:95,category:"Student Materials",image:"img/index-cards.jpeg"},
{name:"Document File Folder",price:130,category:"Student Materials",image:"img/file-folder.jpeg"},
{name:"Laptop Stand",price:680,category:"Student Materials",image:"img/laptop-stand.jpeg"},
{name:"USB Flash Drive 64GB",price:700,category:"Student Materials",image:"img/usb-64gb.jpeg"},
{name:"Student Planner 2025",price:280,category:"Student Materials",image:"img/student-planner.jpeg"},
{name:"Watercolor Paint Set",price:290,category:"Student Materials",image:"img/watercolor-set.jpeg"},   
{name:"Exam Clipboard",price:110,category:"Student Materials",image:"img/Clipboard.jpeg"},

{name:"Gold Necklace", price:1500, category:"jewelry", image:"img/gold-necklace.jpeg"},
{name:"Silver Ring", price:450, category:"jewelry", image:"img/silver-ring.jpeg"},
{name:"Pearl Earrings", price:600, category:"jewelry", image:"img/pearl-earrings.jpeg"},
{name:"Charm Bracelet", price:350, category:"jewelry", image:"img/charm-bracelet.jpeg"},
{name:"Diamond Studs", price:2500, category:"jewelry", image:"img/diamond-studs.jpeg"},
{name:"Beaded Anklet", price:200, category:"jewelry", image:"img/beaded-anklet.jpeg"},
{name:"Watch", price:1200, category:"jewelry", image:"img/watch.jpeg"},
{name:"Pendant Necklace", price:850, category:"jewelry", image:"img/pendant-necklace.jpeg"},
{name:"Hoop Earrings", price:300, category:"jewelry", image:"img/hoop-earrings.jpeg"},
{name:"Bangle Set", price:500, category:"jewelry", image:"img/bangle-set.jpeg"},

{name:"Multivitamin Tablets",price:450,category:"Health & Pharmacy",image:"img/multivitamin.jpeg"},
{name:"Vitamin C Tablets",price:280,category:"Health & Pharmacy",image:"img/vitamin-c-tablets.jpeg"},
{name:"Pain Relief Tablets",price:120,category:"Health & Pharmacy",image:"img/pain-relief.jpeg"},
{name:"First Aid Kit",price:750,category:"Health & Pharmacy",image:"img/first-aid-kit.jpeg"},
{name:"Digital Thermometer",price:480,category:"Health & Pharmacy",image:"img/thermometer.jpeg"},
{name:"Blood Pressure Monitor",price:2600,category:"Health & Pharmacy",image:"img/bp-monitor.jpeg"},
{name:"Face Masks Pack",price:150,category:"Health & Pharmacy",image:"img/face-masks.jpeg"},
{name:"Disposable Gloves Box",price:260,category:"Health & Pharmacy",image:"img/gloves-box.jpeg"},
{name:"Cough Syrup",price:180,category:"Health & Pharmacy",image:"img/cough-syrup.jpeg"},
{name:"Digestion Tablets",price:140,category:"Health & Pharmacy",image:"img/digestion-tablets.jpeg"},
{name:"Bandages Pack",price:90,category:"Health & Pharmacy",image:"img/bandages.jpeg"},
{name:"Antiseptic Liquid",price:160,category:"Health & Pharmacy",image:"img/antiseptic.jpeg"},
{name:"Cotton Wool Pack",price:70,category:"Health & Pharmacy",image:"img/cotton-wool.jpeg"},
{name:"Digital Weighing Scale",price:1800,category:"Health & Pharmacy",image:"img/weighing-scale.jpeg"},
{name:"Nebulizer Machine",price:3200,category:"Health & Pharmacy",image:"img/nebulizer.jpeg"},
{name:"Hot Water Bag",price:420,category:"Health & Pharmacy",image:"img/hot-water-bag.jpeg"},
{name:"Allergy Relief Tablets",price:210,category:"Health & Pharmacy",image:"img/allergy-tablets.jpeg"},
{name:"Calcium Tablets",price:390,category:"Health & Pharmacy",image:"img/calcium-tablets.jpeg"},
{name:"Omega 3 Capsules",price:650,category:"Health & Pharmacy",image:"img/omega-3.jpeg"}, 
{name:"Zinc Tablets",price:220,category:"Health & Pharmacy",image:"img/zinc-tablets.jpeg"},
{name:"Vitamin D3 Capsules",price:320,category:"Health & Pharmacy",image:"img/vitamin-d3.jpeg"},
{name:"Iron Supplements",price:260,category:"Health & Pharmacy",image:"img/iron-supplements.jpeg"},
{name:"Hand Sanitizer Gel",price:140,category:"Health & Pharmacy",image:"img/sanitizer-gel.jpeg"},
{name:"Eye Drops",price:110,category:"Health & Pharmacy",image:"img/eye-drops.jpeg"},
{name:"Throat Lozenges",price:90,category:"Health & Pharmacy",image:"img/throat-lozenges.jpeg"},
{name:"Nasal Spray",price:160,category:"Health & Pharmacy",image:"img/nasal-spray.jpeg"},
{name:"Wound Dressing Pack",price:190,category:"Health & Pharmacy",image:"img/wound-dressing.jpeg"},
{name:"Pregnancy Test Kit",price:250,category:"Health & Pharmacy",image:"img/pregnancy-test.jpeg"},
{name:"Pulse Oximeter",price:1200,category:"Health & Pharmacy",image:"img/pulse-oximeter.jpeg"},
{name:"Muscle Pain Spray",price:340,category:"Health & Pharmacy",image:"img/muscle-spray.jpeg"},    


{name:"Cotton T-Shirt", price:450, category:"Men's Clothing", sizes:["S","M","L","XL","XXL"], colors:["Black","White","Navy","Gray"], image:"img/mens-tshirt.jpeg"},
{name:"Slim Fit Jeans", price:1400, category:"Men's Clothing", sizes:["30","32","34","36","38"], colors:["Blue","Black","Dark Gray"], image:"img/mens-jeans.jpeg"},
{name:"Formal Shirt", price:950, category:"Men's Clothing", sizes:["S","M","L","XL"], colors:["White","Light Blue","Black"], image:"img/mens-shirt.jpeg"},
{name:"Hoodie", price:1200, category:"Men's Clothing", sizes:["M","L","XL","XXL"], colors:["Black","Gray","Olive","Maroon"], image:"img/mens-hoodie.jpeg"},
{name:"Leather Belt", price:650, category:"Men's Clothing", sizes:["30","32","34","36","38"], colors:["Black","Brown","Tan"], image:"img/mens-belt.jpeg"},
{name:"Polo Shirt", price:750, category:"Men's Clothing", sizes:["S","M","L","XL","XXL"], colors:["Navy","White","Black","Green"], image:"img/mens-polo.jpeg"},
{name:"Chino Pants", price:1300, category:"Men's Clothing", sizes:["30","32","34","36","38"], colors:["Beige","Navy","Black","Olive"], image:"img/mens-chinos.jpeg"},
{name:"Denim Jacket", price:2200, category:"Men's Clothing", sizes:["S","M","L","XL","XXL"], colors:["Blue","Black","Light Blue"], image:"img/mens-denim-jacket.jpeg"},
{name:"Tracksuit Set", price:1800, category:"Men's Clothing", sizes:["M","L","XL","XXL"], colors:["Black","Gray","Navy"], image:"img/mens-tracksuit.jpeg"},
{name:"Cargo Shorts", price:850, category:"Men's Clothing", sizes:["30","32","34","36"], colors:["Olive","Beige","Black","Gray"], image:"img/mens-cargo-shorts.jpeg"},
{name:"Crewneck Sweater", price:1150, category:"Men's Clothing", sizes:["S","M","L","XL"], colors:["Gray","Black","Navy","Maroon"], image:"img/mens-sweater.jpeg"},
{name:"Blazer Jacket", price:3500, category:"Men's Clothing", sizes:["M","L","XL","XXL"], colors:["Black","Navy","Gray"], image:"img/mens-blazer.jpeg"},
{name:"Leather Wallet", price:550, category:"Men's Clothing", sizes:["One Size"], colors:["Black","Brown","Tan"], image:"img/mens-wallet.jpeg"},
{name:"Casual Joggers", price:1050, category:"Men's Clothing", sizes:["S","M","L","XL","XXL"], colors:["Black","Gray","Olive","Navy"], image:"img/mens-joggers.jpeg"},
{name:"Baseball Cap", price:350, category:"Men's Clothing", sizes:["One Size"], colors:["Black","Navy","White","Gray"], image:"img/mens-cap.jpeg"},
    
{name:"Floral Dress", price:1300, category:"Women's Clothing", sizes:["XS","S","M","L","XL"], colors:["Red","Pink","Yellow","Blue"], image:"img/womens-dress.jpeg"},
{name:"High-Waist Jeans", price:1350, category:"Women's Clothing", sizes:["26","28","30","32","34"], colors:["Light Blue","Dark Blue","Black"], image:"img/womens-jeans.jpeg"},
{name:"Knit Sweater", price:1100, category:"Women's Clothing", sizes:["S","M","L","XL"], colors:["Cream","Beige","Pink","Black"], image:"img/womens-sweater.jpeg"},
{name:"Blouse", price:800, category:"Women's Clothing", sizes:["XS","S","M","L"], colors:["White","Black","Maroon","Mint"], image:"img/womens-blouse.jpeg"},
{name:"Trench Coat", price:2800, category:"Women's Clothing", sizes:["XS","S","M","L","XL"], colors:["Beige","Black","Olive"], image:"img/trench-coat.jpeg"},
{name:"Midi Skirt", price:950, category:"Women's Clothing", sizes:["XS","S","M","L","XL"], colors:["Black","Navy","Burgundy","Beige"], image:"img/midi-skirt.jpeg"},
{name:"Cardigan", price:1050, category:"Women's Clothing", sizes:["S","M","L","XL"], colors:["Cream","Gray","Black","Dusty Rose"], image:"img/cozy-sweater.jpeg"},
{name:"Linen Shirt", price:850, category:"Women's Clothing", sizes:["XS","S","M","L","XL"], colors:["White","Sky Blue","Sand","Olive"], image:"img/linen-shirt.jpeg"},
{name:"Palazzo Trousers", price:1250, category:"Women's Clothing", sizes:["XS","S","M","L","XL"], colors:["Black","Cream","Brown","Navy"], image:"img/palazzo.jpeg"},
{name:"Denim Jacket", price:2100, category:"Women's Clothing", sizes:["S","M","L","XL"], colors:["Light Blue","Blue","White","Black"], image:"img/mens-denim-jacket.jpeg"},
{name:"Satin Cami Top", price:650, category:"Women's Clothing", sizes:["XS","S","M","L"], colors:["Champagne","Black","Emerald","Red"], image:"img/satin-top.jpeg"},
{name:"Tailored Blazer", price:2650, category:"Women's Clothing", sizes:["XS","S","M","L","XL"], colors:["Black","Beige","Navy"], image:"img/mens-blazer.jpeg"},
{name:"Active Leggings", price:750, category:"Women's Clothing", sizes:["XS","S","M","L","XL"], colors:["Black","Charcoal","Plum","Navy"], image:"img/leggings.jpeg"},
{name:"Crossbody Bag", price:1150, category:"Women's Clothing", sizes:["One Size"], colors:["Tan","Black","Brown","Burgundy"], image:"img/crossbody-bag.jpeg"},


{name:"Graphic T-Shirt", price:300, category:"Kids' Clothing", sizes:["2-3Y","4-5Y","6-7Y","8-9Y","10-12Y"], colors:["Blue","Red","Yellow","White"], image:"img/kids-tshirt.jpeg"},
{name:"Denim Overalls", price:850, category:"Kids' Clothing", sizes:["2-3Y","4-5Y","6-7Y","8-9Y"], colors:["Light Blue","Dark Blue"], image:"img/kids-overalls.jpeg"},
{name:"Fleece Hoodie", price:650, category:"Kids' Clothing", sizes:["4-5Y","6-7Y","8-9Y","10-12Y"], colors:["Pink","Blue","Gray","Black"], image:"img/kids-hoodie.jpeg"},
{name:"Party Dress", price:950, category:"Kids' Clothing", sizes:["2-3Y","4-5Y","6-7Y","8-9Y"], colors:["Pink","Purple","White","Red"], image:"img/kids-dress.jpeg"},
{name:"Jogger Set", price:780, category:"Kids' Clothing", sizes:["2-3Y","4-5Y","6-7Y","8-9Y","10-12Y"], colors:["Navy","Gray","Red","Black"], image:"img/jogger-set.jpeg"},
{name:"Polo Shirt", price:420, category:"Kids' Clothing", sizes:["4-5Y","6-7Y","8-9Y","10-12Y"], colors:["White","Navy","Sky Blue","Green"], image:"img/mens-polo.jpeg"},
{name:"Puffer Jacket", price:1650, category:"Kids' Clothing", sizes:["2-3Y","4-5Y","6-7Y","8-9Y","10-12Y"], colors:["Blue","Red","Black","Pink"], image:"img/puffer-jacket.jpeg"},
{name:"Cargo Shorts", price:520, category:"Kids' Clothing", sizes:["4-5Y","6-7Y","8-9Y","10-12Y"], colors:["Olive","Beige","Gray","Navy"], image:"img/cargo-shorts.jpeg"},
{name:"Cardigan Sweater", price:680, category:"Kids' Clothing", sizes:["2-3Y","4-5Y","6-7Y","8-9Y"], colors:["Cream","Pink","Lavender","Navy"], image:"img/cozy-sweater.jpeg"},
{name:"Cotton Leggings", price:380, category:"Kids' Clothing", sizes:["2-3Y","4-5Y","6-7Y","8-9Y","10-12Y"], colors:["Black","Charcoal","Pink","Purple"], image:"img/kids-leggings.jpeg"},
{name:"Raincoat", price:750, category:"Kids' Clothing", sizes:["2-3Y","4-5Y","6-7Y","8-9Y"], colors:["Yellow","Blue","Pink"], image:"img/raincoat.jpeg"},
{name:"School Shirt", price:460, category:"Kids' Clothing", sizes:["6-7Y","8-9Y","10-12Y","12-14Y"], colors:["White","Light Blue"], image:"img/school-shirt.jpeg"},
{name:"Denim Skirt", price:620, category:"Kids' Clothing", sizes:["4-5Y","6-7Y","8-9Y","10-12Y"], colors:["Blue","Light Blue","Black"], image:"img/denim-skirt.jpeg"},
{name:"Baseball Cap", price:280, category:"Kids' Clothing", sizes:["One Size"], colors:["Red","Blue","Yellow","Black"], image:"img/kids-cap.jpeg"},
    
{name:"Modern Fabric Sofa", price:18500, category:"Furniture & Home Decor", image:"img/modern-sofa.jpeg"},
{name:"Round Coffee Table", price:5400, category:"Furniture & Home Decor", image:"img/coffee-table.jpeg"},
{name:"TV Stand Console", price:7800, category:"Furniture & Home Decor", image:"img/tv-stand.jpeg"},
{name:"Oak Dining Table Set", price:22000, category:"Furniture & Home Decor", image:"img/dining-table.jpeg"},
{name:"Accent Armchair", price:6500, category:"Furniture & Home Decor", image:"img/accent-chair.jpeg"},
{name:"Bed Frame with Headboard", price:14500, category:"Furniture & Home Decor", image:"img/bed-frame.jpeg"},
{name:"Nightstand Side Table", price:2800, category:"Furniture & Home Decor", image:"img/nightstand.jpeg"},
{name:"Study Desk & Chair", price:8900, category:"Furniture & Home Decor", image:"img/study-desk.jpeg"},
{name:"Woven Area Rug", price:4200, category:"Furniture & Home Decor", image:"img/area-rug.jpeg"},
{name:"Ceramic Table Lamp", price:1450, category:"Furniture & Home Decor", image:"img/table-lamp.jpeg"},
{name:"Minimalist Floor Lamp", price:2600, category:"Furniture & Home Decor", image:"img/floor-lamp.jpeg"},
{name:"Throw Pillows Set", price:950, category:"Furniture & Home Decor", image:"img/throw-pillows.jpeg"},
{name:"Framed Wall Art", price:1900, category:"Furniture & Home Decor", image:"img/wall-art.jpeg"},
{name:"Wall Mirror", price:3100, category:"Furniture & Home Decor", image:"img/wall-mirror.jpeg"},
{name:"Ceramic Vase", price:850, category:"Furniture & Home Decor", image:"img/ceramic-vase.jpeg"},
{name:"Indoor Potted Plant", price:1200, category:"Furniture & Home Decor", image:"img/potted-plant.jpeg"},
    
{name:"Baby Diapers Pack",price:650,category:"Baby & kids Materials",image:"img/diapers.jpeg"},
{name:"Baby Wipes Pack",price:180,category:"Baby & kids Materials",image:"img/baby-wipes.jpeg"},
{name:"Baby Powder",price:150,category:"Baby & kids Materials",image:"img/baby-powder.jpeg"},
{name:"Baby Shampoo",price:220,category:"Baby & kids Materials",image:"img/baby-shampoo.jpeg"},
{name:"Baby Bath Soap",price:130,category:"Baby & kids Materials",image:"img/baby-soap.jpeg"},
{name:"Baby Feeding Bottle",price:320,category:"Baby",image:"img/feeding-bottle.jpeg"},
{name:"Baby Milk Formula",price:850,category:"Baby & kids Materials",image:"img/baby-formula.jpeg"},
{name:"Baby Cereal Food",price:280,category:"Baby & kids Materials",image:"img/baby-cereal.jpeg"},
{name:"Baby Stroller",price:4500,category:"Baby & kids Materials",image:"img/stroller.jpeg"},
{name:"Baby Car Seat",price:3800,category:"Baby & kids Materials",image:"img/car-seat.jpeg"},
{name:"Baby Soft Blanket",price:400,category:"Baby & kids Materials",image:"img/baby-blanket.jpeg"},
{name:"Baby Clothes Set",price:550,category:"Baby & kids Materials",image:"img/baby-clothes.jpeg"},
{name:"Baby Toys Set",price:350,category:"Baby & kids Materials",image:"img/baby-toys.jpeg"},
{name:"Baby Pacifier Set",price:160,category:"Baby & kids Materials",image:"img/pacifier.jpeg"},
{name:"Baby Bath Tub",price:1400,category:"Baby & kids Materials",image:"img/baby-bath-tub.jpeg"},
{name:"Baby Monitor",price:3800,category:"Baby & kids Materials",image:"img/baby-monitor.jpeg"},
{name:"Baby High Chair",price:3200,category:"Baby & kids Materials",image:"img/baby-high-chair.jpeg"},
{name:"Baby Nail Clipper Set",price:180,category:"Baby & kids Materials",image:"img/baby-nail-clipper.jpeg"},
{name:"Baby Bibs Pack",price:220,category:"Baby & kids Materials",image:"img/baby-bibs.jpeg"},
{name:"Baby Sleeping Bag",price:750,category:"Baby & kids Materials",image:"img/baby-sleeping-bag.jpeg"},
{name:"Baby Play Mat",price:950,category:"Baby & kids Materials",image:"img/baby-play-mat.jpeg"},
{name:"Baby Bottle Sterilizer",price:2600,category:"Baby & kids Materials",image:"img/bottle-sterilizer.jpeg"},
{name:"Baby Rattle Set",price:260,category:"Baby & kids Materials",image:"img/baby-rattle.jpeg"},
{name:"Baby Teething Ring",price:190,category:"Baby & kids Materials",image:"img/teething-ring.jpeg"},
{name:"Diaper Rash Cream",price:190,category:"Baby & kids Materials",image:"img/baby-cream.jpeg"},   



{name:"Nonstick Cookware Set", price:4500, category:"Home & Kitchen", image:"img/cookware.jpeg"},
{name:"Electric Kettle", price:1800, category:"Home & Kitchen", image:"img/kettle.jpeg"},
{name:"Dinner Plate Set", price:1200, category:"Home & Kitchen", image:"img/plates.jpeg"},
{name:"Kitchen Blender", price:2800, category:"Home & Kitchen", image:"img/blender.jpeg"},
{name:"Water Bottle", price:350, category:"Home & Kitchen", image:"img/water-bottle.jpeg"},
{name:"Food Storage Containers", price:750, category:"Home & Kitchen", image:"img/containers.jpeg"},
{name:"Kitchen Knife Set", price:950, category:"Home & Kitchen", image:"img/knife-set.jpeg"},
{name:"Decorative Vase", price:850, category:"Home & Kitchen", image:"img/vase.jpeg"},
{name:"Wall Clock", price:650, category:"Home & Kitchen", image:"img/wall-clock.jpeg"},
{name:"Table Lamp", price:1100, category:"Home & Kitchen", image:"img/table-lamp.jpeg"},
{name:"Rice Cooker", price:3200, category:"Home & Kitchen", image:"img/rice-cooker.jpeg"},
{name:"Laundry Basket", price:550, category:"Home & Kitchen", image:"img/laundry-basket.jpeg"},

{name:"Teddy Bear", price:650, category:"Toys & Games", image:"img/teddy-bear.jpeg"},
{name:"Building Blocks", price:850, category:"Toys & Games", image:"img/building-blocks.jpeg"},
{name:"Remote Control Car", price:1500, category:"Toys & Games", image:"img/rc-car.jpeg"},
{name:"Doll House", price:1800, category:"Toys & Games", image:"img/doll-house.jpeg"},
{name:"Puzzle Game", price:400, category:"Toys & Games", image:"img/puzzle.jpeg"},
{name:"Chess Board", price:500, category:"Toys & Games", image:"img/chess.jpeg"},
{name:"Basketball", price:750, category:"Toys & Games", image:"img/basketball.jpeg"},
{name:"Toy Train", price:950, category:"Toys & Games", image:"img/toy-train.jpeg"},
{name:"Coloring Set", price:350, category:"Toys & Games", image:"img/coloring-set.jpeg"},
{name:"Baby Musical Toy", price:600, category:"Toys & Games", image:"img/musical-toy.jpeg"},

{name:"Dog Food", price:850, category:"Pet Supplies", image:"img/dog-food.jpeg"},
{name:"Cat Food", price:650, category:"Pet Supplies", image:"img/cat-food.jpeg"},
{name:"Pet Feeding Bowl", price:250, category:"Pet Supplies", image:"img/pet-bowl.jpeg"},
{name:"Dog Leash", price:350, category:"Pet Supplies", image:"img/dog-leash.jpeg"},
{name:"Pet Shampoo", price:300, category:"Pet Supplies", image:"img/pet-shampoo.jpeg"},
{name:"Pet Bed", price:1200, category:"Pet Supplies", image:"img/pet-bed.jpeg"},
{name:"Pet Brush", price:200, category:"Pet Supplies", image:"img/pet-brush.jpeg"},
{name:"Cat Litter", price:500, category:"Pet Supplies", image:"img/cat-litter.jpeg"},
{name:"Pet Carrier", price:1500, category:"Pet Supplies", image:"img/pet-carrier.jpeg"},
{name:"Dog Chew Toy", price:280, category:"Pet Supplies", image:"img/dog-toy.jpeg"},


{name:"Pink Ribbon Hair Clip",price:180,category:"K-Cute",image:"img/pink-ribbon.jpeg"},
{name:"Kuromi Keychain",price:250,category:"K-Cute",image:"img/kuromi-keychain.jpeg"},
{name:"Pastel Phone Case",price:350,category:"K-Cute",image:"img/pastel-phone-case.jpeg"},
{name:"Cute Plush Bag Charm",price:280,category:"K-Cute",image:"img/plush-charm.jpeg"},
{name:"Korean Claw Clip",price:150,category:"K-Cute",image:"img/claw-clip.jpeg"},
{name:"Pastel Scrunchie Set",price:220,category:"K-Cute",image:"img/scrunchies.jpeg"},
{name:"Cute Mini Wallet",price:450,category:"K-Cute",image:"img/mini-wallet.jpeg"},
{name:"Cinnamoroll Notebook",price:300,category:"K-Cute",image:"img/cinnamoroll-notebook.jpeg"},
{name:"Pastel Gel Pen Set",price:180,category:"K-Cute",image:"img/gel-pens.jpeg"},
{name:"Cute Sticker Pack",price:120,category:"K-Cute",image:"img/stickers.jpeg"},
{name:"Korean Mini Shoulder Bag",price:850,category:"K-Cute",image:"img/mini-bag.jpeg"},
{name:"Cute Jewelry Box",price:550,category:"K-Cute",image:"img/jewelry-box.jpeg"},
{name:"Pastel Water Bottle",price:400,category:"K-Cute",image:"img/pastel-bottle.jpeg"},
{name:"Cute Plush Teddy Bear",price:650,category:"K-Cute",image:"img/plush-teddy.jpeg"},
{name:"Korean Aesthetic Mirror",price:250,category:"K-Cute",image:"img/aesthetic-mirror.jpeg"},

{name:"Football",price:950,category:"Sports & Fitness",image:"img/football.jpeg"},
{name:"Basketball",price:850,category:"Sports & Fitness",image:"img/basketball.jpeg"},
{name:"Volleyball",price:700,category:"Sports & Fitness",image:"img/volleyball.jpeg"},
{name:"Tennis Racket",price:2200,category:"Sports & Fitness",image:"img/tennis-racket.jpeg"},
{name:"Badminton Set",price:1600,category:"Sports & Fitness",image:"img/badminton-set.jpeg"},
{name:"Dumbbells Set",price:2500,category:"Sports & Fitness",image:"img/dumbbells.jpeg"},
{name:"Yoga Mat",price:650,category:"Sports & Fitness",image:"img/yoga-mat.jpeg"},
{name:"Jump Rope",price:180,category:"Sports & Fitness",image:"img/jump-rope.jpeg"},
{name:"Resistance Bands",price:450,category:"Sports & Fitness",image:"img/resistance-bands.jpeg"},
{name:"Boxing Gloves",price:1800,category:"Sports & Fitness",image:"img/boxing-gloves.jpeg"},
{name:"Cycling Helmet",price:1400,category:"Sports & Fitness",image:"img/cycling-helmet.jpeg"},
{name:"Camping Tent",price:4800,category:"Sports & Fitness",image:"img/camping-tent.jpeg"},
{name:"Sleeping Bag",price:2600,category:"Sports & Fitness",image:"img/sleeping-bag.jpeg"},
{name:"Football Pump",price:220,category:"Sports & Fitness",image:"img/football-pump.jpeg"},
{name:"Shin Guards",price:380,category:"Sports & Fitness",image:"img/shin-guards.jpeg"},
{name:"Knee Pads",price:520,category:"Sports & Fitness",image:"img/knee-pads.jpeg"},
{name:"Exercise Ball",price:1200,category:"Sports & Fitness",image:"img/exercise-ball.jpeg"},
{name:"Push-up Bars",price:700,category:"Sports & Fitness",image:"img/pushup-bars.jpeg"},
{name:"Gym Bag",price:1300,category:"Sports & Fitness",image:"img/gym-bag.jpeg"},
{name:"Table Tennis Set",price:1200,category:"Sports & Fitness",image:"img/table-tennis-set.jpeg"},
{name:"Cricket Bat",price:2200,category:"Sports & Fitness",image:"img/cricket-bat.jpeg"},
{name:"Swimming Goggles",price:380,category:"Sports & Fitness",image:"img/swimming-goggles.jpeg"},
{name:"Swimming Cap",price:250,category:"Sports & Fitness",image:"img/swimming-cap.jpeg"},
{name:"Fitness Tracker Band",price:1900,category:"Sports & Fitness",image:"img/fitness-tracker.jpeg"},
{name:"Foam Roller",price:850,category:"Sports & Fitness",image:"img/foam-roller.jpeg"},
{name:"Kettlebell",price:1500,category:"Sports & Fitness",image:"img/kettlebell.jpeg"},
{name:"Ab Roller Wheel",price:650,category:"Sports & Fitness",image:"img/ab-roller.jpeg"},
{name:"Sports Water Bottle",price:420,category:"Sports & Fitness",image:"img/sports-water-bottle.jpeg"},
{name:"Hand Grips Strengthener",price:300,category:"Sports & Fitness",image:"img/hand-grips.jpeg"},
{name:"Sports Socks Pack",price:320,category:"Sports & Fitness",image:"img/sports-socks.jpeg"},

 {name:"Garden Shovel",price:450,category:"Garden & Outdoor",image:"img/garden-shovel.jpeg"},
{name:"Watering Can",price:380,category:"Garden & Outdoor",image:"img/watering-can.jpeg"},
{name:"Flower Pot Set",price:550,category:"Garden & Outdoor",image:"img/flower-pots.jpeg"},
{name:"Plant Soil Bag",price:180,category:"Garden & Outdoor",image:"img/plant-soil.jpeg"},
{name:"Fertilizer Pack",price:320,category:"Garden & Outdoor",image:"img/fertilizer.jpeg"},
{name:"Pruning Shears",price:480,category:"Garden & Outdoor",image:"img/pruning-shears.jpeg"},
{name:"Garden Gloves",price:160,category:"Garden & Outdoor",image:"img/garden-gloves.jpeg"},
{name:"Grass Seeds Pack",price:240,category:"Garden & Outdoor",image:"img/grass-seeds.jpeg"},
{name:"Garden Hose Pipe",price:950,category:"Garden & Outdoor",image:"img/hose-pipe.jpeg"},
{name:"Lawn Sprinkler",price:620,category:"Garden & Outdoor",image:"img/sprinkler.jpeg"},
{name:"Bird Feeder",price:350,category:"Garden & Outdoor",image:"img/bird-feeder.jpeg"},
{name:"Outdoor Planter Box",price:780,category:"Garden & Outdoor",image:"img/planter-box.jpeg"},
{name:"Wheelbarrow",price:2900,category:"Garden & Outdoor",image:"img/wheelbarrow.jpeg"},
{name:"Garden Rake",price:520,category:"Garden & Outdoor",image:"img/garden-rake.jpeg"},
{name:"Garden Hoe",price:460,category:"Garden & Outdoor",image:"img/garden-hoe.jpeg"},
{name:"Plant Spray Bottle",price:190,category:"Garden & Outdoor",image:"img/spray-bottle.jpeg"},
{name:"Hedge Trimmer",price:4200,category:"Garden & Outdoor",image:"img/hedge-trimmer.jpeg"},
{name:"Solar Garden Light",price:750,category:"Garden & Outdoor",image:"img/solar-garden-light.jpeg"},
{name:"Garden Fence Roll",price:1100,category:"Garden & Outdoor",image:"img/garden-fence.jpeg"},
{name:"Garden Trowel Set",price:380,category:"Garden & Outdoor",image:"img/trowel-set.jpeg"},
{name:"Bulb Planter",price:290,category:"Garden & Outdoor",image:"img/bulb-planter.jpeg"},
{name:"Lawn Mower",price:12500,category:"Garden & Outdoor",image:"img/lawn-mower.jpeg"},
{name:"Garden Kneeler",price:620,category:"Garden & Outdoor",image:"img/garden-kneeler.jpeg"},
{name:"Compost Bin",price:2400,category:"Garden & Outdoor",image:"img/compost-bin.jpeg"},
{name:"Outdoor Patio Umbrella",price:4800,category:"Garden & Outdoor",image:"img/patio-umbrella.jpeg"},
{name:"Garden Trellis",price:750,category:"Garden & Outdoor",image:"img/garden-trellis.jpeg"},
{name:"Rain Barrel",price:3200,category:"Garden & Outdoor",image:"img/rain-barrel.jpeg"},
{name:"Garden Cart",price:2600,category:"Garden & Outdoor",image:"img/garden-cart.jpeg"},
{name:"Outdoor Bench",price:5500,category:"Garden & Outdoor",image:"img/outdoor-bench.jpeg"},   
{name:"Spray Nozzle",price:210,category:"Garden & Outdoor",image:"img/spray-nozzle.jpeg"},

{name:"Engine Oil 5L",price:2800,category:"Automotive & Car Care",image:"img/engine-oil.jpeg"},
{name:"Car Wash Shampoo",price:450,category:"Automotive & Car Care",image:"img/car-shampoo.jpeg"},
{name:"Microfiber Cleaning Cloth",price:180,category:"Automotive & Car Care",image:"img/microfiber-cloth.jpeg"},
{name:"Windshield Wipers Pair",price:750,category:"Automotive & Car Care",image:"img/wipers.jpeg"},
{name:"Car Air Freshener",price:220,category:"Automotive & Car Care",image:"img/car-freshener.jpeg"},
{name:"Tire Inflator Pump",price:2400,category:"Automotive & Car Care",image:"img/tire-pump.jpeg"},
{name:"Car Battery",price:6500,category:"Automotive & Car Care",image:"img/car-battery.jpeg"},
{name:"Jumper Cables",price:850,category:"Automotive & Car Care",image:"img/jumper-cables.jpeg"},
{name:"Car Tool Kit",price:1900,category:"Automotive & Car Care",image:"img/car-tool-kit.jpeg"},
{name:"Car Wax Polish",price:520,category:"Automotive & Car Care",image:"img/car-wax.jpeg"},
{name:"Tire Pressure Gauge",price:380,category:"Automotive & Car Care",image:"img/pressure-gauge.jpeg"},
{name:"Dashboard Cleaner",price:290,category:"Automotive & Car Care",image:"img/dashboard-cleaner.jpeg"},
{name:"Car Phone Holder",price:350,category:"Automotive & Car Care",image:"img/phone-holder.jpeg"},
{name:"Steering Wheel Cover",price:600,category:"Automotive & Car Care",image:"img/steering-cover.jpeg"},
{name:"Car Seat Cushion",price:1100,category:"Automotive & Car Care",image:"img/seat-cushion.jpeg"},
{name:"Emergency Warning Triangle",price:320,category:"Automotive",image:"img/warning-triangle.jpeg"},
{name:"Coolant Fluid",price:480,category:"Automotive & Car Care",image:"img/coolant.jpeg"},
{name:"Brake Fluid",price:420,category:"Automotive & Car Care",image:"img/brake-fluid.jpeg"},
{name:"Car Cover",price:1700,category:"Automotive & Car Care",image:"img/car-cover.jpeg"},
{name:"Car Vacuum Cleaner",price:2200,category:"Automotive & Car Care",image:"img/car-vacuum.jpeg"},
{name:"Car Headrest Pillow",price:480,category:"Automotive & Car Care",image:"img/headrest-pillow.jpeg"},
{name:"Car Sunshade",price:650,category:"Automotive & Car Care",image:"img/car-sunshade.jpeg"},
{name:"Windshield Washer Fluid",price:180,category:"Automotive & Car Care",image:"img/washer-fluid.jpeg"},
{name:"Car Scratch Remover",price:420,category:"Automotive & Car Care",image:"img/scratch-remover.jpeg"},
{name:"Tire Chains",price:1400,category:"Automotive & Car Care",image:"img/tire-chains.jpeg"},
{name:"Car Dent Puller Kit",price:550,category:"Automotive & Car Care",image:"img/dent-puller.jpeg"},
{name:"LED Headlight Bulbs",price:1800,category:"Automotive & Car Care",image:"img/led-headlights.jpeg"},
{name:"Car Floor Mats Set",price:1350,category:"Automotive & Car Care",image:"img/floor-mats.jpeg"},
{name:"Car Trunk Organizer",price:720,category:"Automotive & Car Care",image:"img/trunk-organizer.jpeg"},  
{name:"License Plate Frame",price:250,category:"Automotive & Car Care",image:"img/plate-frame.jpeg"},  

{ name: "Classic Leather Tote Bag", category: "bag", price: 2400, image: "images/tote-bag.jpeg" },
{ name: "Canvas Everyday Backpack", category: "bag", price: 1850, image: "images/backpack.jpeg" },
{ name: "Laptop Messenger Bag", category: "bag", price: 2900, image: "images/messenger-bag.jpeg" },
{ name: "Mini Crossbody Bag", category: "bag", price: 1350, image: "images/crossbody-bag.jpeg" },
{ name: "Sports Duffel Gym Bag", category: "bag", price: 2100, image: "images/duffel-bag.jpeg" },
{ name: "Waist Fanny Pack", category: "bag", price: 850, image: "images/fanny-pack.jpeg" },
{ name: "Evening Clutch Bag", category: "bag", price: 1600, image: "images/clutch-bag.jpeg" },
{ name: "Reusable Canvas Shopping Bag", category: "bag", price: 350, image: "images/shopping-bag.jpeg" },
{ name: "Insulated Lunch Cooler Bag", category: "bag", price: 750, image: "images/lunch-bag.jpeg" },
{ name: "Hard-Shell Rolling Suitcase", category: "bag", price: 6500, image: "images/suitcase.jpeg" }, 
  { name: "Leather Satchel Bag", category: "bag", price: 2600, image: "images/satchel-bag.jpeg" },
  { name: "Suede Hobo Shoulder Bag", category: "bag", price: 1950, image: "images/hobo-bag.jpeg" },
  { name: "Drawstring Bucket Bag", category: "bag", price: 1500, image: "images/bucket-bag.jpeg" },
  { name: "Mini Saddle Bag", category: "bag", price: 1450, image: "images/saddle-bag.jpeg" },
  { name: "Quilted Shoulder Bag", category: "bag", price: 2100, image: "images/quilted-bag.jpeg" },
  { name: "Woven Straw Beach Bag", category: "bag", price: 950, image: "images/straw-bag.jpeg" },
  { name: "Baguette Handbag", category: "bag", price: 1300, image: "images/baguette-bag.jpeg" },
  { name: "Wristlet Pouch Bag", category: "bag", price: 700, image: "images/wristlet-bag.jpeg" },
  { name: "Executive Leather Briefcase", category: "bag", price: 3800, image: "images/briefcase.jpeg" },
  { name: "Laptop Sleeve Bag 15\"", category: "bag", price: 1100, image: "images/laptop-sleeve.jpeg" },
  { name: "Convertible Backpack Tote", category: "bag", price: 2500, image: "images/convertible-tote.jpeg" },
  { name: "Weekend Overnight Bag", category: "bag", price: 2800, image: "images/weekender-bag.jpeg" },
  { name: "Hiking Rucksack 40L", category: "bag", price: 3500, image: "images/hiking-rucksack.jpeg" },
  { name: "Garment Suit Travel Bag", category: "bag", price: 2200, image: "images/garment-bag.jpeg" },
  { name: "Waterproof Dry Bag", category: "bag", price: 1200, image: "images/dry-bag.jpeg" },
  { name: "Hanging Toiletry Travel Bag", category: "bag", price: 800, image: "images/toiletry-bag.jpeg" },
  { name: "Sling Chest Bag", category: "bag", price: 1050, image: "images/sling-bag.jpeg" },
  { name: "Baby Diaper Bag", category: "bag", price: 2300, image: "images/diaper-bag.jpeg" },
  { name: "Padded Camera Bag", category: "bag", price: 2700, image: "images/camera-bag.jpeg" },
  { name: "Cosmetic Makeup Bag", category: "bag", price: 650, image: "images/makeup-bag.jpeg" },
  { name: "Foldable Travel Shopping Bag", category: "bag", price: 450, image: "images/foldable-bag.jpeg" },
  { name: "String Drawstring Gym Sack", category: "bag", price: 400, image: "images/drawstring-sack.jpeg" },
  { name: "Thermal Food Delivery Bag", category: "bag", price: 1400, image: "images/delivery-bag.jpeg" },
  { name: "Laundry Drawstring Bag", category: "bag", price: 500, image: "images/laundry-bag.jpeg" }
];

var productList = document.getElementById("product-list");
var categoryButtons = document.querySelectorAll(".category-btn");
var searchInput = document.getElementById("search-input");
var searchButton = document.getElementById("search-btn");
var categoryTitle = document.getElementById("category-title");
var productCount = document.getElementById("product-count");
var noProducts = document.getElementById("no-products");

var selectedProduct = null;
var selectedButton = null;
var selectedVariants = {};

function normalizeCategory(category) {
    var value = String(category || "").trim().toLowerCase();

    var aliases = {
        "home and kitchen": "home & kitchen",
        "pets supplies": "pet supplies",
        "toys and games": "toys & games",
        "♡ k-cute collection": "k-cute",
        "automotive": "automotive & car care",
        "baby": "baby & kids materials"
    };

    return aliases[value] || value;
}

function isShoeProduct(product) {
    var category = String(product.category || "").toLowerCase();
    var name = String(product.name || "").toLowerCase();

    return category.includes("shoe") ||
        name.includes("shoe") ||
        name.includes("sneaker") ||
        name.includes("boot") ||
        name.includes("sandal") ||
        name.includes("loafers") ||
        name.includes("heels") ||
        name.includes("cleats") ||
        name.includes("flats");
}
function isClothingProduct(product) {
    var category = normalizeCategory(product.category);

    return category === "men's clothing" ||
        category === "women's clothing" ||
        category === "kids' clothing";
}

function loadProducts() {
    var allProducts = defaultProducts.slice();

    try {
        var savedProducts = JSON.parse(
            localStorage.getItem("freshGulitProducts")
        );

        if (Array.isArray(savedProducts)) {
            savedProducts.forEach(function(item) {
                if (!item || !item.name || item.price === undefined) {
                    return;
                }

                var product = {
                    name: String(item.name),
                    price: Number(item.price),
                    category: String(item.category || "Other"),
                    image: String(item.image || "img/no-image.png"),
                    sizes: Array.isArray(item.sizes) ? item.sizes.slice() : [],
                    colors: Array.isArray(item.colors) ? item.colors.slice() : []
                };

                if (!Number.isFinite(product.price) || product.price < 0) {
                    return;
                }

                var existingIndex = allProducts.findIndex(function(p) {
                    return p.name.toLowerCase() === product.name.toLowerCase() &&
                        normalizeCategory(p.category) ===
                        normalizeCategory(product.category);
                });

                if (existingIndex !== -1) {
                    if (!product.sizes.length) {
                        product.sizes = allProducts[existingIndex].sizes || [];
                    }

                    if (!product.colors.length) {
                        product.colors = allProducts[existingIndex].colors || [];
                    }

                    allProducts[existingIndex] = product;
                } else {
                    allProducts.push(product);
                }
            });
        }
    } catch (error) {
        console.error("Error loading products:", error);
    }

    return allProducts;
}

var products = loadProducts();

function getCart() {
    try {
        var cart = JSON.parse(localStorage.getItem("freshCart"));
        return Array.isArray(cart) ? cart : [];
    } catch (error) {
        return [];
    }
}

function updateCartCount() {
    var cart = getCart();
    var total = 0;

    cart.forEach(function(item) {
        total += Number(item.quantity) || 1;
    });

    var count = document.getElementById("cart-count");

    if (!count) {
        count = document.getElementById("count");
    }

    if (count) {
        count.textContent = total;
    }
}

function addToCart(product, button, variants) {
    if (!product) return;

    variants = variants || {};

    var cart = getCart();

    var existing = cart.find(function(item) {
        return String(item.name || "").toLowerCase() ===
            String(product.name || "").toLowerCase() &&
            (item.size || "") === (variants.size || "") &&
            (item.color || "") === (variants.color || "");
    });

    if (existing) {
        existing.quantity = (Number(existing.quantity) || 1) + 1;
    } else {
        cart.push({
            name: product.name,
            price: Number(product.price),
            category: product.category,
            image: product.image,
            size: variants.size || "",
            color: variants.color || "",
            quantity: 1
        });
    }

    try {
        localStorage.setItem("freshCart", JSON.stringify(cart));
    } catch (error) {
        alert("Unable to save your cart. Please try again.");
        return;
    }

    updateCartCount();

    if (button) {
        button.textContent = "✓ Added!";
        button.disabled = true;

        setTimeout(function() {
            button.textContent = "🛒 Add to Cart";
            button.disabled = false;
        }, 1200);
    }

    console.log("Product added to cart:", product.name);
}

function populateOptions(group, values, type) {
    if (!group) return;

    var options = group.querySelector(".variant-options");
    if (!options) return;

    var label = document.getElementById(
        type === "size" ? "selectedSize" : "selectedColor"
    );

    var availableValues = Array.isArray(values) ? values : [];

    group.hidden = availableValues.length === 0;
    options.innerHTML = "";

    if (availableValues.length === 0) {
        delete selectedVariants[type];
        return;
    }

    selectedVariants[type] = availableValues[0];

    if (label) {
        label.textContent = availableValues[0];
    }

    availableValues.forEach(function(value, index) {
        var button = document.createElement("button");

        button.type = "button";
        button.className = type === "size" ? "option-btn" : "swatch-btn";
        button.dataset.value = value;
        button.classList.toggle("active", index === 0);

        if (type === "size") {
            button.textContent = value;
        } else {
            var swatchColors = {
                cream: "#fffdd0",
                mint: "#98ff98",
                black: "#000000",
                white: "#ffffff",
                pink: "#ffc0cb",
                red: "#ff0000",
                blue: "#0000ff",
                yellow: "#ffff00",
                green: "#008000",
                gray: "#808080",
                grey: "#808080",
                brown: "#8b4513",
                purple: "#800080",
                navy: "#000080",
                beige: "#f5f5dc",
                orange: "#ffa500"
            };

            var color = swatchColors[value.toLowerCase()] ||
                value.toLowerCase();

            button.style.setProperty("--swatch", color);
            button.setAttribute("aria-label", value);
            button.title = value;
        }

        options.appendChild(button);
    });
}

function openVariantModal(product, button) {
    var modal = document.getElementById("variant-modal");

    if (!modal) {
        console.error("Variant modal was not found in product.html");
        return;
    }

    selectedProduct = product;
    selectedButton = button;
    selectedVariants = {};

    var productName = document.getElementById("variant-product-name");

    if (productName) {
        productName.textContent = product.name;
    }

    var shoeGroup = document.getElementById("shoeSizeGroup");
    var shoeOptions = document.getElementById("shoeSizeOptions");
    var isShoe = isShoeProduct(product);

    if (shoeGroup) {
        shoeGroup.style.display = isShoe ? "" : "none";
    }

    if (shoeOptions && isShoe) {
        var shoeButtons = shoeOptions.querySelectorAll(".option-btn");

        shoeButtons.forEach(function(btn, index) {
            btn.classList.toggle("active", index === 0);
        });

        var selectedShoeSize =
            document.getElementById("selectedShoeSize");

        if (selectedShoeSize && shoeButtons.length > 0) {
            selectedShoeSize.textContent =
                shoeButtons[0].dataset.value ||
                shoeButtons[0].textContent.trim();

            selectedVariants.size =
                selectedShoeSize.textContent;
        }
    }

    modal.querySelectorAll(".variant-group").forEach(function(group) {
        var type = group.dataset.group;

        if (type === "size" || type === "color") {
            populateOptions(
                group,
                type === "size" ? product.sizes : product.colors,
                type
            );
        }
    });

    modal.hidden = false;
}

function displayProducts(productArray) {
    if (!productList) {
        console.error("Product list element was not found.");
        return;
    }

    productList.innerHTML = "";

    if (productCount) {
        productCount.textContent =
            productArray.length + " products found";
    }

    if (noProducts) {
        noProducts.hidden = productArray.length !== 0;
        noProducts.textContent =
            "😔 No products found. Try another search.";
    }

    productArray.forEach(function(product) {
        var card = document.createElement("div");
        card.className = "product-card";

        var imageContainer = document.createElement("div");
        imageContainer.className = "product-image";

        var image = document.createElement("img");
        image.src = product.image || "img/no-image.png";
        image.alt = product.name;
        image.loading = "lazy";

        image.addEventListener("error", function() {
            image.style.display = "none";
            imageContainer.textContent = "Image not available";
        });

        imageContainer.appendChild(image);

        var name = document.createElement("h3");
        name.textContent = product.name;

        var category = document.createElement("p");
        category.className = "product-category";
        category.textContent = product.category;

        var price = document.createElement("p");
        price.className = "product-price";
        price.textContent = product.price + " ETB";

        var button = document.createElement("button");
        button.type = "button";
        button.className = "add-button";
        button.textContent = "🛒 Add to Cart";

        button.addEventListener("click", function() {
            var hasVariants =
                (Array.isArray(product.sizes) && product.sizes.length > 0) ||
                (Array.isArray(product.colors) && product.colors.length > 0);

            if (hasVariants || isShoeProduct(product)) {
                openVariantModal(product, button);
            } else {
                addToCart(product, button);
            }
        });

        card.appendChild(imageContainer);
        card.appendChild(name);
        card.appendChild(category);
        card.appendChild(price);
        card.appendChild(button);

        productList.appendChild(card);
    });
}

function filterCategory(category) {
    if (searchInput) {
        searchInput.value = "";
    }

    var selectedCategory = normalizeCategory(category);

    var clothingBtn = document.getElementById("clothing-btn");
    var clothingSubmenu = document.getElementById("clothing-submenu");

    if (clothingSubmenu && selectedCategory !== "clothing") {
        clothingSubmenu.hidden = true;

        if (clothingBtn) {
            clothingBtn.setAttribute("aria-expanded", "false");
        }
    }

    var filteredProducts;

    if (selectedCategory === "all") {
        filteredProducts = products;

        if (categoryTitle) {
            categoryTitle.textContent = "🎄 All Products";
        } } else if (selectedCategory === "clothing") {
        filteredProducts = products.filter(isClothingProduct);

        if (categoryTitle) {
            categoryTitle.textContent = "Clothing Products";
        }
    } else {
        filteredProducts = products.filter(function(product) {
            return normalizeCategory(product.category) === selectedCategory;
        });

        if (categoryTitle) {
            categoryTitle.textContent =
                String(category).trim() + " Products";
        }
    }

    displayProducts(filteredProducts);

    categoryButtons.forEach(function(button) {
        button.classList.toggle(
            "active",
            normalizeCategory(button.dataset.category) === selectedCategory
        );
    });
}

function showClothingProducts() {
    var clothingItems = products.filter(isClothingProduct);

    if (searchInput) {
        searchInput.value = "";
    }

    if (categoryTitle) {
        categoryTitle.textContent = "Clothing Products";
    }

    displayProducts(clothingItems);

    categoryButtons.forEach(function(button) {
        button.classList.toggle(
            "active",
            button.id === "clothing-btn"
        );
    });
}

document.addEventListener("click", function(event) {
    var button = event.target.closest(".category-btn[data-category]");

    if (!button) return;

    if (button.id === "clothing-btn") {
        event.preventDefault();

        var submenu = document.getElementById("clothing-submenu");

        if (submenu) {
            var willOpen = submenu.hidden;
            submenu.hidden = !willOpen;

            button.setAttribute("aria-expanded", String(willOpen));
        }

        showClothingProducts();
        return;
    }

    filterCategory(button.dataset.category);
});

function searchProducts() {
    if (!searchInput) return;

    var rawValue = searchInput.value.trim();
    var searchValue = rawValue.toLowerCase();

    if (searchValue === "") {
        filterCategory("All");
        return;
    }

    var results = products.filter(function(product) {
        var name = String(product.name || "").toLowerCase();
        var category = String(product.category || "").toLowerCase();
        var price = String(product.price || "");

        return name.includes(searchValue) ||
            category.includes(searchValue) ||
            price.includes(searchValue);
    });

    if (categoryTitle) {
        categoryTitle.textContent = "🔍 Search Results";
    }

    categoryButtons.forEach(function(button) {
        button.classList.remove("active");
    });

    displayProducts(results);

    if (results.length === 0 && noProducts) {
        noProducts.textContent =
            '❌ There is no product named "' + rawValue + '".';

        noProducts.hidden = false;
    }
}

if (searchButton) {
    searchButton.addEventListener("click", function(event) {
        event.preventDefault();
        searchProducts();
    });
}

if (searchInput) {
    searchInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            event.preventDefault();
            searchProducts();
        }
    });
}

document.addEventListener("DOMContentLoaded", function() {
    var modal = document.getElementById("variant-modal");

    if (!modal) {
        console.warn("Variant modal not found.");
        return;
    }

    modal.querySelectorAll(".variant-group").forEach(function(group) {
        group.addEventListener("click", function(event) {
            var button = event.target.closest("button");

            if (!button || !group.contains(button)) return;

            group.querySelectorAll("button").forEach(function(option) {
                option.classList.remove("active");
            });

            button.classList.add("active");

            var type = group.dataset.group;
            selectedVariants[type] = button.dataset.value;

            var label = document.getElementById(
                type === "size" ? "selectedSize" : "selectedColor"
            );

            if (label) {
                label.textContent = button.dataset.value;
            }
        });
    });

    var shoeOptions = document.getElementById("shoeSizeOptions");

    if (shoeOptions) {
        shoeOptions.addEventListener("click", function(event) {
            var button = event.target.closest(".option-btn");

            if (!button) return;

            shoeOptions.querySelectorAll(".option-btn").forEach(
                function(option) {
                    option.classList.remove("active");
                }
            );

            button.classList.add("active");

            var label = document.getElementById("selectedShoeSize");

            if (label) {
                label.textContent =
                    button.dataset.value || button.textContent.trim();
            }
        });
    }

    var closeButton = document.getElementById("close-variant-btn");

    if (closeButton) {
        closeButton.addEventListener("click", function() {
            modal.hidden = true;
        });
    }

    var cancelButton = document.getElementById("cancel-variant-btn");

    if (cancelButton) {
        cancelButton.addEventListener("click", function() {
            modal.hidden = true;
        });
    }

    var confirmButton = document.getElementById("confirm-variant-btn");

    if (confirmButton) {
        confirmButton.addEventListener("click", function() {
            if (!selectedProduct) return;

            var shoeGroup = document.getElementById("shoeSizeGroup");

            if (shoeGroup && shoeGroup.style.display !== "none") {
                var shoeSize =
                    document.getElementById("selectedShoeSize");

                if (shoeSize && shoeSize.textContent.trim()) {
                    selectedVariants.size = shoeSize.textContent.trim();
                }
            }

            addToCart(
                selectedProduct,
                selectedButton,
                selectedVariants
            );

            modal.hidden = true;
        });
    }
});

updateCartCount();

var urlParams = new URLSearchParams(window.location.search);
var savedSearch = urlParams.get("search");
var urlCategory = urlParams.get("category");

try {
    if (!savedSearch) {
        savedSearch = localStorage.getItem("searchProduct");
    }
} catch (error) {
    console.error(error);
}

var savedCategory = null;

try {
    savedCategory = localStorage.getItem("selectedCategory");
} catch (error) {
    console.error(error);
}

if (savedSearch && searchInput) {
    searchInput.value = savedSearch;
    searchProducts();

    try {
        localStorage.removeItem("searchProduct");
    } catch (error) {
        console.error(error);
    }
} else if (urlCategory) {
    filterCategory(urlCategory);
} else if (savedCategory) {
    try {
        localStorage.removeItem("selectedCategory");
    } catch (error) {
        console.error(error);
    }

    filterCategory(savedCategory);
} else {
    filterCategory("All");
}

window.addEventListener("pageshow", function() {
    products = loadProducts();
    updateCartCount();

    if (searchInput && searchInput.value.trim() !== "") {
        searchProducts();
    } else {
        var activeButton =
            document.querySelector(".category-btn.active");

        var category = activeButton
            ? activeButton.dataset.category
             var clothingItems = products.filter(isClothingProduct);

        if (activeButton && activeButton.id === "clothing-btn") {
            showClothingProducts();
        } else {
            filterCategory(category);
        }
    }
});

console.log("FreshGulit Product Shop Loaded Successfully!");

