import { Leaf, Sparkles } from "lucide-react";

const phrases = ["BOTANICAL INGREDIENTS", "EVERYDAY RITUALS", "ROOTED IN NATURE", "THOUGHTFUL PERSONAL CARE"];

export default function BotanicalMarquee() {
  return (
    <div className="botanical-marquee" aria-label="Botanical ingredients, everyday rituals, rooted in nature">
      <div className="marquee-track" aria-hidden="true">
        {[...phrases, ...phrases].map((phrase, index) => (
          <span className="marquee-item" key={`${phrase}-${index}`}>
            {phrase} {index % 2 === 0 ? <Leaf size={13} /> : <Sparkles size={12} />}
          </span>
        ))}
      </div>
    </div>
  );
}
