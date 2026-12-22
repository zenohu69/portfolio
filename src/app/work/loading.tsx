export default function WorkLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading selected work"
      className="mx-auto max-w-[1320px] px-5 pt-14 sm:px-8 lg:px-12"
    >
      <div className="h-3 w-40 rounded-full bg-charcoal" />
      <div className="mt-4 h-12 w-72 rounded-xl bg-charcoal sm:h-14" />
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <div className="aspect-[16/10] w-full rounded-2xl bg-charcoal md:col-span-2" />
        <div className="aspect-[16/10] w-full rounded-2xl bg-charcoal" />
        <div className="aspect-[16/10] w-full rounded-2xl bg-charcoal" />
      </div>
    </div>
  );
}
