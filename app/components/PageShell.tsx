"use client";
import { motion } from "framer-motion";
import NavigateButton from "./NavigateButton";
import TopBar from "./TopBar";
import PageCat, { PageCatMode } from "./PageCat";

// Shared chrome for every inner page: navigate pill, top-right toggles,
// fluid entrance reveal, and Draco the Mini Dragon hanging around.
export default function PageShell({ children, cat = "wander" }: { children: React.ReactNode; cat?: PageCatMode }) {
  return (
    <main className="min-h-screen">
      <NavigateButton />
      <TopBar />
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
      >
        {children}
      </motion.div>
      <PageCat mode={cat} />
    </main>
  );
}
