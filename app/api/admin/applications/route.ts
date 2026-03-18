import { createClient } from "next-sanity";
import { NextRequest, NextResponse } from "next/server";

const ADMIN_SECRET = process.env.ADMIN_SECRET ?? "supersecret_change_this";

const readClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: "2024-01-01",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

export async function GET(req: NextRequest) {
  const token = req.cookies.get("admin_token")?.value;
  if (token !== ADMIN_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const applications = await readClient.fetch(
    `*[_type == "jobApplication"] | order(submittedAt desc) {
      _id, fullName, email, phone, pinCode,
      higherQualification, address, city, state, declaration, submittedAt, paymentStatus, paymentScreenshot { asset-> { url } },
      resume { asset-> { url } }
    }`,
  );

  return NextResponse.json({ applications });
}
