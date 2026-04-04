import { db } from "../../../../lib/db";
import { products } from "../../../../models/schema";
import { eq } from "drizzle-orm";

// UPDATE PRODUCT
export async function PUT(req, { params }) {
  try {
    const body = await req.json();

    const updatedProduct = await db
      .update(products)
      .set(body)
      .where(eq(products.id, Number(params.id)))
      .returning();

    return Response.json(updatedProduct[0]);

  } catch (error) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

// DELETE PRODUCT
export async function DELETE(req, { params }) {
  try {
    await db
      .delete(products)
      .where(eq(products.id, Number(params.id)));

    return Response.json({
      message: "Product deleted successfully",
    });

  } catch (error) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}