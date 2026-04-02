import { connectDB } from "../../../../lib/db";
import Product from "../../../../models/Product";

export async function PUT(req, { params }) {
  try {
    await connectDB();

    const body = await req.json();

    const updatedProduct = await Product.findByIdAndUpdate(
      params.id,
      body,
      { new: true }
    );

    return Response.json(updatedProduct);

  } catch (error) {
    return Response.json({ error: error.message });
  }
}

export async function DELETE(req, { params }) {
  try {
    await connectDB();

    await Product.findByIdAndDelete(params.id);

    return Response.json({ message: "Product deleted successfully" });

  } catch (error) {
    return Response.json({ error: error.message });
  }
}