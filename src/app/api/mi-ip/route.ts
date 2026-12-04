import { clientIp } from "@/features/tools/red/clientIp";

/**
 * GET: the visitor's public IP, for /tools/mi-ip. It is only echoed back:
 * nothing is logged or stored by this code, and the answer is never cached.
 */

export const dynamic = "force-dynamic";

export function GET(request: Request) {
  const found = clientIp((name) => request.headers.get(name));
  return Response.json(found ?? { ip: null }, {
    headers: { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" },
  });
}
