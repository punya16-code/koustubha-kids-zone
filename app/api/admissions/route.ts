
import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      parentName,
      phone,
      email,
      childName,
      childDob,
      childAge,
      programme,
    } = body;

    if (
      !parentName ||
      !phone ||
      !childName ||
      !childDob ||
      !childAge ||
      !programme
    ) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    const { data, error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL!,
      to: ["koustubhakidszone@gmail.com"],
      subject: `New Admissions Enquiry - ${childName}`,
      html: `
        <div style="font-family: Arial, sans-serif; color: #172443; line-height: 1.7;">
          <h2 style="color: #142D79;">New Admissions Enquiry</h2>
          <p>A parent has submitted an enquiry through the Koustubha Kids Zone website.</p>

          <h3>Parent Details</h3>
          <p><strong>Name:</strong> ${escapeHtml(parentName)}</p>
          <p><strong>Mobile:</strong> ${escapeHtml(phone)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email || "Not provided")}</p>

          <hr />

          <h3>Child's Details</h3>
          <p><strong>Name:</strong> ${escapeHtml(childName)}</p>
          <p><strong>Date of Birth:</strong> ${escapeHtml(childDob)}</p>
          <p><strong>Age:</strong> ${escapeHtml(childAge)}</p>
          <p><strong>Programme:</strong> ${escapeHtml(programme)}</p>

          <hr />
          <p style="color: #65718A;">Sent from the Koustubha Kids Zone website.</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Unable to send your enquiry. Please try again." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (error) {
    console.error("Admissions API error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

function escapeHtml(value: unknown) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[character];
  });
}
