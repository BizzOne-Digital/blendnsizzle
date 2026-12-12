import type { Metadata } from "next";
import HomeContentForm from "@/components/admin/HomeContentForm";
import ServicesContentForm from "@/components/admin/ServicesContentForm";

export const metadata: Metadata = { title: "Page Content", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function AdminPagesPage() {
  return (
    <div>
      <h1 className="font-heading text-2xl font-bold text-charcoal">Page Content</h1>
      <p className="mt-1 text-sm text-charcoal/60">Edit homepage text and the Services page cards and images.</p>
      <h2 className="mt-6 font-heading text-lg font-bold text-charcoal">Homepage</h2>
      <div className="mt-3 max-w-2xl">
        <HomeContentForm />
      </div>
      <h2 className="mt-10 font-heading text-lg font-bold text-charcoal">Services Page</h2>
      <div className="mt-3 max-w-2xl">
        <ServicesContentForm />
      </div>
    </div>
  );
}
