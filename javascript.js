// ================= GLOBAL =================
let heroIndex = 0;

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let selectedAddress = JSON.parse(localStorage.getItem("address")) || null;
let currentUser = JSON.parse(localStorage.getItem("user")) || null;

let currentCategory = [];

// ================= PRODUCTS =================
window.productsData = {
    electronics:[
        { img: "images/hp lap.png", name:"Laptop", brand:"HP", price:55000, rating:4.5, reviews:1200 },
        { img:"images/samsung.png", name:"Mobile", brand:"Samsung", price:15999, rating:4.2, reviews:800 },
         { img:"images/hp pavilion.png", name:"Laptop HP Pavilion", brand:"HP", price:55000, rating:4.5, reviews:1200 },
          { img:"images/samsung phone.png", name:"Smartphone Samsung Galaxy", brand:"Samsung", price:15999, rating:4.2, reviews:800 },
           { img:"images/i pad.png", name:"Tablet Apple iPad", brand:"Apple", price:45000, rating:4.6, reviews:500 },
           { img:"images/sony headphone.png", name:"Headphones Sony WH-1000XM4", brand:"Sony", price:2999, rating:4.4, reviews:350 },
           { img:"images/fossil smartwatch.png", name:"Smartwatch Fossil Gen 6", brand:"Fossil", price:8999, rating:4.1, reviews:200 },
            { img:"images/canon camera.png", name:"Camera Canon EOS 1500D", brand:"Canon", price:35999, rating:4.5, reviews:400 },
             { img:"images/jbl blutooth.png", name:"Bluetooth Speaker JBL", brand:"JBL", price:2999, rating:4.2, reviews:220 },
              { img:"images/logitech mouse.png", name:"Gaming Mouse Logitech", brand:"Logitech", price:1999, rating:4.3, reviews:180 },
              { img:"images/seagate.png", name:"External Hard Drive Seagate", brand:"Seagate", price:4999, rating:4.4, reviews:150 },
              { img:"images/tp link.png", name:"Router TP-Link", brand:"TP-Link", price:1999, rating:4.1, reviews:90 },
              { img:"images/lg monitor.png", name:"Monitor LG 24 inch", brand:"LG", price:12999, rating:4.5, reviews:300 },
               { img:"images/corsair keyboard.png", name:"Keyboard Mechanical", brand:"Corsair", price:6999, rating:4.6, reviews:210 },
               { img:"images/projector.png", name:"Projector Epson", brand:"Epson", price:44999, rating:4.3, reviews:140 },
                { img:"images/mi fitness.png", name:"Fitness Tracker Mi Band", brand:"Mi", price:2499, rating:4.2, reviews:600 },
                 { img:"images/samsung tv.png", name:"Smart TV Samsung 43 inch", brand:"Samsung", price:35999, rating:4.5, reviews:350 },
                  { img:"images/air purifier.png", name:"Air Purifier Philips", brand:"Philips", price:7999, rating:4.3, reviews:120 },
                   { img:"images/dji drone.png", name:"Drone DJI Mini", brand:"DJI", price:45999, rating:4.7, reviews:80 },
                    { img:"images/mi.jpg", name:"Power Bank Mi 20000mAh", brand:"Mi", price:1499, rating:4.2, reviews:500 },
    { img:"images/vr headshot.png", name:"VR Headset Oculus", brand:"Oculus", price:29999, rating:4.4, reviews:90 },
    { img:"images/e20.jpg", name:"Smart Light Bulb Philips", brand:"Philips", price:999, rating:4.1, reviews:75 },
    { img:"images/e21.jpg", name:"Noise Cancelling Earbuds", brand:"Sony", price:6999, rating:4.3, reviews:200 },
    { img:"images/samsung portable.png", name:"Portable SSD Samsung", brand:"Samsung", price:7999, rating:4.5, reviews:150 },
    { img:"images/e23.jpg", name:"Wireless Charger Anker", brand:"Anker", price:1299, rating:4.2, reviews:120 },
    { img:"images/e24.jpg", name:"Smart Plug TP-Link", brand:"TP-Link", price:899, rating:4.1, reviews:70 },
    { img:"images/e25.jpg", name:"Home Security Camera", brand:"Nest", price:9999, rating:4.3, reviews:140 },
    { img:"images/e26.jpg", name:"Smart Door Lock Yale", brand:"Yale", price:17999, rating:4.4, reviews:90 },
    { img:"images/e27.jpg", name:"Action Camera GoPro", brand:"GoPro", price:25999, rating:4.6, reviews:130 },
    { img:"images/e28.jpg", name:"Car Dash Cam", brand:"Nextbase", price:4999, rating:4.2, reviews:80 },
    { img:"images/e29.jpg", name:"Electric Scooter Xiaomi", brand:"Xiaomi", price:45999, rating:4.5, reviews:110 },
    { img:"images/e30.jpg", name:"Smart Thermostat Nest", brand:"Nest", price:12999, rating:4.3, reviews:95 }
  ],
    makeup:[
        { img:"images/maybelline lipstick.png", name:"Lipstick", brand:"Maybelline", price:499, rating:4.3, reviews:500 },
        { img:"images/lakhme foundation.png", name:"Foundation", brand:"Lakme", price:699, rating:4.1, reviews:300 },
        { img:"images/matte lipstick.png", name:"Lipstick Matte", brand:"Maybelline", price:499, rating:4.3, reviews:500 },
    { img:"images/liquid foundation.png", name:"Liquid Foundation", brand:"Lakme", price:699, rating:4.1, reviews:300 },
    { img:"images/compact.png", name:"Compact Powder", brand:"L'Oreal", price:599, rating:4.2, reviews:250 },
    { img:"images/eyeliner.png", name:"Eyeliner", brand:"Maybelline", price:299, rating:4.4, reviews:400 },
    { img:"images/lakhme mascra.png", name:"Mascara", brand:"Lakme", price:399, rating:4.2, reviews:280 },
    { img:"images/nykaa blush.png", name:"Blush", brand:"Nykaa", price:499, rating:4.1, reviews:200 },
    { img:"images/colorbar highlighter.png", name:"Highlighter", brand:"Colorbar", price:799, rating:4.3, reviews:150 },
    { img:"images/insight primer.png", name:"Primer", brand:"Insight", price:299, rating:4.0, reviews:180 },
    { img:"images/makeup kit.png", name:"Makeup Kit", brand:"Swiss Beauty", price:999, rating:4.5, reviews:320 },
    { img:"images/conceler.png", name:"Concealer", brand:"Lakme", price:399, rating:4.2, reviews:210 },
    { img:"images/huda beauty eyeshadow.png", name:"Eyeshadow Palette", brand:"Huda Beauty", price:2499, rating:4.6, reviews:140 },
    { img:"images/setting spray.png", name:"Setting Spray", brand:"Nykaa", price:599, rating:4.3, reviews:110 },
    { img:"images/bb cream granier.png", name:"BB Cream", brand:"Garnier", price:249, rating:4.1, reviews:500 },
    { img:"images/lakhme cc cream.png", name:"CC Cream", brand:"Lakme", price:299, rating:4.2, reviews:450 },
    { img:"images/colorbar nailpolish", name:"Nail Polish", brand:"Colorbar", price:199, rating:4.0, reviews:300 },
    { img:"images/lip gloss.png", name:"Lip Gloss", brand:"Maybelline", price:299, rating:4.1, reviews:200 },
    { img:"images/himalaya facewsh.png", name:"Face Wash", brand:"Himalaya", price:199, rating:4.3, reviews:600 },
    { img:"images/mamaearth serum.png", name:"Face Serum", brand:"Mamaearth", price:699, rating:4.2, reviews:250 },
    { img:"images/neutrogena.png", name:"Sunscreen SPF50", brand:"Neutrogena", price:499, rating:4.5, reviews:400 },
    { img:"images/granier makeup remover.png", name:"Makeup Remover", brand:"Garnier", price:299, rating:4.3, reviews:320 },
    { img:"images/wow face mask.png", name:"Face Mask", brand:"WOW", price:399, rating:4.1, reviews:210 },
    { img:"images/livon serumm.png", name:"Hair Serum", brand:"Livon", price:249, rating:4.0, reviews:300 },
    { img:"images/hair spray.png", name:"Hair Spray", brand:"TRESemme", price:499, rating:4.2, reviews:120 },
    { img:"images/lakhme kajal.png", name:"Kajal", brand:"Lakme", price:199, rating:4.4, reviews:700 },
    { img:"images/eyebrow pencil.png", name:"Eyebrow Pencil", brand:"Maybelline", price:249, rating:4.1, reviews:150 },
    { img:"images/vega makeup brushes.png", name:"Makeup Brushes Set", brand:"Vega", price:799, rating:4.3, reviews:90 },
    { img:"images/beauty blender.png", name:"Beauty Blender", brand:"Real Techniques", price:599, rating:4.2, reviews:110 },
    { img:"images/nykaa compact.png", name:"Compact Mirror", brand:"Nykaa", price:199, rating:4.0, reviews:60 },
    { img:"images/face oil.png", name:"Face Oil", brand:"Biotique", price:299, rating:4.1, reviews:140 },
    { img:"images/nivea lip balm.png", name:"Lip Balm", brand:"Nivea", price:149, rating:4.5, reviews:800 }
],

    dresses:[
        { img:"images/f1.jpg", name:"Kurti", brand:"Biba", price:999, rating:4.4, reviews:650 },
        { img:"images/f2.jpg", name:"T-Shirt", brand:"Zara", price:799, rating:4.0, reviews:200 },

    { img:"images/f1.jpg", name:"T-Shirt Zara", brand:"Zara", price:799, rating:4.0, reviews:200 },
    { img:"images/f2.jpg", name:"Jeans Levis", brand:"Levis", price:1999, rating:4.3, reviews:150 },
    { img:"images/f3.jpg", name:"Jacket Nike", brand:"Nike", price:3499, rating:4.2, reviews:300 },
    { img:"images/f4.jpg", name:"Shoes Adidas", brand:"Adidas", price:2499, rating:4.4, reviews:180 },
    { img:"images/f5.jpg", name:"Dress Forever21", brand:"Forever21", price:1299, rating:4.1, reviews:220 },
    { img:"images/f6.jpg", name:"Kurti Biba", brand:"Biba", price:999, rating:4.4, reviews:650 },
    { img:"images/f7.jpg", name:"Blazer H&M", brand:"H&M", price:3999, rating:4.2, reviews:120 },
    { img:"images/f8.jpg", name:"Skirt Forever21", brand:"Forever21", price:1099, rating:4.0, reviews:100 },
    { img:"images/f9.jpg", name:"Cap Puma", brand:"Puma", price:599, rating:4.1, reviews:80 },
    { img:"images/f10.jpg", name:"Sneakers Reebok", brand:"Reebok", price:2799, rating:4.3, reviews:140 },
    { img:"images/f11.jpg", name:"Formal Shoes Bata", brand:"Bata", price:1499, rating:4.2, reviews:90 },
    { img:"images/f12.jpg", name:"Sweater UCB", brand:"UCB", price:1599, rating:4.1, reviews:110 },
    { img:"images/f13.jpg", name:"Track Pants Nike", brand:"Nike", price:1299, rating:4.0, reviews:95 },
    { img:"images/f14.jpg", name:"Jumpsuit Forever21", brand:"Forever21", price:2199, rating:4.2, reviews:85 },
    { img:"images/f15.jpg", name:"Sports Bra Puma", brand:"Puma", price:999, rating:4.1, reviews:75 },
    { img:"images/f16.jpg", name:"Hoodie H&M", brand:"H&M", price:1899, rating:4.3, reviews:90 },
    { img:"images/f17.jpg", name:"Leggings Nike", brand:"Nike", price:1299, rating:4.2, reviews:60 },
    { img:"images/f18.jpg", name:"Socks Adidas", brand:"Adidas", price:299, rating:4.0, reviews:50 },
    { img:"images/f19.jpg", name:"Hat Zara", brand:"Zara", price:699, rating:4.1, reviews:70 },
    { img:"images/f20.jpg", name:"Belt Levis", brand:"Levis", price:499, rating:4.0, reviews:45 },
    { img:"images/f21.jpg", name:"Scarf H&M", brand:"H&M", price:399, rating:4.1, reviews:60 },
    { img:"images/f22.jpg", name:"Handbag Gucci", brand:"Gucci", price:59999, rating:4.6, reviews:50 },
    { img:"images/f23.jpg", name:"Wallet Fossil", brand:"Fossil", price:1999, rating:4.3, reviews:35 },
    { img:"images/f24.jpg", name:"Sunglasses RayBan", brand:"RayBan", price:3499, rating:4.4, reviews:65 },
    { img:"images/f25.jpg", name:"Watch Titan", brand:"Titan", price:4999, rating:4.2, reviews:40 },
    { img:"images/f26.jpg", name:"Necklace Swarovski", brand:"Swarovski", price:7999, rating:4.5, reviews:20 },
    { img:"images/f27.jpg", name:"Bracelet Pandora", brand:"Pandora", price:5999, rating:4.3, reviews:15 },
    { img:"images/f28.jpg", name:"Earrings CaratLane", brand:"CaratLane", price:2999, rating:4.2, reviews:25 },
    { img:"images/f29.jpg", name:"Anklet Voylla", brand:"Voylla", price:799, rating:4.1, reviews:10 },
    { img:"images/f30.jpg", name:"Shoes Puma", brand:"Puma", price:2599, rating:4.0, reviews:30 }
    ],

    home: [
    { img:"images/h1.jpg", name:"Wall Clock", brand:"Ajanta", price:499, rating:4.2, reviews:150 },
    { img:"images/h2.jpg", name:"Sofa Cover", brand:"HomeTown", price:999, rating:4.1, reviews:120 },
    { img:"images/h3.jpg", name:"Table Lamp", brand:"Philips", price:799, rating:4.3, reviews:90 },
    { img:"images/h4.jpg", name:"Curtains Set", brand:"Spaces", price:1299, rating:4.2, reviews:110 },
    { img:"images/h5.jpg", name:"Bedsheet", brand:"Bombay Dyeing", price:899, rating:4.3, reviews:300 },
    { img:"images/h6.jpg", name:"Cushion Covers", brand:"Home Centre", price:499, rating:4.1, reviews:180 },
    { img:"images/h7.jpg", name:"Carpet", brand:"D'Decor", price:1999, rating:4.4, reviews:70 },
    { img:"images/h8.jpg", name:"Photo Frame", brand:"Generic", price:299, rating:4.0, reviews:90 },
    { img:"images/h9.jpg", name:"Wall Stickers", brand:"Asian Paints", price:399, rating:4.2, reviews:140 },
    { img:"images/h10.jpg", name:"Storage Box", brand:"Milton", price:699, rating:4.1, reviews:100 },
    { img:"images/h11.jpg", name:"Laundry Basket", brand:"Cello", price:499, rating:4.0, reviews:80 },
    { img:"images/h12.jpg", name:"Shoe Rack", brand:"Nilkamal", price:1499, rating:4.3, reviews:60 },
    { img:"images/h13.jpg", name:"Wardrobe Organizer", brand:"AmazonBasics", price:999, rating:4.2, reviews:50 },
    { img:"images/h14.jpg", name:"Mirror", brand:"IKEA", price:1299, rating:4.4, reviews:30 },
    { img:"images/h15.jpg", name:"Study Table", brand:"Nilkamal", price:4999, rating:4.5, reviews:40 },
    { img:"images/h16.jpg", name:"Chair", brand:"Godrej", price:1999, rating:4.3, reviews:70 },
    { img:"images/h17.jpg", name:"Bookshelf", brand:"Urban Ladder", price:5999, rating:4.4, reviews:20 },
    { img:"images/h18.jpg", name:"TV Unit", brand:"Pepperfry", price:7999, rating:4.5, reviews:25 },
    { img:"images/h19.jpg", name:"Bean Bag", brand:"AmazonBasics", price:1499, rating:4.2, reviews:100 },
    { img:"images/h20.jpg", name:"Door Mat", brand:"Prestige", price:299, rating:4.1, reviews:120 },
    { img:"images/h21.jpg", name:"Wall Art", brand:"Chumbak", price:999, rating:4.3, reviews:50 },
    { img:"images/h22.jpg", name:"Desk Organizer", brand:"Cello", price:399, rating:4.0, reviews:80 },
    { img:"images/h23.jpg", name:"Plant Pot", brand:"Ugaoo", price:299, rating:4.2, reviews:90 },
    { img:"images/h24.jpg", name:"Artificial Plant", brand:"IKEA", price:499, rating:4.1, reviews:60 },
    { img:"images/h25.jpg", name:"Candle Set", brand:"Miniso", price:399, rating:4.2, reviews:70 },
    { img:"images/h26.jpg", name:"Diffuser", brand:"Philips", price:899, rating:4.3, reviews:40 },
    { img:"images/h27.jpg", name:"Clock Digital", brand:"Casio", price:699, rating:4.1, reviews:30 },
    { img:"images/h28.jpg", name:"Key Holder", brand:"Generic", price:199, rating:4.0, reviews:20 },
    { img:"images/h29.jpg", name:"Coasters", brand:"Home Centre", price:299, rating:4.2, reviews:15 },
    { img:"images/h30.jpg", name:"Tray Set", brand:"Milton", price:499, rating:4.3, reviews:25 }
],

grocery: [
    { img:"images/g1.jpg", name:"Rice 5kg", brand:"India Gate", price:399, rating:4.5, reviews:500 },
    { img:"images/g2.jpg", name:"Wheat Flour", brand:"Aashirvaad", price:299, rating:4.4, reviews:400 },
    { img:"images/g3.jpg", name:"Cooking Oil", brand:"Fortune", price:899, rating:4.3, reviews:350 },
    { img:"images/g4.jpg", name:"Sugar", brand:"Madhur", price:199, rating:4.2, reviews:200 },
    { img:"images/g5.jpg", name:"Salt", brand:"Tata", price:99, rating:4.5, reviews:600 },
    { img:"images/g6.jpg", name:"Tea", brand:"Tata Tea", price:499, rating:4.4, reviews:450 },
    { img:"images/g7.jpg", name:"Coffee", brand:"Nescafe", price:399, rating:4.3, reviews:300 },
    { img:"images/g8.jpg", name:"Biscuits", brand:"Parle", price:50, rating:4.2, reviews:700 },
    { img:"images/g9.jpg", name:"Maggi Noodles", brand:"Nestle", price:120, rating:4.6, reviews:900 },
    { img:"images/g10.jpg", name:"Ketchup", brand:"Kissan", price:150, rating:4.3, reviews:250 },
    { img:"images/g11.jpg", name:"Jam", brand:"Kissan", price:180, rating:4.2, reviews:200 },
    { img:"images/g12.jpg", name:"Honey", brand:"Dabur", price:299, rating:4.4, reviews:300 },
    { img:"images/g13.jpg", name:"Cornflakes", brand:"Kellogg's", price:399, rating:4.3, reviews:150 },
    { img:"images/g14.jpg", name:"Oats", brand:"Quaker", price:199, rating:4.2, reviews:180 },
    { img:"images/g15.jpg", name:"Butter", brand:"Amul", price:250, rating:4.5, reviews:500 },
    { img:"images/g16.jpg", name:"Cheese", brand:"Amul", price:300, rating:4.4, reviews:400 },
    { img:"images/g17.jpg", name:"Milk Powder", brand:"Nestle", price:450, rating:4.3, reviews:350 },
    { img:"images/g18.jpg", name:"Chocolates", brand:"Cadbury", price:200, rating:4.6, reviews:800 },
    { img:"images/g19.jpg", name:"Chips", brand:"Lays", price:50, rating:4.2, reviews:600 },
    { img:"images/g20.jpg", name:"Soft Drink", brand:"Coca Cola", price:90, rating:4.3, reviews:500 },
    { img:"images/g21.jpg", name:"Juice", brand:"Real", price:120, rating:4.2, reviews:300 },
    { img:"images/g22.jpg", name:"Pickle", brand:"Mother's Recipe", price:250, rating:4.4, reviews:200 },
    { img:"images/g23.jpg", name:"Papad", brand:"Lijjat", price:150, rating:4.3, reviews:180 },
    { img:"images/g24.jpg", name:"Spices", brand:"Everest", price:300, rating:4.5, reviews:250 },
    { img:"images/g25.jpg", name:"Masala", brand:"MDH", price:200, rating:4.4, reviews:220 },
    { img:"images/g26.jpg", name:"Dry Fruits Mix", brand:"Happilo", price:799, rating:4.6, reviews:150 },
    { img:"images/g27.jpg", name:"Almonds", brand:"Nutraj", price:699, rating:4.5, reviews:120 },
    { img:"images/g28.jpg", name:"Cashews", brand:"Nutraj", price:899, rating:4.5, reviews:110 },
    { img:"images/g29.jpg", name:"Raisins", brand:"Lion", price:299, rating:4.3, reviews:90 },
    { img:"images/g30.jpg", name:"Dates", brand:"Lion", price:399, rating:4.4, reviews:80 }
],
furniture: [
    { img:"images/fur1.jpg", name:"Wooden Sofa Set", brand:"Urban Ladder", price:25999, rating:4.5, reviews:120 },
    { img:"images/fur2.png", name:"Dining Table 6 Seater", brand:"Pepperfry", price:18999, rating:4.4, reviews:95 },
    { img:"images/fur4.jpg", name:"Office Chair", brand:"Green Soul", price:6999, rating:4.3, reviews:200 },
    { img:"images/fur5.png", name:"Queen Size Bed", brand:"Wakefit", price:15999, rating:4.5, reviews:180 },
    { img:"images/fur5.jpg", name:"Wardrobe 3 Door", brand:"Godrej", price:24999, rating:4.2, reviews:110 },
    { img:"images/fur6.jpg", name:"Study Table", brand:"Nilkamal", price:4999, rating:4.3, reviews:140 },
    { img:"images/fur7.jpg", name:"Bookshelf", brand:"IKEA", price:3999, rating:4.4, reviews:90 },
    { img:"images/fur8.jpg", name:"TV Unit", brand:"HomeTown", price:7999, rating:4.3, reviews:75 },
    { img:"images/fur9.jpg", name:"Coffee Table", brand:"Urban Ladder", price:2999, rating:4.2, reviews:60 },
    { img:"images/fur10.jpg", name:"Recliner Chair", brand:"Durian", price:18999, rating:4.5, reviews:55 },
    { img:"images/fur11.jpg", name:"Shoe Rack", brand:"Nilkamal", price:1999, rating:4.1, reviews:130 },
    { img:"images/fur12.jpg", name:"Dressing Table", brand:"Pepperfry", price:8999, rating:4.3, reviews:70 },
    { img:"images/fur13.jpg", name:"Side Table", brand:"IKEA", price:1499, rating:4.2, reviews:90 },
    { img:"images/fur14.jpg", name:"Bean Bag", brand:"AmazonBasics", price:1499, rating:4.3, reviews:200 },
    { img:"images/fur15.jpg", name:"Computer Desk", brand:"Green Soul", price:5999, rating:4.4, reviews:80 },
    { img:"images/fur16.jpg", name:"Kids Study Table", brand:"Nilkamal", price:3499, rating:4.2, reviews:65 },
    { img:"images/fur17.jpg", name:"Wardrobe Organizer", brand:"IKEA", price:1299, rating:4.1, reviews:50 },
    { img:"images/fur18.jpg", name:"Storage Cabinet", brand:"Godrej", price:6999, rating:4.3, reviews:45 },
    { img:"images/fur19.jpg", name:"Bar Stool", brand:"Urban Ladder", price:2499, rating:4.2, reviews:40 },
    { img:"images/fur20.jpg", name:"Folding Table", brand:"Cello", price:1999, rating:4.1, reviews:75 },
    { img:"images/fur21.jpg", name:"Wooden Bench", brand:"Pepperfry", price:3999, rating:4.3, reviews:60 },
    { img:"images/fur22.jpg", name:"Plastic Chair", brand:"Nilkamal", price:599, rating:4.0, reviews:300 },
    { img:"images/fur23.jpg", name:"Outdoor Table Set", brand:"HomeTown", price:7999, rating:4.4, reviews:35 },
    { img:"images/fur24.jpg", name:"Corner Sofa", brand:"Urban Ladder", price:45999, rating:4.6, reviews:50 },
    { img:"images/fur25.jpg", name:"Wall Shelf", brand:"IKEA", price:999, rating:4.2, reviews:120 },
    { img:"images/fur26.jpg", name:"Bedside Table", brand:"Wakefit", price:2499, rating:4.3, reviews:85 },
    { img:"images/fur27.jpg", name:"Office Desk", brand:"Godrej", price:8999, rating:4.4, reviews:55 },
    { img:"images/fur28.jpg", name:"Wooden Cabinet", brand:"Durian", price:12999, rating:4.5, reviews:40 },
    { img:"images/fur29.jpg", name:"Dining Chair Set", brand:"Pepperfry", price:5999, rating:4.3, reviews:70 },
    { img:"images/fur30.jpg", name:"Rocking Chair", brand:"Urban Ladder", price:7999, rating:4.4, reviews:30 }
],

books: [
    { img:"images/bk1.png", name:"Rich Dad Poor Dad", brand:"Robert Kiyosaki", price:399, rating:4.6, reviews:5000 },
    { img:"images/bk2.jpg", name:"Atomic Habits", brand:"James Clear", price:499, rating:4.8, reviews:8000 },
    { img:"images/bk3.jpg", name:"The Alchemist", brand:"Paulo Coelho", price:299, rating:4.5, reviews:6000 },
    { img:"images/bk4.png", name:"Think and Grow Rich", brand:"Napoleon Hill", price:350, rating:4.4, reviews:4000 },
    { img:"images/bk5.jpg", name:"Ikigai", brand:"Hector Garcia", price:399, rating:4.6, reviews:3000 },
    { img:"images/bk6.jpg", name:"Do Epic Shit", brand:"Ankur Warikoo", price:299, rating:4.3, reviews:2000 },
    { img:"images/bk7.jpg", name:"The Power of Now", brand:"Eckhart Tolle", price:450, rating:4.5, reviews:2500 },
    { img:"images/bk8.jpg", name:"You Can Win", brand:"Shiv Khera", price:399, rating:4.4, reviews:1800 },
    { img:"images/bk9.jpg", name:"Wings of Fire", brand:"A.P.J Abdul Kalam", price:350, rating:4.7, reviews:5000 },
    { img:"images/bk10.jpg", name:"Zero to One", brand:"Peter Thiel", price:499, rating:4.4, reviews:2200 },
    { img:"images/bk11.jpg", name:"The Monk Who Sold Ferrari", brand:"Robin Sharma", price:399, rating:4.5, reviews:2700 },
    { img:"images/bk12.jpg", name:"Start With Why", brand:"Simon Sinek", price:599, rating:4.6, reviews:1500 },
    { img:"images/bk13.jpg", name:"Deep Work", brand:"Cal Newport", price:550, rating:4.5, reviews:1300 },
    { img:"images/bk14.jpg", name:"Can't Hurt Me", brand:"David Goggins", price:699, rating:4.8, reviews:3000 },
    { img:"images/bk15.jpg", name:"The Psychology of Money", brand:"Morgan Housel", price:499, rating:4.7, reviews:4500 },
    { img:"images/bk16.jpg", name:"Sapiens", brand:"Yuval Noah Harari", price:799, rating:4.6, reviews:3200 },
    { img:"images/bk17.jpg", name:"Homo Deus", brand:"Yuval Noah Harari", price:799, rating:4.5, reviews:2100 },
    { img:"images/bk18.jpg", name:"Harry Potter 1", brand:"J.K. Rowling", price:399, rating:4.9, reviews:9000 },
    { img:"images/bk19.jpg", name:"Harry Potter 2", brand:"J.K. Rowling", price:399, rating:4.9, reviews:8500 },
    { img:"images/bk20.jpg", name:"The Hobbit", brand:"J.R.R. Tolkien", price:499, rating:4.7, reviews:2800 },
    { img:"images/bk21.jpg", name:"Game of Thrones", brand:"George R.R. Martin", price:799, rating:4.6, reviews:2600 },
    { img:"images/bk22.jpg", name:"The Fault in Our Stars", brand:"John Green", price:299, rating:4.5, reviews:3500 },
    { img:"images/bk23.jpg", name:"It Ends With Us", brand:"Colleen Hoover", price:399, rating:4.6, reviews:4000 },
    { img:"images/bk24.jpg", name:"Verity", brand:"Colleen Hoover", price:499, rating:4.7, reviews:2500 },
    { img:"images/bk25.jpg", name:"The Silent Patient", brand:"Alex Michaelides", price:499, rating:4.6, reviews:2700 },
    { img:"images/bk26.jpg", name:"1984", brand:"George Orwell", price:299, rating:4.5, reviews:3000 },
    { img:"images/bk27.jpg", name:"Animal Farm", brand:"George Orwell", price:199, rating:4.4, reviews:2800 },
    { img:"images/bk28.jpg", name:"Think Like a Monk", brand:"Jay Shetty", price:499, rating:4.5, reviews:3500 },
    { img:"images/bk29.jpg", name:"The Subtle Art of Not Giving a F", brand:"Mark Manson", price:499, rating:4.4, reviews:5000 },
    { img:"images/bk30.jpg", name:"Attitude is Everything", brand:"Jeff Keller", price:299, rating:4.3, reviews:2000 }
]
};

