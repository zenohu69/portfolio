export default function ProjectDetailLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading project case study"
      className="mx-auto max-w-[1320px] px-5 pt-10 sm:px-8 sm:pt-14 lg:px-12"
    >
      <div className="h-3 w-40 rounded-full bg-charcoal" />
      <div className="mt-8 h-3 w-32 rounded-full bg-charcoal" />
      <div className="mt-4 h-12 max-w-xl rounded-xl bg-charcoal sm:h-16" />
      <div className="mt-4 h-5 max-w-lg rounded-lg bg-charcoal" />
      <div className="mt-10 aspect-[16/9] w-full rounded-2xl border border-ivory/[0.06] bg-charcoal sm:aspect-[21/10]" />
      <div className="mt-10 grid grid-cols-2 gap-6 border-y border-ivory/[0.08] py-7 sm:grid-cols-4">
        <div className="h-10 rounded-lg bg-charcoal" />
        <div className="h-10 rounded-lg bg-charcoal" />
        <div className="h-10 rounded-lg bg-charcoal" />
        <div className="h-10 rounded-lg bg-charcoal" />
      </div>
    </div>
  );
}
