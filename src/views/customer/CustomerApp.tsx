"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ReceiptText, SlidersHorizontal, UserRoundCheck } from "lucide-react";
import { categories, menuItems } from "../../data/mockMenu";
import { restaurant } from "../../config/restaurant";
import { formatCurrency } from "../../utils/format";
import useCart from "../../hooks/useCart";
import CustomerLayout from "../../layouts/CustomerLayout";
import MenuItemCard from "../../components/customer/MenuItemCard";
import CartItemRow from "../../components/customer/CartItemRow";
import FoodImage from "../../components/customer/FoodImage";
import CartBar from "../../components/customer/CartBar";
import Button from "../../components/ui/Button";
import Icon from "../../components/ui/Icon";
import Modal from "../../components/ui/Modal";
import { Input, Textarea } from "../../components/ui/Field";
import StatusTracker from "../../components/ui/StatusTracker";
import type { CartItem, CustomerScreen, MenuItem } from "../../types";

const routeToScreen = (path: string): CustomerScreen =>
  path === "/cart"
    ? "cart"
    : path === "/details" || path === "/checkout"
      ? "details"
      : path === "/order"
        ? "status"
        : path === "/dev/invalid-qr"
          ? "invalid"
          : "menu";

export default function CustomerApp({
  screen: explicitScreen,
  path = "/",
  token = "table-5",
  orderId = "1049",
  navigate: customNavigate,
}: {
  screen?: CustomerScreen;
  path?: string;
  token?: string;
  orderId?: string;
  navigate?: (next: string) => void;
}) {
  const router = useRouter();
  const screen = explicitScreen || routeToScreen(path);
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [search, setSearch] = useState("");
  const [detail, setDetail] = useState<MenuItem | null>(null);
  const [vegOnly, setVegOnly] = useState(false);
  const [filter, setFilter] = useState("");
  const [name, setName] = useState("");
  const [lastToken, setLastToken] = useState(token);

  useEffect(() => {
    let cancelled = false;
    const saved = sessionStorage.getItem("olive-table-name");
    const savedToken = sessionStorage.getItem("olive-table-token");
    queueMicrotask(() => {
      if (cancelled) return;
      if (saved) setName(saved);
      if (savedToken && !explicitScreen) setLastToken(savedToken);
      if (token) sessionStorage.setItem("olive-table-token", token);
    });
    return () => {
      cancelled = true;
    };
  }, [token, explicitScreen]);

  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [lastRemoved, setLastRemoved] = useState<CartItem | null>(null);
  const cart = useCart();
  const tax = Math.round((cart.subtotal * restaurant.taxRate) / 100);

  const navigate = (next: string) => {
    if (customNavigate) {
      customNavigate(next);
      return;
    }
    router.push(next);
    if (typeof window !== "undefined") window.scrollTo(0, 0);
  };

  const visibleItems = useMemo(
    () =>
      menuItems.filter(
        (item) =>
          item.category === activeCategory &&
          (!vegOnly || item.veg) &&
          (!filter || item.tags?.some((tag) => tag.toLowerCase().includes(filter))) &&
          `${item.name} ${item.description}`.toLowerCase().includes(search.toLowerCase()),
      ),
    [activeCategory, search, vegOnly, filter],
  );

  const placeOrder = () => {
    if (!name.trim()) {
      setError("Please enter your name so the staff can identify your order.");
      return;
    }
    sessionStorage.setItem("olive-table-name", name.trim());
    sessionStorage.setItem("olive-table-token", token);
    setError("");
    navigate(`/order/${orderId}`);
  };

  const removeItem = (item: CartItem) => {
    setLastRemoved(item);
    cart.update(item, -item.qty);
    setToast(`${item.name} removed`);
    setTimeout(() => setToast(""), 4500);
  };

  if (screen === "invalid") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-canvas p-6">
        <div className="max-w-sm rounded-card border border-line bg-white p-8 text-center">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-sand">
            <Icon name="close" />
          </div>
          <h1 className="text-xl font-semibold">This QR code isn’t active</h1>
          <p className="mt-3 text-sm leading-6 text-muted">
            Please ask a member of staff for help or scan the QR code on your table again.
          </p>
        </div>
      </div>
    );
  }

  if (screen === "cart") {
    return (
      <CustomerLayout>
        <section className="page-enter px-4 pb-28 pt-4 sm:px-6">
          <button onClick={() => navigate(`/t/${token}`)} className="mb-5 flex h-11 items-center gap-2 text-sm font-semibold">
            <ChevronLeft size={20} strokeWidth={1.5} /> Menu
          </button>
          <h1 className="text-2xl font-semibold">Your order · Table 5</h1>
          <p className="mt-2 text-sm text-muted">
            {cart.count} {cart.count === 1 ? "item" : "items"} selected
          </p>
          {!cart.count ? (
            <div className="py-20 text-center">
              <ReceiptText className="mx-auto text-muted" strokeWidth={1.5} />
              <h2 className="mt-4 font-semibold">Your order is empty</h2>
              <p className="mt-2 text-sm text-muted">Browse the menu to add something delicious.</p>
              <Button className="mt-6" onClick={() => navigate(`/t/${token}`)}>Back to menu</Button>
            </div>
          ) : (
            <>
              <div className="mt-6 divide-y divide-line">
                {cart.items.map((item) => (
                  <CartItemRow
                    key={item.id}
                    item={item}
                    onUpdate={cart.update}
                    onNote={cart.setNote}
                    onRemove={removeItem}
                  />
                ))}
              </div>
              <section className="mt-8 border-t border-line pt-6">
                <h2 className="font-display text-lg font-semibold">Goes well with</h2>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {menuItems
                    .filter((item) => [7, 9, 10].includes(item.id))
                    .map((item) => (
                      <article key={item.id} className="min-w-0">
                        <FoodImage item={item} className="aspect-square rounded-input" />
                        <p className="mt-2 truncate text-xs font-semibold">{item.name}</p>
                        <p className="mt-1 font-display text-xs">{formatCurrency(item.price)}</p>
                        <Button
                          variant="secondary"
                          size="sm"
                          className="mt-2 w-full !px-2"
                          onClick={() => cart.update(item, 1)}
                        >
                          Add
                        </Button>
                      </article>
                    ))}
                </div>
              </section>
              <section className="mt-8 rounded-card bg-sand p-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Subtotal</span>
                  <span>{formatCurrency(cart.subtotal)}</span>
                </div>
                <div className="mt-3 flex justify-between">
                  <span className="text-muted">Tax ({restaurant.taxRate}%)</span>
                  <span>{formatCurrency(tax)}</span>
                </div>
                <div className="mt-4 flex justify-between border-t border-line pt-4 font-semibold">
                  <span>Total</span>
                  <span className="font-display text-base">{formatCurrency(cart.subtotal + tax)}</span>
                </div>
              </section>
            </>
          )}
          {cart.count > 0 && (
            <div className="fixed bottom-0 left-0 right-0 z-20 border-t border-line bg-white p-4">
              <div className="mx-auto flex max-w-[688px] items-center gap-4">
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-muted">Total</p>
                  <p className="font-display text-lg font-semibold">{formatCurrency(cart.subtotal + tax)}</p>
                </div>
                <Button size="lg" className="min-w-40" onClick={() => navigate(`/t/${token}/checkout`)}>
                  Continue
                </Button>
              </div>
            </div>
          )}
          {toast && (
            <div className="fixed bottom-24 left-4 right-4 z-40 mx-auto flex max-w-md items-center justify-between rounded-card bg-ink px-4 py-3 text-sm text-white shadow-float">
              <span>{toast}</span>
              <button
                className="h-10 px-2 font-semibold"
                onClick={() => {
                  if (lastRemoved) cart.update(lastRemoved, lastRemoved.qty);
                  setToast("");
                }}
              >
                Undo
              </button>
            </div>
          )}
        </section>
      </CustomerLayout>
    );
  }

  if (screen === "details") {
    return (
      <CustomerLayout>
        <section className="page-enter p-5 sm:p-8">
          <button onClick={() => navigate(`/t/${token}/cart`)} className="mb-8 flex h-11 items-center gap-2 text-sm font-semibold">
            <ChevronLeft size={20} strokeWidth={1.5} /> Back to cart
          </button>
          <p className="text-sm font-semibold text-accent">Almost there</p>
          <h1 className="mt-2 text-2xl font-semibold">Your details</h1>
          <p className="mt-2 text-sm text-muted">Saved only for this table session.</p>
          <div className="mt-8 space-y-5">
            <Input label="Name" value={name} onChange={(event) => setName(event.target.value)} error={error} placeholder="Your name" autoFocus />
            <Input
              label="Phone number (optional)"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="10-digit phone number"
              inputMode="tel"
            />
            <Button size="lg" className="w-full" onClick={placeOrder}>
              Place order · {formatCurrency(cart.subtotal + tax)}
            </Button>
          </div>
        </section>
      </CustomerLayout>
    );
  }

  if (screen === "status") {
    return (
      <CustomerLayout>
        <section className="page-enter p-5 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm text-muted">Order #{orderId}</p>
              <h1 className="mt-1 text-2xl font-semibold">The kitchen is on it</h1>
            </div>
            <span className="rounded-full bg-success-bg px-3 py-1.5 text-xs font-semibold text-success">Table 5</span>
          </div>
          <div className="mt-5 flex items-center gap-3 rounded-card bg-sand p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white">
              <UserRoundCheck size={19} strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-xs text-muted">Estimated time</p>
              <p className="text-sm font-semibold">About 12–15 minutes</p>
            </div>
          </div>
          <div className="my-8 rounded-card border border-line p-5">
            <StatusTracker current="preparing" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="secondary" icon="bell" onClick={() => setToast("A waiter has been notified")}>
              Call waiter
            </Button>
            <Button variant="secondary" icon="orders" onClick={() => setToast("Your bill request was sent")}>
              Request bill
            </Button>
          </div>
          <div className="mt-8 border-t border-line pt-6">
            <h2 className="font-display text-lg font-semibold">Order summary</h2>
            <div className="mt-4 space-y-3">
              {cart.items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-muted">
                    <strong className="mr-2 text-ink">{item.qty}×</strong>
                    {item.name}
                  </span>
                  <span>{formatCurrency(item.price * item.qty)}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 flex justify-between border-t border-line pt-4 font-semibold">
              <span>Total</span>
              <span>{formatCurrency(cart.subtotal + tax)}</span>
            </div>
          </div>
          <Button variant="secondary" size="lg" className="mt-8 w-full" onClick={() => navigate(`/t/${lastToken}`)}>
            Add more items
          </Button>
          {toast && (
            <div className="fixed bottom-5 left-4 right-4 z-40 mx-auto max-w-sm rounded-card bg-ink p-4 text-center text-sm text-white shadow-float">
              {toast}
            </div>
          )}
        </section>
      </CustomerLayout>
    );
  }

  return (
    <CustomerLayout cover>
      <div className="page-enter px-4 pt-5 sm:px-6">
        <div className="relative">
          <Icon name="search" className="absolute left-3 top-3 text-muted" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search dishes"
            aria-label="Search menu"
            className="h-11 w-full rounded-input border border-line bg-canvas pl-10 pr-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/15"
          />
        </div>
      </div>
      <nav className="sticky top-0 z-20 mt-4 flex gap-6 overflow-x-auto border-b border-line bg-white px-4 no-scrollbar sm:px-6" aria-label="Menu categories">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`relative h-12 shrink-0 text-sm font-semibold ${activeCategory === category ? "text-accent after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-accent" : "text-muted"}`}
          >
            {category}
          </button>
        ))}
      </nav>
      <div className="flex gap-2 overflow-x-auto px-4 py-4 no-scrollbar sm:px-6">
        <button
          onClick={() => setVegOnly(!vegOnly)}
          className={`h-10 shrink-0 rounded-full border px-4 text-xs font-semibold ${vegOnly ? "border-accent bg-accent-soft text-accent" : "border-line"}`}
        >
          Veg only
        </button>
        {["popular", "spicy"].map((itemFilter) => (
          <button
            key={itemFilter}
            onClick={() => setFilter(filter === itemFilter ? "" : itemFilter)}
            className={`h-10 shrink-0 rounded-full border px-4 text-xs font-semibold capitalize ${filter === itemFilter ? "border-accent bg-accent-soft text-accent" : "border-line"}`}
          >
            {itemFilter}
          </button>
        ))}
        <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line">
          <SlidersHorizontal size={16} strokeWidth={1.5} />
        </button>
      </div>
      <section className="px-4 pb-8 sm:px-6">
        <div className="flex items-end justify-between py-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">Menu</p>
            <h1 className="mt-1 text-xl font-semibold">{activeCategory}</h1>
          </div>
          <span className="text-xs text-muted">{visibleItems.length} items</span>
        </div>
        {visibleItems.map((item) => (
          <MenuItemCard
            key={item.id}
            item={item}
            quantity={cart.items.find((entry) => entry.id === item.id)?.qty || 0}
            onAdd={cart.update}
            onDetail={setDetail}
          />
        ))}
        {!visibleItems.length && (
          <div className="py-16 text-center">
            <p className="font-semibold">No dishes found</p>
            <p className="mt-1 text-sm text-muted">Try a different search or filter.</p>
          </div>
        )}
      </section>
      <footer className="border-t border-line bg-sand px-5 py-8 text-sm sm:px-6">
        <p className="font-display text-lg font-semibold">{restaurant.name}</p>
        <p className="mt-2 text-muted">{restaurant.address}</p>
        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-5">
          <div>
            <p className="text-xs text-muted">Guest Wi-Fi</p>
            <p className="mt-1 font-semibold">OliveGuest · grain2026</p>
          </div>
          <div>
            <p className="text-xs text-muted">Need something?</p>
            <p className="mt-1 font-semibold">Ask staff for help</p>
          </div>
        </div>
      </footer>
      <CartBar count={cart.count} total={cart.subtotal + tax} onClick={() => navigate(`/t/${token}/cart`)} />
      <Modal open={!!detail} onClose={() => setDetail(null)} title={detail?.name || ""}>
        {detail && (
          <div className="pb-16">
            <FoodImage item={detail} className="mb-5 aspect-[4/3] rounded-card" />
            <p className="text-sm leading-6 text-muted">{detail.description}</p>
            <p className="mt-3 font-display text-lg font-semibold">{formatCurrency(detail.price)}</p>
            <fieldset className="mt-5">
              <legend className="text-sm font-semibold">
                Size <span className="text-muted">(required)</span>
              </legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <label className="rounded-input border border-accent bg-accent-soft p-3 text-sm font-semibold">
                  <input type="radio" defaultChecked name="size" className="mr-2" />Full
                </label>
                <label className="rounded-input border border-line p-3 text-sm">
                  <input type="radio" name="size" className="mr-2" />Half
                </label>
              </div>
            </fieldset>
            <fieldset className="mt-5">
              <legend className="text-sm font-semibold">
                Add-ons <span className="text-muted">(optional)</span>
              </legend>
              <label className="mt-2 flex items-center justify-between rounded-input border border-line p-3 text-sm">
                <span><input type="checkbox" className="mr-2" />Extra cheese</span>
                <span>+₹40</span>
              </label>
            </fieldset>
            <Textarea label="Special request (optional)" className="mt-5" placeholder="e.g. less spicy" />
            <div className="fixed bottom-0 left-0 right-0 border-t border-line bg-white p-4 sm:absolute">
              <Button
                className="w-full"
                size="lg"
                onClick={() => {
                  cart.update(detail, 1);
                  setDetail(null);
                }}
              >
                Add · {formatCurrency(detail.price)}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </CustomerLayout>
  );
}
