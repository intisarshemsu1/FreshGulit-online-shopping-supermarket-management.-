"use strict";
var ALL_PRODUCTS = [
    {name:"Banana", price:80, category:"Produce", image:"img/banana..jpeg"},
    {name:"Avocado", price:60, category:"Produce", image:"img/Avocado.jpeg"},
    {name:"Orange", price:120, category:"Produce", image:"img/orange.jpeg"},
    {name:"Tomato", price:70, category:"Produce", image:"img/tomato.jpeg"},
    {name:"Carrot", price:65, category:"Produce", image:"img/carrot.jpeg"},
    {name:"Potato", price:55, category:"Produce", image:"img/potato.jpeg"},
    {name:"Apple", price:180, category:"Produce", image:"img/apple.jpeg"},
    {name:"Onion", price:90, category:"Produce", image:"img/onion.jpeg"},
    {name:"Cabbage", price:75, category:"Produce", image:"img/cabbage.jpeg"},
    {name:"strawberry", price:150, category:"Produce", image:"img/strawberry.jpeg"},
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

    {name:"Smartphone", price:15000, category:"Electronics", image:"img/smartphone.jpeg"},
    {name:"Laptop", price:45000, category:"Electronics", image:"img/laptop.jpeg"},
    {name:"Tablet", price:12000, category:"Electronics", image:"img/tablet.jpeg"},
    {name:"Smart TV 32\"", price:25000, category:"Electronics", image:"img/smart-tv.jpeg"},
    {name:"Headphones", price:1800, category:"Electronics", image:"img/headphones.jpeg"},
    {name:"Earphones", price:450, category:"Electronics", image:"img/earphones.jpeg"},
    {name:"Bluetooth Speaker", price:2500, category:"Electronics", image:"img/speaker.jpeg"},
    {name:"Smartwatch", price:3500, category:"Electronics", image:"img/smartwatch.jpeg"},
    {name:"Power Bank 10000mAh", price:1500, category:"Electronics", image:"img/power-bank.jpeg"},
    {name:"USB Flash Drive 32GB", price:500, category:"Electronics", image:"img/usb-drive.jpeg"},
    {name:"Wireless Mouse", price:800, category:"Electronics", image:"img/mouse.jpeg"},
    {name:"Keyboard", price:1200, category:"Electronics", image:"img/keyboard.jpeg"},
    {name:"Phone Charger", price:350, category:"Electronics", image:"img/charger.jpg"},
    {name:"Extension Cord", price:400, category:"Electronics", image:"img/extension-cord.jpeg"},
    {name:"Printer", price:8500, category:"Electronics", image:"img/printer.jpeg"},
    {name:"Digital Camera", price:32000, category:"Electronics", image:"img/camera.jpeg"},
    {name:"Wi-Fi Router", price:2200, category:"Electronics", image:"img/router.jpeg"},
    {name:"Microphone", price:3000, category:"Electronics", image:"img/microphone.jpeg"},
    {name:"Gaming Console", price:35000, category:"Electronics", image:"img/console.jpeg"},
    {name:"Electric Kettle", price:900, category:"Electronics", image:"img/kettle.jpeg"},
    {name:"Blender", price:3500, category:"Electronics", image:"img/blender.jpeg"},
    {name:"Electric Iron", price:1200, category:"Electronics", image:"img/iron.jpeg"},
    {name:"Microwave Oven", price:8000, category:"Electronics", image:"img/microwave.jpeg"},
    {name:"Electric Fan", price:2200, category:"Electronics", image:"img/fan.jpeg"},
    {name:"AA Batteries Pack", price:120, category:"Electronics", image:"img/batteries.jpeg"},
    {name:"HDMI Cable", price:300, category:"Electronics", image:"img/hdmi.jpeg"},
    {name:"Webcam", price:1800, category:"Electronics", image:"img/webcam.jpeg"},
    {name:"Monitor", price:12000, category:"Electronics", image:"img/monitor.jpeg"},
    {name:"External Hard Drive", price:6500, category:"Electronics", image:"img/hard-drive.jpeg"},
    {name:"Surge Protector", price:600, category:"Electronics", image:"img/surge-protector.jpeg"},
    {name:"Air Conditioner", price:35000, category:"Electronics", image:"img/air-conditioner.jpeg"},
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
    {name:"Rice Cooker", price:2500, category:"Electronics", image:"img/rice-cooker.jpeg"},

    {name:"Fresh Milk", price:100, category:"Dairy", image:"img/milk.jpeg"},
    {name:"Yogurt", price:90, category:"Dairy", image:"img/yogurt.jpeg"},
    {name:"Cheese", price:250, category:"Dairy", image:"img/cheese.jpeg"},
    {name:"Butter", price:180, category:"Dairy", image:"img/butter.jpeg"},
    {name:"Cream", price:160, category:"Dairy", image:"img/cream.jpeg"},
    {name:"Strawberry Yogurt", price:110, category:"Dairy", image:"img/strawberry-yogurt.jpeg"},
    {name:"eggs", price:25, category:"Dairy", image:"img/eggs.jpeg"},
    {name:"Milk", price:220, category:"Dairy", image:"img/milk.jpeg"},
    {name:"Ice Cream", price:200, category:"Dairy", image:"img/ice-cream.jpeg"},
    {name:"Condensed Milk", price:170, category:"Dairy", image:"img/condensed-milk.jpeg"},
   {name:"Mozzarella Cheese", price:350, category:"Dairy", image:"img/mozzarella.jpeg"},
    {name:"Greek Yogurt", price:180, category:"Dairy", image:"img/greek-yogurt.jpeg"},
    {name:"Chocolate Milk", price:130, category:"Dairy", image:"img/chocolate-milk.jpeg"},
    {name:"Vanilla Ice Cream", price:250, category:"Dairy", image:"img/vanilla-ice-cream.jpeg"},
    {name:"Whipping Cream", price:280, category:"Dairy", image:"img/whipping-cream.jpeg"},
    {name:"Cheddar Cheese", price:320, category:"Dairy", image:"img/cheddar-cheese.jpeg"},

    {name:"chicken breast", price:450, category:"Meat", image:"img/chicken breast.jpeg"},
    {name:"whole chicken", price:700, category:"Meat", image:"img/whole chicken.jpeg"},
    {name:"beef", price:550, category:"Meat", image:"img/beef.jpeg"},
    {name:"Minced Beef", price:500, category:"Meat", image:"img/Minced Beef.jpeg"},
    {name:"Fish Fillet", price:400, category:"Meat", image:"img/Fish Fillet.jpeg"},
    {name:"Tilapia", price:350, category:"Meat", image:"img/Tilapia.jpeg"},
    {name:"Chicken Wings", price:380, category:"Meat", image:"img/Chicken Wings.jpeg"},
    {name:"beef sausage", price:300, category:"Meat", image:"img/beef sausage.jpeg"},
    {name:"lamb meat", price:650, category:"Meat", image:"img/lamb meat.jpeg"},
    {name:"chicken drumsticks", price:420, category:"Meat", image:"img/chicken drumsticks.jpeg"},
    {name:"Turkey", price:1200, category:"Meat", image:"img/turkey.jpeg"},
    {name:"Salmon", price:850, category:"Meat", image:"img/salmon.jpeg"},
    {name:"Shrimp", price:750, category:"Meat", image:"img/shrimp.jpeg"},
    {name:"Beef Steak", price:700, category:"Meat", image:"img/beef-steak.jpeg"},
    {name:"Chicken Sausage", price:320, category:"Meat", image:"img/chicken-sausage.jpeg"},
    {name:"Smoked Fish", price:500, category:"Meat", image:"img/smoked-fish.jpeg"},

    {name:"White Bread", price:30, category:"Bakery", image:"img/white-bread.jpeg"},
    {name:"Barely Bread", price:45, category:"Bakery", image:"img/barely bread.jpeg"},
    {name:"Croissant", price:80, category:"Bakery", image:"img/croissant.jpeg"},
    {name:"Doughnut", price:100, category:"Bakery", image:"img/doughnut.jpeg"},
    {name:"Cupcake", price:110, category:"Bakery", image:"img/cupcake.jpeg"},
    {name:"Cookies", price:150, category:"Bakery", image:"img/cookies.jpeg"},
    {name:"Chocolate Cake", price:250, category:"Bakery", image:"img/Chocolate cake.jpeg"},
    {name:"Baguette", price:90, category:"Bakery", image:"img/baguette.jpeg"},
    {name:"Banana Bread", price:120, category:"Bakery", image:"img/banana-bread.jpeg"},
    {name:"Muffin", price:85, category:"Bakery", image:"img/muffin.jpeg"},
    {name:"Chocolate Croissant", price:120, category:"Bakery", image:"img/chocolate-croissant.jpeg"},
    {name:"Garlic Bread", price:110, category:"Bakery", image:"img/garlic-bread.jpeg"},
    {name:"Cheese Pizza", price:350, category:"Bakery", image:"img/cheese-pizza.jpeg"},
    {name:"Cinnamon Roll", price:130, category:"Bakery", image:"img/cinnamon-roll.jpeg"},
    {name:"Brownies", price:150, category:"Bakery", image:"img/brownies.jpeg"},
    {name:"Apple Pie", price:200, category:"Bakery", image:"img/apple-pie.jpeg"},
    {name:"Pancakes", price:180, category:"Bakery", image:"img/pancakes.jpeg"},
    {name:"French Toast", price:160, category:"Bakery", image:"img/french-toast.jpeg"},


    {name:"Rice", price:180, category:"Pantry", image:"img/rice.jpeg"},
    {name:"Pasta", price:120, category:"Pantry", image:"img/pasta.jpeg"},
    {name:"Macaroni", price:110, category:"Pantry", image:"img/macaroni.jpeg"},
    {name:"Cooking Oil", price:250, category:"Pantry", image:"img/cooking-oil.jpeg"},
    {name:"Sugar", price:100, category:"Pantry", image:"img/sugar.jpeg"},
    {name:"Flour", price:90, category:"Pantry", image:"img/flour.jpeg"},
    {name:"Red Lentils", price:140, category:"Pantry", image:"img/red-lentils.jpeg"},
    {name:"Chickpeas", price:130, category:"Pantry", image:"img/chickpeas.jpeg"},
    {name:"Spaghetti", price:125, category:"Pantry", image:"img/spaghetti.jpeg"},
    {name:"Salt", price:35, category:"Pantry", image:"img/salt.jpeg"},
    {name:"Peanut Butter", price:280, category:"Pantry", image:"img/peanut-butter.jpeg"},
    {name:"Honey", price:350, category:"Pantry", image:"img/honey.jpeg"},
    {name:"Tomato Sauce", price:120, category:"Pantry", image:"img/tomato-sauce.jpeg"},
    {name:"Mayonnaise", price:180, category:"Pantry", image:"img/mayonnaise.jpeg"},
    {name:"Ketchup", price:150, category:"Pantry", image:"img/ketchup.jpeg"},
    {name:"Corn Flakes", price:220, category:"Pantry", image:"img/corn-flakes.jpeg"},
    {name:"Oatmeal", price:170, category:"Pantry", image:"img/oatmeal.jpeg"},
    {name:"Black Beans", price:140, category:"Pantry", image:"img/black-beans.jpeg"},


    {name:"bottled water", price:25, category:"Drinks", image:"img/bottled water.jpeg"},
    {name:"orange juice", price:100, category:"Drinks", image:"img/orange juice.jpeg"},
    {name:"mango juice", price:110, category:"Drinks", image:"img/mango juice.jpeg"},
    {name:"apple juice", price:120, category:"Drinks", image:"img/apple juice.jpeg"},
    {name:"coca cola", price:45, category:"Drinks", image:"img/coca cola.jpeg"},
    {name:"sprite", price:45, category:"Drinks", image:"img/sprite.jpeg"},
    {name:"mineral water", price:40, category:"Drinks", image:"img/mineral water.jpeg"},
    {name:"coffee", price:180, category:"Drinks", image:"img/coffee.jpeg"},
    {name:"tea", price:100, category:"Drinks", image:"img/tea.jpeg"},
    {name:"chocolate drink", price:130, category:"Drinks", image:"img/chocolate drink.jpeg"},
    {name:"Energy Drink", price:100, category:"Drinks", image:"img/energy-drink.jpeg"},
    {name:"Iced Coffee", price:180, category:"Drinks", image:"img/iced-coffee.jpeg"},
    {name:"Lemonade", price:90, category:"Drinks", image:"img/lemonade.jpeg"},
    {name:"Strawberry Smoothie", price:200, category:"Drinks", image:"img/strawberry-smoothie.jpeg"},
    {name:"Green Tea", price:120, category:"Drinks", image:"img/green-tea.jpeg"},
    {name:"Milkshake", price:180, category:"Drinks", image:"img/milkshake.jpeg"},
    {name:"Pineapple Juice", price:130, category:"Drinks", image:"img/pineapple-juice.jpeg"},




    
    {name:"chips", price:50, category:"Snacks", image:"img/chips.jpeg"},
    {name:"popcorn", price:60, category:"Snacks", image:"img/popcorn.jpeg"},
    {name:"chocolate Bar", price:90, category:"Snacks", image:"img/chocolate bar.jpeg"},
    {name:"biscuits", price:70, category:"Snacks", image:"img/biscuits.jpeg"},
    {name:"crackers", price:65, category:"Snacks", image:"img/crackers.jpeg"},
    {name:"peanuts", price:80, category:"Snacks", image:"img/peanuts.jpeg"},
    {name:"candy", price:40, category:"Snacks", image:"img/candy.jpeg"},
    {name:"cashew nuts", price:180, category:"Snacks", image:"img/cashew nuts.jpeg"},
    {name:"cookies", price:100, category:"Snacks", image:"img/cookies.jpeg"},
    {name:"granola Bar", price:85, category:"Snacks", image:"img/granola bar.jpeg"},
    {name:"Potato Chips", price:65, category:"Snacks", image:"img/potato-chips.jpeg"},
    {name:"Chocolate Cookies", price:130, category:"Snacks", image:"img/chocolate-cookies.jpeg"},
    {name:"Popcorn Caramel", price:100, category:"Snacks", image:"img/caramel-popcorn.jpeg"},
    {name:"Almonds", price:220, category:"Snacks", image:"img/almonds.jpeg"},
    {name:"Chocolate Wafers", price:90, category:"Snacks", image:"img/chocolate-wafers.jpeg"},
    {name:"Gummy Bears", price:80, category:"Snacks", image:"img/gummy-bears.jpeg"},
    {name:"Potato Crackers", price:75, category:"Snacks", image:"img/potato-crackers.jpeg"},

    {name:"Face Wash", price:250, category:"Skincare", image:"img/Face Wash.png"},
    {name:"Moisturizer", price:300, category:"Skincare", image:"img/Moisturizer.png"},
    {name:"Sunscreen", price:450, category:"Skincare", image:"img/Sunscreen.png"},
    {name:"Body Lotion", price:280, category:"Skincare", image:"img/Body Lotion.png"},
    {name:"Facial Cleanser", price:320, category:"Skincare", image:"img/Facial Cleanser.png"},
    {name:"Lip Balm", price:120, category:"Skincare", image:"img/Lip Balm.png"},
    {name:"Face Serum", price:500, category:"Skincare", image:"img/Face Serum.png"},
    {name:"Toner", price:350, category:"Skincare", image:"img/Toner.png"},
    {name:"Hand Cream", price:180, category:"Skincare", image:"img/Hand Cream.png"},
    {name:"Aloe Vera Gel", price:220, category:"Skincare", image:"img/Aloe Vera Gel.png"},
    {name:"Vitamin C Cream", price:380, category:"Skincare", image:"img/Vitamin C Cream.png"},
    {name:"Night Cream", price:420, category:"Skincare", image:"img/Night Cream.png"},
    {name:"Hand Sanitizer", price:150, category:"Skincare", image:"img/Hand Sanitizer.png"},
    {name:"Makeup Remover", price:260, category:"Skincare", image:"img/Makeup Remover.png"},
    {name:"Baby Lotion", price:240, category:"Skincare", image:"img/Baby Lotion.png"},
    {name:"Foot Cream", price:200, category:"Skincare", image:"img/Foot Cream.png"},
    {name:"Exfoliating Scrub", price:330, category:"Skincare", image:"img/Exfoliating Scrub.png"},



       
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

    {name:"Laundry Detergent", price:180, category:"Household", image:"img/laundry-detergent.jpeg"},
    {name:"Dishwashing Liquid", price:100, category:"Household", image:"img/dishwashing-liquid.jpeg"},
    {name:"Bar Soap", price:35, category:"Household", image:"img/bar-soap.jpeg"},
    {name:"Toilet Cleaner", price:150, category:"Household", image:"img/toilet-cleaner.jpeg"},
    {name:"Tissue Paper", price:80, category:"Household", image:"img/tissue-paper.jpeg"},
    {name:"Floor Cleaner", price:130, category:"Household", image:"img/floor-cleaner.jpeg"},
    {name:"Sponge", price:30, category:"Household", image:"img/sponge.jpeg"},
    {name:"Bleach", price:90, category:"Household", image:"img/bleach.jpeg"},
    {name:"Garbage Bags", price:70, category:"Household", image:"img/garbage-bags.jpeg"},
    {name:"Air Freshener", price:160, category:"Household", image:"img/air-freshener.jpeg"},

    {name:"Cozy Sweater", price:850, category:"Holiday", image:"img/cozy-sweater.svg"},
    {name:"Winter Scarf", price:450, category:"Holiday", image:"img/holiday-scarf.svg"},
    {name:"Gift Box", price:600, category:"Holiday", image:"img/gift-box.svg"},
    {name:"Holiday Pajamas", price:750, category:"Holiday", image:"img/holiday-pajamas.svg"},
    {name:"Christmas Hat", price:300, category:"Holiday", image:"img/christmas-hat.svg"},
    {name:"Holiday Slippers", price:550, category:"Holiday", image:"img/holiday-slippers.svg"},
    {name:"Christmas Tree", price:1800, category:"Holiday", image:"img/christmas-tree.jpeg"},
    {name:"Christmas Lights", price:650, category:"Holiday", image:"img/christmas-lights.jpeg"},
    {name:"Christmas Ornaments", price:400, category:"Holiday", image:"img/christmas-ornaments.jpeg"},
    {name:"Holiday Candle Set", price:350, category:"Holiday", image:"img/holiday-candles.jpeg"},
    {name:"Gift Basket", price:950, category:"Holiday", image:"img/gift-basket.jpeg"},
    {name:"Gift Wrapping Paper", price:200, category:"Holiday", image:"img/gift-wrapping.jpeg"},
    {name:"Christmas Greeting Card", price:100, category:"Holiday", image:"img/greeting-card.jpeg"},
    {name:"Holiday Tablecloth", price:700, category:"Holiday", image:"img/holiday-tablecloth.jpeg"},
    {name:"Decorative Wreath", price:550, category:"Holiday", image:"img/christmas-wreath.jpeg"},
    {name:"Festive Mug", price:300, category:"Holiday", image:"img/festive-mug.jpeg"},
    {name:"Holiday Blanket", price:1100, category:"Holiday", image:"img/holiday-blanket.jpeg"},
    {name:"Christmas Stockings", price:250, category:"Holiday", image:"img/christmas-stockings.jpeg"},
    {name:"White Celebration Dress", price:1600, category:"Holiday", image:"img/white-dress.jpeg"},
    {name:"Traditional Ethiopian Netela", price:1200, category:"Holiday", image:"img/netela.jpeg"},
    {name:"Genna Gift Package", price:1300, category:"Holiday", image:"img/genna-gift.jpeg"},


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
{name:"Laundry Basket", price:550, category"Home & Kitchen", image:"img/laundry-basket.jpeg"},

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


{name:"Engine Oil 5L",price:2800,category:"Automotive",image:"img/engine-oil.jpeg"},
{name:"Car Wash Shampoo",price:450,category:"Automotive",image:"img/car-shampoo.jpeg"},
{name:"Microfiber Cleaning Cloth",price:180,category:"Automotive",image:"img/microfiber-cloth.jpeg"},
{name:"Windshield Wipers Pair",price:750,category:"Automotive",image:"img/wipers.jpeg"},
{name:"Car Air Freshener",price:220,category:"Automotive",image:"img/car-freshener.jpeg"},
{name:"Tire Inflator Pump",price:2400,category:"Automotive",image:"img/tire-pump.jpeg"},
{name:"Car Battery",price:6500,category:"Automotive",image:"img/car-battery.jpeg"},
{name:"Jumper Cables",price:850,category:"Automotive",image:"img/jumper-cables.jpeg"},
{name:"Car Tool Kit",price:1900,category:"Automotive",image:"img/car-tool-kit.jpeg"},
{name:"Car Wax Polish",price:520,category:"Automotive",image:"img/car-wax.jpeg"},
{name:"Tire Pressure Gauge",price:380,category:"Automotive",image:"img/pressure-gauge.jpeg"},
{name:"Dashboard Cleaner",price:290,category:"Automotive",image:"img/dashboard-cleaner.jpeg"},
{name:"Car Phone Holder",price:350,category:"Automotive",image:"img/phone-holder.jpeg"},
{name:"Steering Wheel Cover",price:600,category:"Automotive",image:"img/steering-cover.jpeg"},
{name:"Car Seat Cushion",price:1100,category:"Automotive",image:"img/seat-cushion.jpeg"},
{name:"Emergency Warning Triangle",price:320,category:"Automotive",image:"img/warning-triangle.jpeg"},
{name:"Coolant Fluid",price:480,category:"Automotive",image:"img/coolant.jpeg"},
{name:"Brake Fluid",price:420,category:"Automotive",image:"img/brake-fluid.jpeg"},
{name:"Car Cover",price:1700,category:"Automotive",image:"img/car-cover.jpeg"},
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
{name:"License Plate Frame",price:250,category:"Automotive",image:"img/plate-frame.jpeg"}

];

