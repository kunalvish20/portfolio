import { useState } from "react";
import ProjectDetails from "./ProjectDetails";

const Project = ({
  title,
  description,
  subDescription,
  href,
  image,
  tags,
  setPreview,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <article
        className="flex-wrap items-center justify-between py-10 space-y-14 sm:flex sm:space-y-0"
        onMouseEnter={() => setPreview(image)}
        onMouseLeave={() => setPreview(null)}
      >
        <div>
          <h3 className="text-2xl font-semibold">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-300 transition-colors"
            >
              {title}
            </a>
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-neutral-400">{description}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 mt-2 text-sand">
            {tags?.map((tag) => (
              <span key={tag.id} className="bg-neutral-800 px-2 py-1 rounded-md text-xs">
                {tag.name}
              </span>
            ))}
          </div>
        </div>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-1 cursor-pointer text-sm text-blue-400 hover:underline"
          aria-label={`Read more about ${title}`}
        >
          Read More
          <img src="/assets/arrow-right.svg" width="20" height="20" className="w-5" alt="" />
        </button>
      </article>

      <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full" />

      {isOpen && (
        <ProjectDetails
          title={title}
          description={description}
          subDescription={subDescription}
          image={image}
          tags={tags}
          href={href}
          closeModal={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Project;
