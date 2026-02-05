// Create a file: check-ip.js
const https = require("https");

https
  .get("https://api.ipify.org?format=json", (res) => {
    let data = "";
    res.on("data", (chunk) => (data += chunk));
    res.on("end", () => {
      const ip = JSON.parse(data).ip;
      console.log("✅ Your current public IP address is:", ip);
      console.log("\n📋 Copy this IP and add it to MongoDB Atlas:");
      console.log(`${ip}/32`);
    });
  })
  .on("error", (err) => {
    console.error("Error getting IP:", err.message);
    console.log(
      "\n🔍 You can also find your IP at: https://whatismyipaddress.com/"
    );
  });
