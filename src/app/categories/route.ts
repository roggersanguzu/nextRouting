export const dynamic = "force-dynamic";
export const revalidate = 10;
export async function GET() {
  const categories = [
    { id: 1, name: "Electronics" },
    { id: 2, name: "Clothing" },
    { id: 3, name: "Books" },
  ];
  return Response.json(categories);
}
