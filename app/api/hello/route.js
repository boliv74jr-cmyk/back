export async function GET() {
  return new Response(JSON.stringify({ message: "Hello from backend!" }), {
    headers: { "Content-Type": "application/json" },
  });
}
