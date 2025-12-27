// import { get } from "@vercel/edge-config";
// import { NextResponse } from "next/server";

// export async function middleware(request) {
//   const maintenanceMode = await get("maintenanceMode");

//   if (
//     maintenanceMode &&
//     request.nextUrl.pathname !== "/maintenance"
//   ) {
//     return NextResponse.redirect(
//       new URL("/maintenance", request.url)
//     );
//   }

//   return NextResponse.next();
// }

import { get } from "@vercel/edge-config";
import { NextResponse } from "next/server";

export async function middleware(request) {
  let maintenanceMode = false;

  try {
    maintenanceMode = await get("maintenanceMode");
  } catch (error) {
    // Local dev fallback (Edge Config not available)
    maintenanceMode = false;
  }

  if (
    maintenanceMode &&
    request.nextUrl.pathname !== "/maintenance"
  ) {
    return NextResponse.redirect(
      new URL("/maintenance", request.url)
    );
  }

  return NextResponse.next();
}


