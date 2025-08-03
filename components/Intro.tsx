import { motion } from "framer-motion";

export default function Intro() {
  return (
    <div className="w-full flex flex-col items-center justify-center text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="text-3xl font-bold text-blue-600"
      >
        Cedrium Wallet
      </motion.div>
      <motion.div
        className="mt-4 w-40 h-40 rounded-full bg-gradient-to-r from-blue-400 to-white animate-pulse"
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 5, ease: "linear" }}
      />
    </div>
  );
}