function getCartArray() {
    try {
        var parsed = JSON.parse(localStorage.getItem("freshCart"));
        if (Array.isArray(parsed)) return parsed;
    } catch (e) {}
    return [];
}
function getCart() {
    return getCartArray();
}
[12/19/2026 3:34 PM] Elbethel: function updateCartCount() {
    var cartItems = getCartArray();
    var total = 0;
    cartItems.forEach(function(item) {
        var q = Number(item.quantity);
        if (!q) q = 1;
        total = total + q;
    });

    var countEl = document.getElementById("count");
    var countEl2 = document.getElementById("cart-count");
    if (countEl) countEl.textContent = total;
    if (countEl2) countEl2.textContent = total;
}
updateCartCount();

function copyPromo() {
    if (navigator.clipboard) navigator.clipboard.writeText("FRESH10");
    var btn = document.getElementById("copyBtn");
    if (!btn) return;
    btn.innerText = "✓ Copied!";
    btn.style.background = "#176b45";
    setTimeout(function() {
        btn.innerText = "Copy Code";
        btn.style.background = "#b51f32";
    }, 2000);
}
window.copyPromo = copyPromo;

function updateCountdown() {
    var daysEl = document.getElementById("days");
    var hoursEl = document.getElementById("hours");
    var minutesEl = document.getElementById("minutes");
    var secondsEl = document.getElementById("seconds");
    if (!daysEl) return;

    var now = new Date();
var year = now.getFullYear();

var christmas = new Date(year, 0, 7, 0, 0, 0);

if (now >= christmas) {
    christmas = new Date(year + 1, 0, 7, 0, 0, 0);
}

    var diff = christmas - now;
    if (diff < 0) diff = 0;

    daysEl.textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
    if (hoursEl) hoursEl.textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, "0");
    if (minutesEl) minutesEl.textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, "0");
    if (secondsEl) secondsEl.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