// ================= NAVBAR =================
function updateNavbarUser(){
    const nav = document.querySelector(".nav-signin span");
    nav.innerText = currentUser ? "Hello, " + currentUser.name : "Hello, sign in";
}

// ================= ON LOAD =================
window.onload = function(){

    updateNavbarUser();

    // HERO
    const slides = document.querySelectorAll(".hero-slide");
    const container = document.querySelector(".hero-container");

    setInterval(()=>{
        heroIndex = (heroIndex + 1) % slides.length;
        container.style.transform = `translateX(-${heroIndex * 100}%)`;
    },3000);

    // SEARCH
    document.getElementById("searchInput").addEventListener("keyup", function(){
        const value = this.value.toLowerCase().trim();

        if(window.productsData[value]){
            showCategory(value);
            return;
        }

        let results = [];
        for(let cat in window.productsData){
            results = results.concat(
                window.productsData[cat].filter(p =>
                    p.name.toLowerCase().includes(value)
                )
            );
        }

        if(results.length > 0){
            displayProducts(results, "SEARCH RESULTS");
        }
    });

    document.querySelector(".nav-signin").onclick = handleNavClick;
    document.getElementById("signInForm").onsubmit = handleSignIn;
    document.getElementById("payBtn").onclick = handlePayment;

    // PRICE RANGE
    const priceRange = document.getElementById("priceRange");
    const priceValue = document.getElementById("priceValue");

    if(priceRange){
        priceRange.oninput = function(){
            priceValue.innerText = "₹0 - ₹" + this.value;
            applyFilters();
        };
    }

    // ADDRESS
    document.getElementById("changeAddressBtn").onclick = ()=>{
        document.getElementById("addressForm").style.display = "block";
    };

    document.getElementById("addressForm").onsubmit = function(e){
        e.preventDefault();

        selectedAddress = {
            name: nameInput.value,
            street: streetInput.value,
            city: cityInput.value,
            pin: pincodeInput.value
        };

        localStorage.setItem("address", JSON.stringify(selectedAddress));
        renderAddress();
        this.style.display = "none";
    };

    // PAYMENT UI
    document.querySelectorAll('input[name="paymentMethod"]').forEach(input=>{
        input.addEventListener("change", function(){

            const box = document.getElementById("paymentFormDetails");

            if(this.value === "card"){
                box.innerHTML = `
                    <input id="cardNumber" placeholder="Card Number">
                    <input id="cardName" placeholder="Name on Card">
                    <input id="cvv" placeholder="CVV">
                `;
            }
            else if(this.value === "upi"){
                box.innerHTML = `
                    <input id="upiId" placeholder="Enter UPI ID">
                `;
            }
            else{
                box.innerHTML = "";
            }
        });
    });

    updateCartCount();
    updateWishlistCount();
    renderWishlist();
};

