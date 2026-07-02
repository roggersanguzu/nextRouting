export const dynamic = "force-dynamic";
export const revalidate = 10;
export async function GET() {
  return Response.json({ Time: new Date().toLocaleDateString() });
}
