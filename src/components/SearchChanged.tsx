import { motion } from "framer-motion";
import { fadeUp } from "@/lib/motion";
import iconChatgpt from "@/assets/icon-chatgpt.png";
import iconPerplexity from "@/assets/icon-perplexity.png";
import iconGoogle from "@/assets/icon-google.png";

const PLATFORMS = [
  {
    icon: iconChatgpt,
    name: "ChatGPT",
    description:
      "Millions ask ChatGPT for recommendations every day. Your content is either part of the answer — or invisible.",
  },
  {
    icon: iconPerplexity,
    name: "Perplexity",
    description:
      "Answer engines cite the sources they trust. Depth and clarity decide who gets referenced, not ad budgets.",
  },
  {
    icon: iconGoogle,
    name: "Google AI",
    description:
      "AI Overviews answer before anyone clicks. Being the source behind the answer is the new first position.",
  },
];

const SearchChanged = () => {
  return (
    <section className="pt-52 md:pt-64 pb-6 md:pb-9 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          {...fadeUp(0)}
          className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-2px]"
        >
          Search has{" "}
          <span className="font-serif italic font-normal">changed.</span>
          <br />
          Have you?
        </motion.h2>

        <motion.p
          {...fadeUp(0.1)}
          className="text-muted-foreground text-lg max-w-2xl mx-auto mt-6 mb-24"
        >
          People no longer scroll through ten blue links. They ask, and they
          get one answer. The question is whether your ideas are in it.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-12 md:gap-8 mb-20">
          {PLATFORMS.map((platform, i) => (
            <motion.div
              key={platform.name}
              {...fadeUp(0.15 + i * 0.1)}
              className="flex flex-col items-center"
            >
              <img
                src={platform.icon}
                alt={`${platform.name} icon`}
                width={200}
                height={200}
                className="w-[200px] h-[200px] object-contain mb-6"
              />
              <h3 className="font-semibold text-base mb-2">{platform.name}</h3>
              <p className="text-muted-foreground text-sm max-w-xs">
                {platform.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          {...fadeUp(0.2)}
          className="text-muted-foreground text-sm text-center"
        >
          If you don't answer the questions, someone else will.
        </motion.p>
      </div>
    </section>
  );
};

export default SearchChanged;
