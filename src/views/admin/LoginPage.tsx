"use client";

import { useState, type FormEvent } from "react";
import { restaurant } from "../../config/restaurant";
import Button from "../../components/ui/Button";
import { Input } from "../../components/ui/Field";
import Icon from "../../components/ui/Icon";

export default function LoginPage({
  onLogin,
  onBack,
}: {
  onLogin: () => void;
  onBack?: () => void;
}) {
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (!data.get("email") || !data.get("password")) {
      setError("Enter your email and password to continue.");
      return;
    }
    onLogin();
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-canvas p-4">
      <div className="w-full max-w-sm rounded-card border border-line bg-white p-6 sm:p-8">
        <button onClick={onBack} className="mb-8 flex h-11 items-center gap-2 text-sm font-semibold text-muted">
          <Icon name="back" /> Customer menu
        </button>
        <p className="text-lg font-semibold">{restaurant.name}</p>
        <h1 className="mt-8 text-2xl font-semibold">Admin sign in</h1>
        <p className="mt-2 text-sm text-muted">Use any email and password for this demo.</p>
        {error && (
          <div role="alert" className="mt-5 rounded-input border border-danger/25 bg-danger-bg p-3 text-sm text-danger">
            {error}
          </div>
        )}
        <form className="mt-6 space-y-5" onSubmit={submit}>
          <Input label="Email" name="email" type="email" placeholder="admin@restaurant.com" />
          <Input
            label="Password"
            name="password"
            type={show ? "text" : "password"}
            placeholder="Enter password"
            action={
              <button
                type="button"
                onClick={() => setShow(!show)}
                className="flex h-11 w-10 items-center justify-center text-muted"
                aria-label="Show password"
              >
                <Icon name="eye" />
              </button>
            }
          />
          <Button type="submit" size="lg" className="w-full">Sign in</Button>
        </form>
      </div>
    </div>
  );
}
