import { notFound } from "next/navigation";

export const metadata = { title: "Not found" };

/** Hidden in the public try-it preview until real signed-in admins exist. */
export default function AdminMetricsPage() {
  notFound();
}