// ================= CATEGORY =================
function toggleCategory(){
    document.getElementById("categoryDropdown").classList.toggle("active");
}

function showCategory(cat){

    currentCategory = window.productsData[cat];

    displayProducts(currentCategory, cat.toUpperCase());

    const brands = [...new Set(currentCategory.map(p => p.brand))];

    const brandBox = document.getElementById("brandContainer");
    brandBox.innerHTML = "";

    brands.forEach(b=>{
        brandBox.innerHTML += `
            <label>
                <input type="checkbox" class="brandFilter" value="${b}"> ${b}
            </label>
        `;
    });

    document.querySelectorAll(".brandFilter").forEach(cb=>{
        cb.onchange = applyFilters;
    });
}

// ================= FILTER =================
function applyFilters(){

    let filtered = [...currentCategory];

    const price = document.getElementById("priceRange").value;
    filtered = filtered.filter(p => p.price <= price);

    const selectedBrands = [...document.querySelectorAll(".brandFilter:checked")]
        .map(cb => cb.value);

    if(selectedBrands.length > 0){
        filtered = filtered.filter(p => selectedBrands.includes(p.brand));
    }

    displayProducts(filtered, "FILTERED PRODUCTS");
}

// ================= PRODUCTS =================
function displayProducts(items, titleText){

    const container = document.getElementById("categoryProducts");
    const title = document.getElementById("categoryTitle");

    container.innerHTML = "";
    title.innerText = titleText;

    items.forEach(item=>{

        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <div class="wishlist">❤️</div>

            <img src="${item.img}" class="product-img">

            <p class="product-brand">${item.brand}</p>
            <p class="product-name">${item.name}</p>

            <p class="price">₹${item.price}</p>

            <div class="rating">
                ⭐ ${item.rating} (${item.reviews})
            </div>

            <button class="add-cart">Add to Cart</button>
        `;

        card.querySelector(".add-cart").onclick = ()=> addToCart(item);
        card.querySelector(".wishlist").onclick = ()=> addToWishlist(item);

        container.appendChild(card);
    });

    document.getElementById("categorySection").style.display = "block";
}

// ================= CART =================
function addToCart(product){

    let existing = cart.find(p => p.name === product.name);

    if(existing){
        existing.qty++;
    }else{
        product.qty = 1;
        cart.push(product);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    updateCartUI();
}

function updateCartCount(){
    document.getElementById("cartCount").innerText = cart.length;
}

function updateCartUI(){

    const container = document.getElementById("cartItems");
    const total = document.getElementById("totalPrice");

    container.innerHTML = "";
    let sum = 0;

    cart.forEach((item,i)=>{

        sum += item.price * item.qty;

        container.innerHTML += `
        <div>
            <img src="${item.img}" class="cart-product-img">
            <div class="cart-product-info">
                <p>${item.name}</p>
                <p>₹${item.price}</p>

                <div class="quantity-control">
                    <button onclick="changeQty(${i},-1)">-</button>
                    <span>${item.qty}</span>
                    <button onclick="changeQty(${i},1)">+</button>
                </div>
            </div>

            <button class="remove-item" onclick="removeCartItem(${i})">X</button>
        </div>`;
    });

    total.innerText = "Total: ₹" + sum;
}

function changeQty(i,val){
    cart[i].qty += val;
    if(cart[i].qty <= 0) cart.splice(i,1);

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartUI();
    updateCartCount();
}

function removeCartItem(i){
    cart.splice(i,1);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartUI();
    updateCartCount();
}

function openCart(){
    document.getElementById("cartPanel").style.right = "0";
    updateCartUI();
}

function closeCart(){
    document.getElementById("cartPanel").style.right = "-400px";
}

// ================= CHECKOUT =================
function goToCheckout(){

    if(!currentUser){
        alert("Please Sign In First!");
        openSignIn();
        return;
    }

    if(cart.length === 0){
        alert("Cart empty!");
        return;
    }

    document.getElementById("checkoutPage").style.display = "block";
    document.getElementById("checkoutPage").scrollIntoView({behavior:"smooth"});

    renderCheckout();
    renderAddress();
}

function renderCheckout(){
    const box = document.getElementById("checkoutItems");
    box.innerHTML = "";

    let total = 0;

    cart.forEach(item=>{
        total += item.price * item.qty;

        box.innerHTML += `
        <div class="checkoutItem">
            <img src="${item.img}" width="60">
            <p>${item.name} x ${item.qty}</p>
            <p>₹${item.price * item.qty}</p>
        </div>`;
    });

    document.getElementById("payAmount").innerText = total;
}

// ================= ADDRESS =================
function renderAddress(){
    const box = document.getElementById("addressDisplay");

    if(!selectedAddress){
        box.innerHTML = "No address added";
        return;
    }

    box.innerHTML = `
        <p>${selectedAddress.name}</p>
        <p>${selectedAddress.street}</p>
        <p>${selectedAddress.city} - ${selectedAddress.pin}</p>
    `;
}

// ================= PAYMENT =================
function handlePayment(){

    const method = document.querySelector('input[name="paymentMethod"]:checked');

    if(!method){
        alert("Select payment method");
        return;
    }

    if(method.value === "card"){
        if(!cardNumber.value || !cardName.value || !cvv.value){
            alert("Please fill card details");
            return;
        }
    }

    if(method.value === "upi"){
        if(!upiId.value){
            alert("Please enter UPI ID");
            return;
        }
    }

    document.getElementById("orderConfirmation").style.display = "block";
    document.getElementById("checkoutPage").style.display = "none";

    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

// ================= SIGN IN =================
function openSignIn(){
    document.getElementById("signInModal").style.display = "flex";
}

function closeSignIn(){
    document.getElementById("signInModal").style.display = "none";
}

function handleNavClick(){
    if(currentUser){
        if(confirm("Sign out?")){
            localStorage.removeItem("user");
            currentUser = null;
            updateNavbarUser();
        }
    } else {
        openSignIn();
    }
}

function handleSignIn(e){
    e.preventDefault();

    currentUser = {
        name: userName.value
    };

    localStorage.setItem("user", JSON.stringify(currentUser));
    updateNavbarUser();
    closeSignIn();
}

// ================= WISHLIST =================
function addToWishlist(product){

    if(!wishlist.some(p => p.name === product.name)){
        wishlist.push(product);
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
    }

    updateWishlistCount();
    renderWishlist();
}

function updateWishlistCount(){
    document.getElementById("wishlistCount").innerText = wishlist.length;
}

function renderWishlist(){

    const box = document.getElementById("wishlistItems");
    box.innerHTML = "";

    wishlist.forEach((item,i)=>{
        box.innerHTML += `
        <div class="wishlist-item">
            <img src="${item.img}" width="80">
            <p>${item.name} - ₹${item.price}</p>
            <button onclick='addToCart(${JSON.stringify(item)})'>Add to Cart</button>
            <button onclick="removeFromWishlist(${i})">Remove</button>
        </div>`;
    });
}

function removeFromWishlist(i){
    wishlist.splice(i,1);
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    updateWishlistCount();
    renderWishlist();
}

// ================= WISHLIST PANEL =================
function openWishlist(){
    document.getElementById("wishlistPanel").classList.add("active");
}

function closeWishlist(){
    document.getElementById("wishlistPanel").classList.remove("active");
}

// ================= ORDERS =================
let orders = JSON.parse(localStorage.getItem("orders")) || [];

function toggleOrdersDropdown() {
    const dropdown = document.getElementById("ordersDropdown");
    if(dropdown.style.display === "block") {
        dropdown.style.display = "none";
        return;
    }

    dropdown.innerHTML = ""; // clear old content

    if(orders.length === 0){
        dropdown.innerHTML = "<p>No orders yet</p>";
    } else {
        orders.forEach((item,i)=>{
            dropdown.innerHTML += `
            <div style="border-bottom:1px solid #ccc; padding:5px;">
                <img src="${item.img}" width="50">
                <p>${item.name}</p>
                <p>Status: Ordered</p>
                <button onclick="returnOrder(${i})">Return</button>
                <button onclick="exchangeOrder(${i})">Exchange</button>
                <button onclick="cancelOrder(${i})">Cancel</button>
            </div>`;
        });
    }

    dropdown.style.display = "block";
}

// ================= ORDER ACTIONS =================
function completeCheckout() {
    // Push cart items to orders
    cart.forEach(item=>{
        orders.push({...item, status:"Ordered"});
    });
    localStorage.setItem("orders", JSON.stringify(orders));

    // Clear cart
    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function returnOrder(i){
    alert("Return request for " + orders[i].name + " submitted!");
    orders[i].status = "Return Requested";
    localStorage.setItem("orders", JSON.stringify(orders));
    toggleOrdersDropdown();
}

function exchangeOrder(i){
    alert("Exchange request for " + orders[i].name + " submitted!");
    orders[i].status = "Exchange Requested";
    localStorage.setItem("orders", JSON.stringify(orders));
    toggleOrdersDropdown();
}

function cancelOrder(i){
    alert("Order for " + orders[i].name + " canceled!");
    orders[i].status = "Canceled";
    localStorage.setItem("orders", JSON.stringify(orders));
    toggleOrdersDropdown();
}

// ================= MODIFY handlePayment =================
function handlePayment(){

    const method = document.querySelector('input[name="paymentMethod"]:checked');

    if(!method){
        alert("Select payment method");
        return;
    }

    if(method.value === "card"){
        if(!cardNumber.value || !cardName.value || !cvv.value){
            alert("Please fill card details");
            return;
        }
    }

    if(method.value === "upi"){
        if(!upiId.value){
            alert("Please enter UPI ID");
            return;
        }
    }

    document.getElementById("orderConfirmation").style.display = "block";
    document.getElementById("checkoutPage").style.display = "none";

    // Save cart items as orders
    completeCheckout();
}

