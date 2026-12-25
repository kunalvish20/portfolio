import { useState } from "react";
import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-m";
import { profile } from "../../constants";
const CopyEmailButton = () => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      // Clipboard access can be blocked; open the mail app instead.
      window.location.href = `mailto:${profile.email}`;
      return;
    }
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };
  return (
    <motion.button
      type="button"
      onClick={copyToClipboard}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 1.05 }}
      className="relative px-1 py-4 text-sm text-center rounded-full font-extralight bg-primary w-[12rem] cursor-pointer overflow-hidden"
    >
      <AnimatePresence mode="wait">
        {copied ? (
          <motion.span
            className="flex items-center justify-center gap-2"
            key="copied"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.1, ease: "easeInOut" }}
          >
            <img src="/assets/copy-done.svg" width="20" height="20" className="w-5" alt="" />
            Email copied
          </motion.span>
        ) : (
          <motion.span
            className="flex items-center justify-center gap-2"
            key="copy"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1 }}
          >
            <img src="/assets/copy.svg" width="20" height="20" className="w-5" alt="" />
            Copy Email Address
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
};

export default CopyEmailButton;
