import { createClient } from "next-sanity";
import { NextRequest, NextResponse } from "next/server";

const writeClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: "2024-01-01",
  token: process.env.SANITY_API_WRITE_TOKEN,
  useCdn: false,
});

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const applicationId = formData.get("applicationId") as string;
    const screenshotFile = formData.get("screenshot") as File | null;

    if (!applicationId) {
      return NextResponse.json(
        { success: false, message: "Application ID missing." },
        { status: 400 },
      );
    }

    if (!screenshotFile || screenshotFile.size === 0) {
      return NextResponse.json(
        { success: false, message: "Screenshot missing." },
        { status: 400 },
      );
    }

    // Screenshot Sanity mein upload karo
    const arrayBuffer = await screenshotFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const uploadedAsset = await writeClient.assets.upload("image", buffer, {
      filename: screenshotFile.name,
      contentType: screenshotFile.type,
    });

    // Existing document patch karo
    await writeClient
      .patch(applicationId)
      .set({
        paymentStatus: "payment_submitted",
        paymentScreenshot: {
          _type: "image",
          asset: {
            _type: "reference",
            _ref: uploadedAsset._id,
          },
        },
        paymentSubmittedAt: new Date().toISOString(),
      })
      .commit();

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Payment submission error:", error);
    return NextResponse.json(
      { success: false, message: "Payment submission failed." },
      { status: 500 },
    );
  }
}