function renderHomeProducts(list, titleText, emptyText) {
    var productList = document.getElementById("product-list");
    var noProducts = document.getElementById("no-products");
    var sectionTitle = document.querySelector("#products .section-title");

    if (!productList) return;

    if (sectionTitle && titleText) sectionTitle.textContent = titleText;
    productList.innerHTML = "";

    if (list.length === 0) {
        if (noProducts) {
            if (emptyText) noProducts.textContent = emptyText;
            else noProducts.textContent = "No products found.";
            noProducts.hidden = false;
        }
        return;
    }

    if (noProducts) noProducts.hidden = true;

    list.forEach(function(product) {
        var card = document.createElement("div");
        card.className = "product-card";

        var html = "";
        html = html + '<div class="product-image">';
        html = html + '<img src="' + product.image + '" alt="' + product.name + '" loading="lazy">';
        html = html + '</div>';
        html = html + '<h3>' + product.name + '</h3>';
        html = html + '<p class="product-category">' + product.category + '</p>';
        html = html + '<p class="product-price">' + product.price + ' ETB</p>';
        html = html + '<button type="button" class="add-button">🛒 Add to Cart</button>';

        card.innerHTML = html;

        var img = card.querySelector("img");
        if (img) {
            img.addEventListener("error", function() {
                this.style.display = "none";
                this.parentElement.textContent = "Image not available";
            });
        }

        var btn = card.querySelector(".add-button");
        if (btn) {
            btn.addEventListener("click", function() {
                var cartItems = getCartArray();
                var existing = null;
                cartItems.forEach(function(item) {
                    if (item.name === product.name) existing = item;
                });

                if (existing) {
[12/19/2026 3:34 PM] Elbethel: var q = Number(existing.quantity);
                    if (!q) q = 1;
                    existing.quantity = q + 1;
                } else {
                    cartItems.push({
                        name: product.name,
                        price: product.price,
                        category: product.category,
                        image: product.image,
                        quantity: 1
                    });
                }

                try { localStorage.setItem("freshCart", JSON.stringify(cartItems)); } catch (e) {}
                updateCartCount();

                btn.textContent = "✓ Added!";
                btn.style.background = "#b51f32";
                setTimeout(function() {
                    btn.textContent = "🛒 Add to Cart";
                    btn.style.background = "";
                }, 1200);
            });
        }

        productList.appendChild(card);
    });
}

