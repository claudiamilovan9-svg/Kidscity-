import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

// Session refresh and route access checks run on the server.
export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isAccountRoute = pathname === "/cont" || pathname.startsWith("/cont/");
  const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");

  let response = NextResponse.next({ request });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    if (isAccountRoute || isAdminRoute) {
      return NextResponse.redirect(new URL("/autentificare?error=auth_unavailable", request.url));
    }
    return response;
  }

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  // Never authorize using getSession(): cookie contents alone are not verified.
  const { data, error } = await supabase.auth.getClaims();
  const userId = !error && typeof data?.claims?.sub === "string" ? data.claims.sub : null;

  function redirectWithCookies(destination: URL) {
    const redirectResponse = NextResponse.redirect(destination);
    response.cookies.getAll().forEach(cookie => redirectResponse.cookies.set(cookie));
    return redirectResponse;
  }

  if ((isAccountRoute || isAdminRoute) && !userId) {
    const loginUrl = new URL("/autentificare", request.url);
    loginUrl.searchParams.set("next", pathname + request.nextUrl.search);
    return redirectWithCookies(loginUrl);
  }

  if (isAdminRoute) {
    // Roles come from the RLS-protected profiles table, never user_metadata.
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userId!)
      .maybeSingle();

    if (profileError || profile?.role !== "admin") {
      return redirectWithCookies(new URL("/cont?error=access_denied", request.url));
    }
  }

  return response;
}

export const config = {
  matcher: ["/cont/:path*", "/admin/:path*"],
};
