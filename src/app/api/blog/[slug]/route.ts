
import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.API_URL;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> },
) {
  try {
    const { slug } = await params;

    if (!API_URL) {
      throw new Error("API_URL is not defined");
    }

    const response = await fetch(
      `${API_URL}/blog/posts/${encodeURIComponent(slug)}/`,
      {
        cache: "no-store",
      },
    );

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Error fetching blog post:", error);

    return NextResponse.json(
      { message: "Failed to fetch blog post" },
      { status: 500 },
    );
  }
}