function runHomeSearch() {
    var input = document.getElementById("search-input");
    var raw = "";

    if (input) {
        raw = input.value.trim();
    }

    var q = raw.toLowerCase();

    if (q === "") {
        renderHomeProducts(
            ALL_PRODUCTS.slice(0, 8),
            "Featured Products",
            ""
        );
        return;
    }

    var matches = ALL_PRODUCTS.filter(function(product) {
        var nameMatch = product.name.toLowerCase().indexOf(q) !== -1;
        var catMatch = product.category.toLowerCase().indexOf(q) !== -1;

        return nameMatch || catMatch;
    });

    if (matches.length === 0) {
        renderHomeProducts(
            [],
            'Search Results for "' + raw + '"',
            'No products found for "' + raw + '".'
        );
    } else {
        renderHomeProducts(
            matches,
            'Search Results for "' + raw + '"',
            ""
        );
    }

    var section = document.getElementById("products");

    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}

var homeSearchBtn = document.getElementById("search-btn");
var homeSearchInput = document.getElementById("search-input");

if (homeSearchBtn) {
    homeSearchBtn.addEventListener("click", function(e) {
        e.preventDefault();
        runHomeSearch();
    });
}

if (homeSearchInput) {
    homeSearchInput.addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            e.preventDefault();
            runHomeSearch();
        }
    });
}

