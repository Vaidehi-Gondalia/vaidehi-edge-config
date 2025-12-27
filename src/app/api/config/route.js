import { get } from "@vercel/edge-config";

export async function GET() {
  const enableNewFeature = await get("enableNewFeature");
  const enableChat = await get("enableChat");

  return Response.json({
    enableNewFeature,
    enableChat
  });
}
