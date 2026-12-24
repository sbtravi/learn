import { NextResponse } from "next/server";
import userModel from "@/server/config/schema.js";
import connectDB from "@/server/config/db.js";
export async function DELETE(request, {
  params
}) {
  try {
    const {
      name
    } = await params;
    await connectDB();
    await userModel.deleteOne({
      firstName: name
    });
    return NextResponse.json({
      message: `User with name ${name} deleted successfully`,
      userName: name
    });
  } catch (error) {
    console.error("DELETE ERROR:", error);
    return NextResponse.json({
      message: "Failed to delete user",
      success: false,
      error: error.message
    }, {
      status: 500
    });
  }
}
export async function PUT(request, {
  params
}) {
  try {
    await connectDB();
    const {
      name
    } = await params;
    const body = await request.json();
    await userModel.updateOne({
      firstName: name
    }, body);
    return NextResponse.json({
      message: `User with name ${name} updated successfully`,
      userName: name,
      updatedData: body
    });
  } catch (error) {
    console.error("PUT ERROR:", error);
    return NextResponse.json({
      message: "Failed to update user",
      success: false,
      error: error.message
    }, {
      status: 500
    });
  }
}