var params = new URLSearchParams(window.location.search);
var selectedCategory = params.get("category");

if (selectedCategory) {
    var filteredProducts = ALL_PRODUCTS.filter(function(product) {
        return product.category.toLowerCase() === selectedCategory.toLowerCase();
    });

    renderHomeProducts(
        filteredProducts,
        selectedCategory + " Products",
        "No products found in this category."
    );
} else {
    renderHomeProducts(
        ALL_PRODUCTS.slice(0, 8),
        "Featured Products",
        ""
    );
}

function saveCart(cart) {
    try { localStorage.setItem("freshCart", JSON.stringify(cart)); } catch (e) {}
    updateCartCount();
}

function showToast(message) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.style.display = "block";
    setTimeout(function() { toast.style.display = "none"; }, 1800);
}

function renderCart() {
    var container = document.getElementById("cart-items");
    if (!container) return;

    var cart = getCart();
    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = '<p style="padding:20px;text-align:center;color:#777;">Your cart is empty.</p>';
        var totalZero = document.getElementById("total");
        if (totalZero) totalZero.textContent = "0";
        return;
    }

    var grandTotal = 0;
    cart.forEach(function(item, index) {
        var quantity = Number(item.quantity);
        if (!quantity) quantity = 1;
        var price = Number(item.price);
        if (!price) price = 0;
        var subtotal = quantity * price;
        grandTotal = grandTotal + subtotal;

        var row = document.createElement("div");
        row.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px;border-bottom:1px solid #eee;";
 var html = "";
        html = html + '<div><strong>' + item.name + '</strong><br><small>' + price + ' ETB each</small></div>';
        html = html + '<div style="display:flex;align-items:center;gap:8px">';
        html = html + '<button type="button" data-action="decrease" data-index="' + index + '" style="width:32px;height:32px">−</button>';
        html = html + '<strong>' + quantity + '</strong>';
        html = html + '<button type="button" data-action="increase" data-index="' + index + '" style="width:32px;height:32px">+</button>';
        html = html + '<strong style="min-width:90px;text-align:right">' + subtotal + ' ETB</strong>';
        html = html + '<button type="button" data-action="remove" data-index="' + index + '" style="border:none;background:#b51f32;color:white;padding:7px 9px;border-radius:5px">Remove</button>';
        html = html + '</div>';

        row.innerHTML = html;
        container.appendChild(row);
    });

    var promoInput = document.getElementById("promo-input");
    var discounted = grandTotal;
    if (promoInput && promoInput.value.trim().toUpperCase() === "FRESH10") {
        discounted = grandTotal * 0.9;
    }
    var totalEl = document.getElementById("total");
    if (totalEl) totalEl.textContent = discounted.toFixed(2);
}

