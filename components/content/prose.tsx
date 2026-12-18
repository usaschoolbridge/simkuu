import type { BlogBlock } from "@/lib/blog-posts";

/** Shared server-rendered block renderer for blog posts, KB guides and landing pages. */
export type ContentBlock = BlogBlock;

export function ProseBlock({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "h2":
      return <h2 className="font-display text-2xl md:text-3xl font-bold text-black mt-12 mb-4">{block.text}</h2>;
    case "h3":
      return <h3 className="font-display text-xl font-bold text-black mt-8 mb-3">{block.text}</h3>;
    case "ul":
      return (
        <ul className="list-disc pl-6 space-y-2 mb-6 text-black/70 leading-relaxed">
          {block.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      );
    case "ol":
      return (
        <ol className="list-decimal pl-6 space-y-2 mb-6 text-black/70 leading-relaxed">
          {block.items.map((item) => <li key={item}>{item}</li>)}
        </ol>
      );
    default:
      return <p className="text-black/70 leading-relaxed mb-5">{block.text}</p>;
  }
}

export function Prose({ blocks }: { blocks: ContentBlock[] }) {
  return <>{blocks.map((block, i) => <ProseBlock key={i} block={block} />)}</>;
}

/** Visible FAQ list (pair with faqSchema JSON-LD). Uses <details> so answers are in the HTML. */
export function FaqList({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <div className="divide-y divide-black/[0.06] rounded-2xl border border-black/[0.06] bg-white">
      {faqs.map((f) => (
        <details key={f.question} className="group p-5">
          <summary className="cursor-pointer list-none font-semibold text-black flex items-center justify-between gap-4">
            {f.question}
            <span className="text-black/30 group-open:rotate-45 transition-transform text-xl leading-none">+</span>
          </summary>
          <p className="mt-3 text-black/65 leading-relaxed">{f.answer}</p>
        </details>
      ))}
    </div>
  );
}
