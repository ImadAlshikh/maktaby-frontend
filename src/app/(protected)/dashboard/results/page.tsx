"use client";
import { useSearchParams } from "next/navigation";
export default function page() {
  const query = useSearchParams().get("query");

  return <div>{query}afdaf</div>;
}
