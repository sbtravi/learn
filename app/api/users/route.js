// import createUser from "@/server/controller/controller";

// export async function POST(request) {
//   return createUser(request);
// }

//  let users = [ 
//     {
//       "firstName": "John",
//       "lastName": "Doe"
//     }
//   ]

import userModel from "@/server/config/schema.js";
import connectDB from "@/server/config/db.js";
import { NextResponse } from "next/server";

// GET API
export async function GET() {
  try {
    await connectDB();
    const users = await userModel.find();
    return NextResponse.json({
      success: true,
      users
    });
  } catch (error) {
    console.error("GET ERROR:", error);
    return NextResponse.json({
      message: "Failed to fetch users",
      success: false,
      error: error.message
    }, {
      status: 500
    });
  }
}

// POST API
export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    if (!body.firstName || !body.lastName) {
      return NextResponse.json({
        message: "First name and last name are required"
      }, {
        status: 400
      });
    }
    const createdUser = await userModel.create({
      firstName: body.firstName,
      lastName: body.lastName
    });
    return NextResponse.json({
      success: true,
      message: "User created successfully",
      user: createdUser
    }, {
      status: 201
    });
  } catch (error) {
    console.error("POST ERROR:", error);
    return NextResponse.json({
      success: false,
      error: error.message
    }, {
      status: 500
    });
  }
}