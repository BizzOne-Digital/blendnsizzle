"use client";

import { useEffect, useState } from "react";
import { Loader2, RotateCcw, Save } from "lucide-react";
import Toast from "@/components/admin/Toast";
import { useToast } from "@/components/admin/useToast";
import ImageUploadField from "@/components/admin/ImageUploadField";
import {
  SERVICES_CONTENT_DEFAULTS,
  mergeServicesContent,
  type ServicesContent,
  type ServiceCard,
} from "@/lib/services-content-defaults";

export default function ServicesContentForm() {
  const [form, setForm] = useState<ServicesContent>(SERVICES_CONTENT_DEFAULTS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { toast, showToast } = useToast();

  useEffect(() => {
    fetch("/api/admin/pages?key=services")
      .then((res) => res.json())
      .then((data) => setForm(mergeServicesContent(data.content)))
      .catch(() => showToast("error", "Failed to load services content"))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function updateCard(index: number, patch: Partial<ServiceCard>) {
    setForm({
      ...form,
      services: form.services.map((card, i) => (i === index ? { ...card, ...patch } : card)),
    });
  }

  async function handleSave() {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/pages", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: "services", data: form }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast("error", data.error || "Failed to save services content");
        return;
      }
      showToast("success", "Services page saved");
    } catch {
      showToast("error", "Failed to save services content");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center rounded-2xl border border-beige bg-white p-16">
        <Loader2 className="animate-spin text-charcoal/40" size={24} />
      </div>
    );
  }

  return (
    <div className="space-y-6 rounded-2xl border border-beige bg-white p-6 shadow-sm">
      {form.services.map((card, i) => (
        <div key={i} className="space-y-3 border-b border-beige pb-6 last:border-0">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-charcoal">Service {i + 1}</h3>
            <button
              type="button"
              onClick={() => updateCard(i, SERVICES_CONTENT_DEFAULTS.services[i])}
              className="focus-ring inline-flex items-center gap-1 text-xs font-semibold text-charcoal/60 hover:text-orange-deep"
            >
              <RotateCcw size={12} /> Reset to default
            </button>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-charcoal">Title</label>
            <input
              value={card.title}
              onChange={(e) => updateCard(i, { title: e.target.value })}
              className="focus-ring w-full rounded-xl border border-beige px-4 py-2.5"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-charcoal">Description</label>
            <textarea
              value={card.description}
              onChange={(e) => updateCard(i, { description: e.target.value })}
              rows={2}
              className="focus-ring w-full resize-none rounded-xl border border-beige px-4 py-2.5"
            />
          </div>
          <ImageUploadField
            label="Image"
            folder="pages"
            value={card.image}
            onChange={(url) => updateCard(i, { image: url })}
          />
        </div>
      ))}

      <div className="space-y-3">
        <h3 className="font-heading font-bold text-charcoal">Catering Section Image</h3>
        <ImageUploadField
          label="Image"
          folder="pages"
          value={form.cateringImage}
          onChange={(url) => setForm({ ...form, cateringImage: url })}
        />
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="focus-ring inline-flex items-center gap-2 rounded-full bg-orange px-7 py-3 text-sm font-semibold text-white hover:bg-orange-deep disabled:opacity-70"
        >
          {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          Save Services
        </button>
      </div>

      <Toast toast={toast} />
    </div>
  );
}
