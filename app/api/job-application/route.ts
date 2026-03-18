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
    const fullName = formData.get("fullName");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const pinCode = formData.get("pinCode");
    const higherQualification = formData.get("higherQualification");
    const address = formData.get("address");
    const city = formData.get("city");
    const state = formData.get("state");
    const declaration = formData.get("declaration") === "true";
    const resumeFile = formData.get("resume") as File | null;

    let resumeAsset:
      | { _type: "file"; asset: { _type: "reference"; _ref: string } }
      | undefined;

    if (resumeFile && resumeFile.size > 0) {
      const arrayBuffer = await resumeFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      const uploadedAsset = await writeClient.assets.upload("file", buffer, {
        filename: resumeFile.name,
        contentType: resumeFile.type,
      });

      resumeAsset = {
        _type: "file",
        asset: {
          _type: "reference",
          _ref: uploadedAsset._id,
        },
      };
    }

    const doc = await writeClient.create({
      _type: "jobApplication",
      fullName,
      email,
      phone,
      pinCode,
      higherQualification,
      address,
      city,
      state,
      declaration,
      paymentStatus: "pending",
      submittedAt: new Date().toISOString(),
      ...(resumeAsset && { resume: resumeAsset }),
    });

    return NextResponse.json({ success: true, id: doc._id }, { status: 201 });
  } catch (error) {
    console.error("Sanity submission error:", error);
    return NextResponse.json(
      { success: false, message: "Submission failed. Please try again." },
      { status: 500 },
    );
  }
}
