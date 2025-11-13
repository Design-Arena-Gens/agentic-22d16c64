import { NextResponse } from "next/server";
import { contentPackage } from "../../../data/contentPackage";

export function GET() {
  return NextResponse.json(contentPackage);
}
