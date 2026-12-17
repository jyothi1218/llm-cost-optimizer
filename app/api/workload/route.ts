import { NextResponse } from "next/server";
import { isValidWorkloadIntake } from "@/lib/workload-validation";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      !("workload" in body)
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Please provide workload details.",
        },
        { status: 400 }
      );
    }

    const workload = body.workload;

    if (!isValidWorkloadIntake(workload)) {
      return NextResponse.json(
        {
          success: false,
          error: "The workload details are invalid. Please check your inputs.",
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Workload details validated successfully.",
      workload,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid request. Please send valid JSON.",
      },
      { status: 400 }
    );
  }
}