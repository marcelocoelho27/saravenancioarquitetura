import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import logo from "../../assets/images/logo.png";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>

      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[999] flex items-center justify-center bg-[#111111]"
        >
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-center"
          >
            <p className="mb-5 uppercase tracking-[1em] text-[var(--color-primary)]">
              Arquitetura
            </p>

            <img
              src={logo}
              alt="Sara Venâncio"
              className="h-24"
             />
          </motion.div>
        </motion.div>
      )}

    </AnimatePresence>
  );
}