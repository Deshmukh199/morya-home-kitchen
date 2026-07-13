const fs = require('fs');

let data = fs.readFileSync('src/data/menuData.js', 'utf-8');

// Thali / Meals
data = data.replace(/'https:\/\/images.unsplash.com\/photo-1546833999-b9f581a1996d\?.*?'/g, "'/images/thali.png'");
data = data.replace(/'https:\/\/images.unsplash.com\/photo-1606491956689-2ea866880c84\?.*?'/g, "'/images/thali.png'");
data = data.replace(/'https:\/\/images.unsplash.com\/photo-1585937421612-70a008356fbe\?.*?'/g, "'/images/thali.png'");

// Poha / Upma / Shira / Poli baji / Extra
data = data.replace(/'https:\/\/images.pexels.com\/photos\/36715858\/.*?\.jpeg\?.*?'/g, "'/images/poha.png'");
data = data.replace(/'https:\/\/images.pexels.com\/photos\/20408458\/.*?\.jpeg\?.*?'/g, "'/images/dal_khichadi.png'"); // Upma
data = data.replace(/'https:\/\/images.pexels.com\/photos\/37455319\/.*?\.jpeg\?.*?'/g, "'/images/poha.png'"); // Shira
data = data.replace(/'https:\/\/images.unsplash.com\/photo-1589302168068-964664d93dc0\?.*?'/g, "'/images/paratha.png'"); // Poli Baji & Puran Poli
data = data.replace(/'https:\/\/images.unsplash.com\/photo-1565557623262-b51c2513a641\?.*?'/g, "'/images/thalipith.png'"); // Extra Sides & Butter Thalipith

// Thalipith
data = data.replace(/'https:\/\/images.unsplash.com\/photo-1626082927389-6cd097cdc6ec\?.*?'/g, "'/images/thalipith.png'");
data = data.replace(/'https:\/\/images.unsplash.com\/photo-1604908176997-125f25cc6f3d\?.*?'/g, "'/images/thalipith.png'");

// Paratha
data = data.replace(/'https:\/\/images.pexels.com\/photos\/35079296\/.*?\.jpeg\?.*?'/g, "'/images/paratha.png'");
data = data.replace(/'https:\/\/images.pexels.com\/photos\/28885201\/.*?\.jpeg\?.*?'/g, "'/images/paratha.png'");
data = data.replace(/'https:\/\/images.pexels.com\/photos\/36681872\/.*?\.jpeg\?.*?'/g, "'/images/paratha.png'");
data = data.replace(/'https:\/\/images.pexels.com\/photos\/36539862\/.*?\.jpeg\?.*?'/g, "'/images/paratha.png'");

// Night dishes
data = data.replace(/'https:\/\/images.unsplash.com\/photo-1596797038530-2c107229654b\?.*?'/g, "'/images/dal_khichadi.png'");
data = data.replace(/'https:\/\/images.unsplash.com\/photo-1544025162-811c52b8b939\?.*?'/g, "'/images/thalipith.png'"); // Shangule

// Specialty Images
data = data.replace(/'https:\/\/images.pexels.com\/photos\/6378654\/.*?\.jpeg\?.*?'/g, "'/images/poha.png'"); // Modak
data = data.replace(/'https:\/\/images.unsplash.com\/photo-1601050690597-df056fb4ce78\?.*?'/g, "'/images/thalipith.png'"); // Samosa / Snacks

fs.writeFileSync('src/data/menuData.js', data);
console.log('Images replaced!');
