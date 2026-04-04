import { db } from "../../../lib/db";
import { products } from "../../../models/schema";

export async function GET() {
  try {
    await db.insert(products).values([
      {
        name: "Cap",
        price: 29,
        image: "https://images.unsplash.com/photo-1576871330029-023a13149512",
      },
      {
        name: "Watch",
        price: 199,
        image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d",
      },
      {
        name: "Bag",
        price: 99,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
      },
    ]);

    return Response.json({ message: "Data inserted ✅" });
  } catch (error) {
    return Response.json({ error: error.message });
  }
}