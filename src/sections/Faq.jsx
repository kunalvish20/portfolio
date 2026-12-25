import { faqs } from "../constants";

const Faq = () => (
  <section id="faq" aria-labelledby="faq-heading" className="mt-25 md:mt-35 c-space">
    <h2 id="faq-heading" className="text-heading">Frequently Asked Questions</h2>
    <div className="mt-12">
      {faqs.map(({ question, answer }, index) => (
        <details key={question} open={index === 0} className="group border-t border-neutral-800 last:border-b">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 transition-colors hover:text-blue-300 [&::-webkit-details-marker]:hidden">
            <h3 className="text-lg font-semibold md:text-xl">{question}</h3>
            <span aria-hidden="true" className="text-2xl font-light text-neutral-400 transition-transform duration-200 group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="max-w-3xl pb-6 text-neutral-400">{answer}</p>
        </details>
      ))}
    </div>
  </section>
);

export default Faq;
