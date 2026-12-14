export default function Marquee({
  items = [],
  className = "",
  itemClassName = "",
  separator = "✦",
  speed = "28s",
  repeat = 3,
}) {
  const group = (
    <div className="flex shrink-0 items-center">
      {Array.from({ length: repeat }).flatMap((_, r) =>
        items.map((it, i) => (
          <span key={`${r}-${i}`} className={`flex shrink-0 items-center ${itemClassName}`}>
            <span className="px-6">{it}</span>
            <span aria-hidden className="text-vermilion">
              {separator}
            </span>
          </span>
        ))
      )}
    </div>
  );

  return (
    <div className={`overflow-hidden border-y-2 border-ink ${className}`}>
      <div
        className="flex w-max animate-marquee"
        style={{ animationDuration: speed }}
      >
        {group}
        {group}
      </div>
    </div>
  );
}