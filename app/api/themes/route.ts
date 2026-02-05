// app/api/themes/route.ts
import { connectToDatabase } from "@/lib/mongodb";
import { Theme } from "@/models/Theme";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  try {
    await connectToDatabase();

    const themes = await Theme.find({}).sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      count: themes.length,
      data: themes,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to fetch themes",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();

    const body = await request.json();

    // Validation
    if (!body.name || !body.description || !body.stylesheet || !body.industry) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const theme = await Theme.create(body);

    return NextResponse.json(
      {
        success: true,
        data: theme,
        message: "Theme created successfully",
      },
      { status: 201 }
    );
  } catch (error: any) {
    // Handle duplicate key error
    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, error: "Theme name already exists" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: error.message || "Failed to create theme" },
      { status: 500 }
    );
  }
}
