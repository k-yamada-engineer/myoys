import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { registerEmail } from "@/lib/waitlist";

type WaitlistFormProps = {
  source: string;
};

const WaitlistForm = ({ source }: WaitlistFormProps) => {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state !== "idle" || !email) return;
    setState("sending");
    try {
      await registerEmail(email.trim(), source);
    } finally {
      setState("done");
    }
  };

  if (state === "done") {
    return (
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="font-serif italic text-lg py-4"
        style={{ color: "hsl(var(--hero-subtitle))" }}
      >
        Received. You'll know when it opens.
      </motion.p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="liquid-glass rounded-full p-2 w-full max-w-lg flex items-center gap-2"
    >
      <Input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="email"
        className="flex-1 bg-transparent border-none h-auto px-5 py-3 text-base placeholder:text-muted-foreground focus-visible:ring-0"
      />
      <motion.button
        type="submit"
        disabled={state !== "idle"}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className="bg-foreground text-background rounded-full px-8 py-3 text-sm font-semibold tracking-[2px] shrink-0 disabled:opacity-60"
      >
        {state === "sending" ? "…" : "NOTIFY ME"}
      </motion.button>
    </form>
  );
};

export default WaitlistForm;
