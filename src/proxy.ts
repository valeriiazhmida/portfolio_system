import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Storybook використовує відносні шляхи, тому /storybook має вести на /storybook/.
export default function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/storybook") {
    return NextResponse.redirect(new URL("/storybook/", request.nextUrl));
  }
}

export const config = {
  matcher: ["/storybook", "/storybook/"],
};
