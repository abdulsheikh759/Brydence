import app from "./app.js";
import "dotenv/config"
import { prisma } from "./src/config/prisma.js";



const PORT = process.env.PORT || 4000;
app.listen(PORT, async () => {
      prisma.$connect().then(() => {
		console.log("🟢Database connected Successfully!...");
	}).catch((err) => {
		console.log("🔴Database connection failed!...");
	})
	  console.log(`🟢Server running on port ${PORT}`);
});
