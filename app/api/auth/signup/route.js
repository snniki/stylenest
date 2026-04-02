import { connectDB } from "../../../../lib/db";
import User from "../../../../models/User";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    // 1. Read body
    const { name, email, phone, password } = await req.json();

    // 2. Basic validation
    if (!name || !email || !phone || !password) {
      return new Response(
        JSON.stringify({ message: "All fields are required" }),
        { status: 400 }
      );
    }

    // 3. Connect DB
    await connectDB();

    // 4. Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return new Response(
        JSON.stringify({ message: "User already exists. Please login." }),
        { status: 409 }
      );
    }

    // 5. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 6. Create user
    await User.create({
      name,
      email,
      phone,
      password: hashedPassword,
    });

    // 7. Success
    return new Response(
      JSON.stringify({ message: "Account created successfully" }),
      { status: 201 }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ message: "Signup failed", error: error.message }),
      { status: 500 }
    );
  }
}
