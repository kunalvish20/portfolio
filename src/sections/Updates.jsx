import { updates } from "../constants";

// The /test page.
const Updates = () => (
  <main className="mx-auto min-h-screen max-w-3xl px-5 py-16 sm:px-10 md:py-24">
    <a href="/" className="text-neutral-400 transition-colors hover:text-white">
      Kunal Vishwakarma
    </a>
    <h1 className="mt-10 text-heading">Updates</h1>
    {updates.map(({ date, label, items }) => (
      <section key={date} className="mt-10 border-t border-neutral-800 pt-6">
        <h2 className="text-xl font-semibold">
          <time dateTime={date}>{label}</time>
        </h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-neutral-400">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    ))}
  </main>
);

export default Updates;
