import { db } from "../../../../lib/db";
import { users } from "../../../../models/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcrypt";

export async function POST(req) {
  try {
    const { name, email, phone, password } = await req.json();

    // Validation
    if (!name || !email || !phone || !password) {
      return new Response(
        JSON.stringify({ message: "All fields are required" }),
        { status: 400 }
      );
    }

    // Check existing user
    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, email));

    if (existingUser.length > 0) {
      return new Response(
        JSON.stringify({ message: "User already exists" }),
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    await db.insert(users).values({
      name,
      email,
      phone,
      password: hashedPassword,
    });

    return new Response(
      JSON.stringify({ message: "Signup successful ✅" }),
      { status: 201 }
    );

  } catch (error) {
    console.error(error); // IMPORTANT for Vercel logs

    return new Response(
      JSON.stringify({
        message: "Signup failed",
        error: error.message,
      }),
      { status: 500 }
    );
  }
}