document.addEventListener("click", function(event) {
    var button = event.target.closest("button[data-action]");
    if (!button) return;

    var cart = getCart();
    var index = Number(button.dataset.index);
    if (!cart[index]) return;

    if (button.dataset.action === "increase") {
        var q1 = Number(cart[index].quantity);
        if (!q1) q1 = 1;
        cart[index].quantity = q1 + 1;
    }
    if (button.dataset.action === "decrease") {
        var q2 = Number(cart[index].quantity);
        if (!q2) q2 = 1;
        cart[index].quantity = q2 - 1;
        if (cart[index].quantity <= 0) cart.splice(index, 1);
    }
    if (button.dataset.action === "remove") {
        cart.splice(index, 1);
    }

    saveCart(cart);
    renderCart();
});

function applyPromo() {
    var input = document.getElementById("promo-input");
    if (!input) return;
    if (input.value.trim().toUpperCase() === "FRESH10") {
        showToast("FRESH10 applied: 10% off!");
    } else {
        showToast("Invalid promo code.");
    }
    renderCart();
}
window.applyPromo = applyPromo;

renderCart();

function renderCheckout() {
    var container = document.getElementById("checkout-items");
    var totalElement = document.getElementById("checkout-total");
    if (!container) return;
    if (!totalElement) return;

    var cart = getCart();
    container.innerHTML = "";
    var total = 0;

    cart.forEach(function(item) {
        var quantity = Number(item.quantity);
        if (!quantity) quantity = 1;
        var price = Number(item.price);
        if (!price) price = 0;
        total = total + (quantity * price);

        var row = document.createElement("p");
        row.textContent = item.name + " × " + quantity + " — " + (quantity * price) + " ETB";
        container.appendChild(row);
    });

    totalElement.textContent = total.toFixed(2);
}

