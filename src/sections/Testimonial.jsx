import Marquee from "../components/ui/Marquee";
import { clientWork } from "../constants";
const firstRow = clientWork.slice(0, clientWork.length / 2);
const secondRow = clientWork.slice(clientWork.length / 2);

const ClientCard = ({ img, name, detail, type, body }) => (
  <article className="relative w-72 overflow-hidden rounded-xl border p-4 border-gray-50/[.1] bg-gradient-to-r bg-indigo to-storm hover:bg-royal hover-animation">
    <div className="flex flex-row items-center gap-3">
      {img ? (
        <img
          className="size-9 rounded-full bg-white object-contain"
          width="36"
          height="36"
          loading="lazy"
          decoding="async"
          alt=""
          src={img}
        />
      ) : (
        <span
          aria-hidden="true"
          className="grid size-9 shrink-0 place-items-center rounded-full bg-royal text-sm font-semibold"
        >
          {name[0]}
        </span>
      )}
      <div className="min-w-0">
        <h3 className="truncate text-sm font-medium text-white">{name}</h3>
        <p className="truncate text-xs font-medium text-white/60">{detail}</p>
      </div>
    </div>
    <p className="mt-3 text-xs font-medium text-sand">{type}</p>
    <p className="mt-1 text-sm">{body}</p>
  </article>
);

export default function Testimonial() {
  return (
    <section id="clients" aria-labelledby="clients-heading" className="items-start mt-25 md:mt-35 c-space">
      <h2 id="clients-heading" className="text-heading">Client Work and Results</h2>
      <div className="relative flex flex-col items-center justify-center w-full mt-12 overflow-hidden">
        <Marquee pauseOnHover className="[--duration:32s]">
          {firstRow.map((client) => (
            <ClientCard key={client.name} {...client} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:32s]">
          {secondRow.map((client) => (
            <ClientCard key={client.name} {...client} />
          ))}
        </Marquee>
        <div className="absolute inset-y-0 left-0 w-1/4 pointer-events-none bg-gradient-to-r from-primary"></div>
        <div className="absolute inset-y-0 right-0 w-1/4 pointer-events-none bg-gradient-to-l from-primary"></div>
      </div>
    </section>
  );
}
