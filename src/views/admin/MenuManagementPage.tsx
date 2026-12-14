"use client";

import { useState } from "react";
import { Copy, GripVertical } from "lucide-react";
import { categories as initialCategories, menuItems as initialItems } from "../../data/mockMenu";
import { formatCurrency } from "../../utils/format";
import PageHeader from "../../components/admin/PageHeader";
import Button from "../../components/ui/Button";
import Icon from "../../components/ui/Icon";
import Toggle from "../../components/ui/Toggle";
import Modal from "../../components/ui/Modal";
import { Input, Select, Textarea } from "../../components/ui/Field";
import type { MenuItem } from "../../types";

type ConfirmDelete = (MenuItem & { bulk?: false }) | { bulk: true; name: string; id?: number };

export default function MenuManagementPage() {
  const [category, setCategory] = useState(initialCategories[0]);
  const [items, setItems] = useState<MenuItem[]>(initialItems);
  const [editing, setEditing] = useState<Partial<MenuItem> | null>(null);
  const [confirm, setConfirm] = useState<ConfirmDelete | null>(null);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<number[]>([]);

  const toggle = (id: number) =>
    setItems((all) => all.map((x) => (x.id === id ? { ...x, available: x.available === false } : x)));

  const categoryItems = items.filter(
    (x) => x.category === category && x.name.toLowerCase().includes(search.toLowerCase()),
  );

  const bulkSoldOut = () =>
    setItems((all) => all.map((item) => (selected.includes(item.id) ? { ...item, available: false } : item)));

  return (
    <>
      <PageHeader
        eyebrow="Catalogue"
        title="Menu management"
        description="Manage categories, dishes, pricing and availability."
        actions={<Button icon="plus" onClick={() => setEditing({ category })}>Add item</Button>}
      />
      <div className="grid gap-5 lg:grid-cols-[260px_1fr]">
        <aside className="rounded-card border border-line bg-white p-3">
          <div className="flex items-center justify-between px-2 py-2">
            <h2 className="text-sm font-semibold">Categories</h2>
            <button className="flex h-10 w-10 items-center justify-center rounded-input hover:bg-sand">
              <Icon name="plus" />
            </button>
          </div>
          <div className="mt-2 flex gap-2 overflow-x-auto lg:block lg:space-y-1">
            {initialCategories.map((name) => (
              <button
                key={name}
                onClick={() => setCategory(name)}
                className={`flex h-11 shrink-0 items-center justify-between rounded-input px-3 text-sm font-semibold lg:w-full ${category === name ? "bg-accent-soft text-accent" : "text-muted hover:bg-sand"}`}
              >
                <span>{name}</span>
                <Icon name="more" size={17} />
              </button>
            ))}
          </div>
          <Button variant="ghost" icon="plus" className="mt-3 w-full">Add category</Button>
        </aside>
        <section className="rounded-card border border-line bg-white p-4 sm:p-5">
          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-semibold">{category}</h2>
              <p className="mt-1 text-xs text-muted">{categoryItems.length} items</p>
            </div>
            <Input
              icon="search"
              placeholder="Search this menu"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
          {selected.length > 0 && (
            <div className="mb-3 flex flex-wrap items-center gap-2 rounded-input bg-accent-soft p-3">
              <span className="mr-auto text-xs font-semibold text-accent">{selected.length} selected</span>
              <Button size="sm" variant="secondary" onClick={bulkSoldOut}>Mark sold out</Button>
              <Button size="sm" variant="danger" onClick={() => setConfirm({ bulk: true, name: `${selected.length} items` })}>
                Delete selected
              </Button>
            </div>
          )}
          <div className="divide-y divide-line">
            {categoryItems.map((item) => (
              <div key={item.id} className="flex items-center gap-3 py-3">
                <GripVertical size={18} className="shrink-0 cursor-grab text-soft" />
                <input
                  type="checkbox"
                  checked={selected.includes(item.id)}
                  onChange={(event) =>
                    setSelected(
                      event.target.checked ? [...selected, item.id] : selected.filter((id) => id !== item.id),
                    )
                  }
                  className="h-4 w-4 accent-accent"
                />
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-input bg-sand">
                  {item.image ? (
                    <img src={item.image} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <span className="flex h-full items-center justify-center font-display text-muted">
                      {item.name[0]}
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{item.name}</p>
                  <p className="mt-1 text-xs text-muted">{formatCurrency(item.price)}</p>
                  {item.available === false && (
                    <button onClick={() => toggle(item.id)} className="mt-1 text-[10px] font-semibold text-warning">
                      Sold out · restore
                    </button>
                  )}
                </div>
                <Toggle checked={item.available !== false} onChange={() => toggle(item.id)} />
                <button
                  title="Duplicate item"
                  onClick={() => setItems([...items, { ...item, id: Date.now(), name: `${item.name} copy` }])}
                  className="hidden h-10 w-10 items-center justify-center rounded-input text-muted hover:bg-sand sm:flex"
                >
                  <Copy size={16} />
                </button>
                <button onClick={() => setEditing(item)} className="hidden h-10 px-2 text-xs font-semibold text-accent sm:block">
                  Edit
                </button>
                <button onClick={() => setConfirm(item)} className="h-10 w-10 text-danger">
                  <Icon name="close" className="mx-auto" size={17} />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing?.id ? "Edit item" : "Add item"}>
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setEditing(null);
          }}
        >
          <Input label="Item name" defaultValue={editing?.name} placeholder="Dish name" />
          <Textarea label="Description" defaultValue={editing?.description} placeholder="Short description" />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Price" defaultValue={editing?.price} type="number" />
            <Select label="Category" defaultValue={editing?.category}>
              {initialCategories.map((x) => <option key={x}>{x}</option>)}
            </Select>
          </div>
          <Select label="Food type" defaultValue={editing?.veg === false ? "Non-veg" : "Vegetarian"}>
            <option>Vegetarian</option>
            <option>Non-veg</option>
          </Select>
          <button
            type="button"
            className="flex h-24 w-full flex-col items-center justify-center rounded-input border border-dashed border-line text-sm font-semibold text-muted"
          >
            <Icon name="upload" />
            <span className="mt-1">Upload image</span>
          </button>
          <Toggle checked={editing?.available !== false} label="Available to order" />
          <Button className="w-full" type="submit">Save item</Button>
        </form>
      </Modal>
      <Modal open={!!confirm} onClose={() => setConfirm(null)} title="Remove from menu?">
        <p className="text-sm leading-6 text-muted">
          This will soft-delete <strong className="text-ink">{confirm?.name}</strong>. It can still be restored from history.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setConfirm(null)}>Cancel</Button>
          <Button
            variant="danger"
            onClick={() => {
              if (confirm) {
                setItems((all) =>
                  all.filter((x) => (confirm.bulk ? !selected.includes(x.id) : x.id !== confirm.id)),
                );
              }
              setSelected([]);
              setConfirm(null);
            }}
          >
            Remove item
          </Button>
        </div>
      </Modal>
    </>
  );
}
