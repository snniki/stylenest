import { db } from "../../../lib/db";
import { products } from "../../../models/schema";

export async function GET() {
  try {
    const allProducts = await db.select().from(products);
    return Response.json(allProducts);
  } catch (error) {
    return Response.json({ error: error.message });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();

    const newProduct = await db.insert(products).values(body).returning();

    return Response.json(newProduct[0]);
  } catch (error) {
    return Response.json({ error: error.message });
  }
}