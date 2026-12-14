import { useState } from "react";

export default function FoodImage({
  item,
  className = "",
}: {
  item: { name: string; image?: string };
  className?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(!item.image);
  return (
    <div className={`relative overflow-hidden bg-sand ${className}`}>
      {!loaded && !failed && <span className="absolute inset-0 animate-pulse bg-line/50" />}
      {failed ? (
        <span className="flex h-full w-full items-center justify-center font-display text-2xl text-muted">
          {item.name.charAt(0)}
        </span>
      ) : (
        <img
          src={item.image}
          alt=""
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-opacity duration-150 ${loaded ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </div>
  );
}
