import { NextResponse } from "next/server";
import userModel from "../config/schema.js";
import connectDB from "../config/db.js";

const createUser = async (request) => {
  try {
    await connectDB();

    const body = await request.json();
    const firstName = body.firstName ?? body.firstname;
    const lastName = body.lastName ?? body.lastname;

    if (!firstName?.trim() || !lastName?.trim()) {
      return NextResponse.json(
        { message: "firstName and lastName are required" },
        { status: 400 }
      );
    }

    const user = await userModel.create({
      firstName: firstName.trim(),
      lastName: lastName.trim()
    });

    return NextResponse.json(user, { status: 201 });
  } catch (err) {
    console.error("Create user failed:", err);

    return NextResponse.json(
      { message: err.message || "Unable to create user" },
      { status: err.name === "ValidationError" ? 400 : 500 }
    );
  }
};

export default createUser;