export async function GET() {
  return Response.json({
    message: "Hello from Adagio Blog API",
    success: true,
    data: [
      {
        id: 1,
        title: "First Blog Post",
      },
      {
        id: 2,
        title: "Second Blog Post",
      },
    ],
  });
}