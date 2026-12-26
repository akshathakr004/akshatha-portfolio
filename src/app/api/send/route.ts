export async function POST() {
  return new Response(
    JSON.stringify({
      error: "Email form API is disabled. Please email akshathak04@outlook.com directly.",
    }),
    { status: 501, headers: { "Content-Type": "application/json" } }
  );
}
