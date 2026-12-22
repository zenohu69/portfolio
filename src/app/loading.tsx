export default function Loading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page content"
      className="mx-auto max-w-[1320px] px-5 pt-14 sm:px-8 lg:px-12"
    >
      <div className="h-3 w-36 rounded-full bg-charcoal" />
      <div className="mt-5 h-12 max-w-2xl rounded-xl bg-charcoal sm:h-16" />
      <div className="mt-10 aspect-video w-full rounded-2xl border border-ivory/[0.06] bg-charcoal" />
    </div>
  );
}