renderCheckout();

var checkoutForm = document.getElementById("checkout-form");
if (checkoutForm) {
    checkoutForm.addEventListener("submit", function(event) {
        event.preventDefault();
        var cart = getCart();
        if (cart.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        var total = 0;
        cart.forEach(function(item) {
            var p = Number(item.price);
            if (!p) p = 0;
            var q = Number(item.quantity);
            if (!q) q = 1;
            total = total + (p * q);
        });

        var nameInput = document.getElementById("name");
        var phoneInput = document.getElementById("phone");
        var addressInput = document.getElementById("address");

        var customerName = "";
        if (nameInput) customerName = nameInput.value.trim();
[12/19/2026 3:34 PM] Elbethel: var order = {
            id: Date.now(),
            customer: customerName,
            customerInfo: {
                name: customerName,
                phone: phoneInput ? phoneInput.value.trim() : "",
                address: addressInput ? addressInput.value.trim() : ""
            },
            items: cart,
            total: total,
            status: "Pending",
            date: new Date().toISOString().slice(0, 10)
        };

        var orders = [];
        try {
            var parsedOrders = JSON.parse(localStorage.getItem("freshGulitOrders"));
            if (Array.isArray(parsedOrders)) orders = parsedOrders;
        } catch (e) {}

        orders.push(order);
        try { localStorage.setItem("freshGulitOrders", JSON.stringify(orders)); } catch (e) {}
        try { localStorage.removeItem("freshCart"); } catch (e) {}
        window.location.href = "success.html";
    });
}


var loginForm = document.getElementById("login-form");
if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();
        var emailInput = document.getElementById("email");
        var message = document.getElementById("login-msg");
        var email = "";
        if (emailInput) email = emailInput.value.trim();

        try {
            localStorage.setItem("freshGulitCustomer", JSON.stringify({ email: email, loggedIn: true }));
        } catch (e) {}

        if (message) message.style.display = "block";
        setTimeout(function() { window.location.href = "../index.html"; }, 800);
    });
}
