import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/registry/sector23/ui/accordion";

const questions = [
  {
    question: "How is this different from an npm component library?",
    answer:
      "The shadcn CLI copies each component's source into your project instead of adding a package to import from. You can read it, change it, and review it like the rest of your code. The tradeoff is that updates are yours to pull in when you want them.",
  },
  {
    question: "What does my project need?",
    answer:
      "React and Tailwind CSS v4. The components also use Base UI, tailwind-variants, and Lucide for icons.",
  },
  {
    question: "Why Base UI?",
    answer:
      "Base UI provides unstyled parts with keyboard navigation, focus management, and ARIA attributes already handled. Sector23 keeps its part names and props, so the Base UI docs apply to these components too.",
  },
  {
    question: "How do I change the way a component looks?",
    answer:
      "Pass a className for a one-off change, and conflicting Tailwind classes resolve in your favor. For a change everywhere, edit the component's .styles.ts file, where its tailwind-variants slots, variants, and sizes are defined.",
  },
  {
    question: "Does it support dark mode and custom themes?",
    answer:
      "Yes. Colors come from CSS variables that follow the shadcn naming, such as --primary and --border, with a second set of values under the .dark class. Change the variables and every component follows.",
  },
];

export function Faq() {
  return (
    <section aria-labelledby="faq-heading" className="border-t border-border">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:px-8 lg:py-24">
        <h2
          id="faq-heading"
          data-reveal=""
          className="font-serif text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
        >
          Questions before you install
        </h2>
        <Accordion defaultValue={[0]}>
          {questions.map(({ question, answer }, index) => (
            <AccordionItem
              key={question}
              value={index}
              data-reveal=""
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <AccordionHeader>
                <AccordionTrigger className="py-4 *:data-[slot=accordion-trigger-content]:text-base">
                  {question}
                </AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel className="text-base">
                <p className="max-w-[65ch] pb-3 leading-relaxed text-pretty">{answer}</p>
              </AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
