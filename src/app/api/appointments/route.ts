
import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      phone,
      vehicle,
      service,
      date,
      message,
    } = body;

    if (!name || !phone || !vehicle || !service || !date) {
      return NextResponse.json(
        { success: false, message: "Please fill all required fields." },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("zuhaib_efi");

    const result = await db.collection("appointments").insertOne({
      name: String(name).trim(),
      phone: String(phone).trim(),
      vehicle: String(vehicle).trim(),
      service: String(service).trim(),
      date: String(date),
      message: String(message || "").trim(),
      status: "pending",
      createdAt: new Date(),
    });

    return NextResponse.json({
      success: true,
      message: "Your appointment request has been submitted!",
      appointmentId: result.insertedId.toString(),
    });
  } catch (error) {
    console.error("Appointment API error:", error);

    return NextResponse.json(
      { success: false, message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
