import type { Metadata } from "next";
import { Desk } from "@/components/Desk";

export const metadata: Metadata = { title: "Make a trail · Docent" };

export default function TrailPage() {
  return <Desk />;
}
