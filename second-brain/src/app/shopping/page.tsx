"use client";

import { useCallback, useEffect, useState } from "react";
import SFIcon from "@/components/SFIcon";

// ── Types ──────────────────────────────────────────────────────────────────

interface ShoppingItem {
  id: string;
  name: string;
  normalizedName: string;
  quantity: number | null;
  unit: string | null;
  category: string;
  checkedOff: boolean;
  checkedOffDate: string | null;
  addedBy: string;
  addedDate: string;
  notes: string | null;
}

interface ShoppingData {
  items: ShoppingItem[];
  categories: string[];
  lastModified: string;
}

// ── Constants ──────────────────────────────────────────────────────────────

const PRESET_CATEGORIES = [
  "Produce",
  "Dairy",
  "Meat",
  "Pantry",
  "Frozen",
  "Beverages",
  "Household",
  "Personal",
];

const EMPTY_FORM = {
  name: "",
  quantity: "",
  unit: "",
  category: "Pantry",
  notes: "",
};

// ── Component ──────────────────────────────────────────────────────────────

export default function ShoppingPage() {
  const [data, setData] = useState<ShoppingData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // form state
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);

  // ── Fetch ──────────────────────────────────────────────────────────────

  const fetchData = useCallback(async () => {
    try {
      setError(null);
      const res = await fetch("/api/shopping");
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(
          (body as { error?: string }).error ?? `Request failed (${res.status})`
        );
      }
      const json = (await res.json()) as ShoppingData;
      setData(json);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load shopping list");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // ── Mutations ──────────────────────────────────────────────────────────

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim()) return;
    setSubmitting(true);

    const payload = {
      name: form.name.trim(),
      quantity: form.quantity ? Number(form.quantity) : null,
      unit: form.unit.trim() || null,
      category: form.category || "Pantry",
      notes: form.notes.trim() || null,
    };

    try {
      const url = editingId ? `/api/shopping/${editingId}` : "/api/shopping";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Save failed");
      closeForm();
      await fetchData();
    } catch {
      // keep form open so user can retry
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggle(id: string) {
    await fetch(`/api/shopping/${id}`, { method: "PATCH" });
    await fetchData();
  }

  async function handleDelete(id: string) {
    await fetch(`/api/shopping/${id}`, { method: "DELETE" });
    await fetchData();
  }

  function startEdit(item: ShoppingItem) {
    setEditingId(item.id);
    setForm({
      name: item.name,
      quantity: item.quantity != null ? String(item.quantity) : "",
      unit: item.unit ?? "",
      category: item.category,
      notes: item.notes ?? "",
    });
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  }

  // ── Derived data ───────────────────────────────────────────────────────

  function groupedItems(): { category: string; items: ShoppingItem[] }[] {
    if (!data) return [];

    const byCategory = new Map<string, ShoppingItem[]>();
    for (const item of data.items) {
      const cat = item.category || "Uncategorized";
      if (!byCategory.has(cat)) byCategory.set(cat, []);
      byCategory.get(cat)!.push(item);
    }

    // Sort items within each category alphabetically
    for (const items of byCategory.values()) {
      items.sort((a, b) => a.name.localeCompare(b.name));
    }

    // Build ordered list: presets first, then custom alpha, then Uncategorized
    const presetSet = new Set(PRESET_CATEGORIES);
    const result: { category: string; items: ShoppingItem[] }[] = [];

    for (const cat of PRESET_CATEGORIES) {
      const items = byCategory.get(cat);
      if (items && items.length > 0) {
        result.push({ category: cat, items });
      }
    }

    const customCats = [...byCategory.keys()]
      .filter((c) => c !== "Uncategorized" && !presetSet.has(c))
      .sort((a, b) => a.localeCompare(b));

    for (const cat of customCats) {
      const items = byCategory.get(cat)!;
      if (items.length > 0) {
        result.push({ category: cat, items });
      }
    }

    const uncategorized = byCategory.get("Uncategorized");
    if (uncategorized && uncategorized.length > 0) {
      result.push({ category: "Uncategorized", items: uncategorized });
    }

    return result;
  }

  // Build the dropdown options: presets + any custom categories from data
  function allCategories(): string[] {
    const cats = [...PRESET_CATEGORIES];
    if (data) {
      for (const c of data.categories) {
        if (!cats.includes(c)) cats.push(c);
      }
    }
    return cats;
  }

  // ── Loading state ──────────────────────────────────────────────────────

  if (loading) {
    return (
      <div className="space-y-8 animate-fade-in">
        <div className="space-y-2">
          <div className="h-8 w-48 rounded bg-[rgb(var(--bg-tertiary))] animate-pulse" />
          <div className="h-4 w-32 rounded bg-[rgb(var(--bg-tertiary))] animate-pulse" />
        </div>
        {[1, 2, 3].map((i) => (
          <div key={i} className="card space-y-3">
            <div className="h-4 w-24 rounded bg-[rgb(var(--bg-tertiary))] animate-pulse" />
            <div className="h-6 w-full rounded bg-[rgb(var(--bg-tertiary))] animate-pulse" />
            <div className="h-6 w-3/4 rounded bg-[rgb(var(--bg-tertiary))] animate-pulse" />
          </div>
        ))}
      </div>
    );
  }

  // ── Error state ────────────────────────────────────────────────────────

  if (error) {
    return (
      <div className="space-y-8 animate-fade-in">
        <div className="card text-center py-16">
          <div className="space-y-4">
            <SFIcon
              name="exclamationmark.triangle.fill"
              size={48}
              className="text-[rgb(var(--text-secondary))] opacity-50 mx-auto"
            />
            <div className="space-y-2">
              <h3 className="text-heading text-[rgb(var(--text-primary))]">
                Unable to load shopping list
              </h3>
              <p className="text-caption max-w-md mx-auto">{error}</p>
            </div>
            <button
              className="btn btn-primary mt-4"
              onClick={() => {
                setLoading(true);
                fetchData();
              }}
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Empty state ────────────────────────────────────────────────────────

  const items = data?.items ?? [];
  const groups = groupedItems();

  if (items.length === 0 && !showForm) {
    return (
      <div className="space-y-8 animate-fade-in">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h1 className="text-display text-[rgb(var(--text-primary))]">Shopping List</h1>
            <p className="text-caption">0 items</p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setShowForm(true)}
          >
            <SFIcon name="plus" size={14} className="text-white" />
            Add Item
          </button>
        </div>

        <div className="card text-center py-16">
          <div className="space-y-4">
            <SFIcon
              name="cart.fill"
              size={48}
              className="text-[rgb(var(--text-secondary))] opacity-50 mx-auto"
            />
            <div className="space-y-2">
              <h3 className="text-heading text-[rgb(var(--text-primary))]">
                Your shopping list is empty
              </h3>
              <p className="text-caption max-w-md mx-auto">
                Add items to keep track of what you need to buy.
              </p>
            </div>
            <button
              className="btn btn-primary mt-4"
              onClick={() => setShowForm(true)}
            >
              <SFIcon name="plus" size={14} className="text-white" />
              Add First Item
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Main render ────────────────────────────────────────────────────────

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-display text-[rgb(var(--text-primary))]">Shopping List</h1>
          <p className="text-caption">
            {items.length} {items.length === 1 ? "item" : "items"}
          </p>
        </div>
        {!showForm && (
          <button
            className="btn btn-primary"
            onClick={() => setShowForm(true)}
          >
            <SFIcon name="plus" size={14} className="text-white" />
            Add Item
          </button>
        )}
      </div>

      {/* Inline Add / Edit Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="card space-y-4 animate-fade-in">
          <h2 className="text-subheading text-[rgb(var(--text-primary))]">
            {editingId ? "Edit Item" : "Add Item"}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Name — full width */}
            <div className="sm:col-span-2">
              <label className="text-caption block mb-1">
                Name <span className="text-[rgb(var(--accent))]">*</span>
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Organic bananas"
                className="w-full px-3 py-2 rounded-lg bg-[rgb(var(--bg-tertiary))] text-[rgb(var(--text-primary))] border border-[rgb(var(--border))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accent))] text-body"
              />
            </div>

            {/* Quantity */}
            <div>
              <label className="text-caption block mb-1">Quantity</label>
              <input
                type="number"
                min="0"
                step="any"
                value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                placeholder="e.g. 3"
                className="w-full px-3 py-2 rounded-lg bg-[rgb(var(--bg-tertiary))] text-[rgb(var(--text-primary))] border border-[rgb(var(--border))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accent))] text-body"
              />
            </div>

            {/* Unit */}
            <div>
              <label className="text-caption block mb-1">Unit</label>
              <input
                type="text"
                value={form.unit}
                onChange={(e) => setForm({ ...form, unit: e.target.value })}
                placeholder="e.g. lbs, oz, bunch"
                className="w-full px-3 py-2 rounded-lg bg-[rgb(var(--bg-tertiary))] text-[rgb(var(--text-primary))] border border-[rgb(var(--border))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accent))] text-body"
              />
            </div>

            {/* Category */}
            <div>
              <label className="text-caption block mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[rgb(var(--bg-tertiary))] text-[rgb(var(--text-primary))] border border-[rgb(var(--border))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accent))] text-body"
              >
                {allCategories().map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Notes */}
            <div>
              <label className="text-caption block mb-1">Notes</label>
              <input
                type="text"
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="e.g. Get the ripe ones"
                className="w-full px-3 py-2 rounded-lg bg-[rgb(var(--bg-tertiary))] text-[rgb(var(--text-primary))] border border-[rgb(var(--border))] focus:outline-none focus:ring-2 focus:ring-[rgb(var(--accent))] text-body"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-2">
            <button
              type="submit"
              disabled={submitting || !form.name.trim()}
              className="btn btn-primary"
            >
              {submitting
                ? "Saving..."
                : editingId
                  ? "Save Changes"
                  : "Add Item"}
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={closeForm}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Grouped Items */}
      <div className="space-y-6">
        {groups.map(({ category, items: catItems }) => (
          <div key={category} className="card">
            {/* Category header */}
            <h3 className="text-caption uppercase tracking-wider font-semibold mb-4 text-[rgb(var(--text-tertiary))]">
              {category}
            </h3>

            <div className="space-y-1">
              {catItems.map((item) => (
                <div
                  key={item.id}
                  className="group flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-[rgb(var(--bg-tertiary))] transition-colors"
                >
                  {/* Check toggle */}
                  <button
                    onClick={() => handleToggle(item.id)}
                    className="flex-shrink-0 p-0 bg-transparent border-none cursor-pointer"
                    aria-label={item.checkedOff ? "Uncheck item" : "Check off item"}
                  >
                    <SFIcon
                      name={item.checkedOff ? "checkmark.square.fill" : "square"}
                      size={20}
                      className={
                        item.checkedOff
                          ? "text-[rgb(var(--accent))]"
                          : "text-[rgb(var(--text-tertiary))]"
                      }
                    />
                  </button>

                  {/* Item content */}
                  <div
                    className={`flex-1 min-w-0 ${
                      item.checkedOff ? "line-through opacity-50" : ""
                    }`}
                  >
                    <span className="text-body text-[rgb(var(--text-primary))]">
                      {item.name}
                    </span>
                    {(item.quantity != null || item.unit) && (
                      <span className="text-caption ml-2">
                        {item.quantity != null ? item.quantity : ""}
                        {item.unit ? ` ${item.unit}` : ""}
                      </span>
                    )}
                    {item.notes && (
                      <p className="text-caption text-[rgb(var(--text-tertiary))] truncate">
                        {item.notes}
                      </p>
                    )}
                  </div>

                  {/* Edit / Delete — visible on hover */}
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                    <button
                      onClick={() => startEdit(item)}
                      className="btn btn-ghost p-1.5"
                      aria-label="Edit item"
                    >
                      <SFIcon
                        name="text.alignleft"
                        size={14}
                        className="text-[rgb(var(--text-secondary))]"
                      />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="btn btn-ghost p-1.5"
                      aria-label="Delete item"
                    >
                      <SFIcon
                        name="trash.fill"
                        size={14}
                        className="text-[rgb(var(--text-secondary))]"
                      />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
