import { useEffect, useId, useRef } from "react";
import { useLenis } from "lenis/react";
import { X } from "lucide-react";

const ProjectDetails = ({
  title,
  description,
  subDescription,
  image,
  tags,
  href,
  closeModal,
}) => {
  const dialogRef = useRef(null);
  const titleId = useId();
  const lenis = useLenis();

  // A native modal dialog handles focus, Escape and background content.
  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  useEffect(() => {
    lenis?.stop();
    return () => lenis?.start();
  }, [lenis]);

  const discussProject = (e) => {
    e.preventDefault();
    e.stopPropagation();
    closeModal();
    // Scroll once the dialog has closed and the page can move again.
    window.setTimeout(() => {
      if (lenis) lenis.scrollTo("#contact", { offset: -80 });
      else document.getElementById("contact")?.scrollIntoView();
    }, 50);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        closeModal();
      }}
      onClick={(e) => e.target === e.currentTarget && closeModal()}
      className="fixed inset-0 m-auto h-fit max-h-[90dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-lg border border-neutral-700 bg-neutral-900 text-white shadow-lg backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      data-lenis-prevent
    >
      <div className="relative p-6">
        <button
          type="button"
          onClick={closeModal}
          aria-label="Close project details"
          className="absolute top-4 right-4 cursor-pointer p-1 text-gray-400 hover:text-white"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <h3 id={titleId} className="mb-3 pr-8 text-xl font-bold text-white">{title}</h3>

        {image && (
          <img
            src={image}
            alt={`${title} website preview`}
            className="w-full h-48 object-cover rounded-md mb-4 border border-neutral-800"
          />
        )}

        <p className="text-sm text-gray-300 mb-2">{description}</p>

        {Array.isArray(subDescription) ? (
          <ul className="mb-4 list-disc space-y-1 pl-5 text-sm text-gray-400">
            {subDescription.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        ) : (
          subDescription && <p className="text-sm text-gray-400 mb-4">{subDescription}</p>
        )}

        <div className="flex flex-wrap gap-2 mb-4">
          {tags?.map((tag) => (
            <span key={tag.id} className="bg-gray-800 text-gray-300 text-xs px-2 py-1 rounded">
              {tag.name}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-royal px-4 py-2 font-medium text-white transition-colors hover:bg-lavender"
            >
              View live project <span aria-hidden="true">↗</span>
            </a>
          )}
          <a
            href="#contact"
            onClick={discussProject}
            className="rounded-md border border-neutral-600 px-4 py-2 font-medium text-white transition-colors hover:border-neutral-400"
          >
            Discuss a similar project
          </a>
        </div>
      </div>
    </dialog>
  );
};

export default ProjectDetails;
