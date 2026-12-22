interface SectorMarkProps {
  className?: string;
}

/*
 * This is a keyframe animation because next-themes' `disableTransitionOnChange` sets
 * `transition: none` on every element during page load, which would cut a transition short.
 */
const half = "motion-safe:animate-[sector-slide_1s_cubic-bezier(0,0,0.2,1)]";

/** The logo mark. On load its two halves slide together along the cut between them. */
export function SectorMark({ className }: SectorMarkProps) {
  return (
    <svg viewBox="5.5 4 21 24" fill="currentColor" aria-hidden="true" className={className}>
      <path
        className={`${half} [--slide-from:5px_-3.1px]`}
        d="M22.1093 7.7343C21.3611 6.72128 20.4129 5.87265 19.3234 5.24098C18.2339 4.60931 17.0264 4.20804 15.7755 4.06204C14.5246 3.91603 13.2571 4.0284 12.0514 4.39217C10.8457 4.75595 9.72754 5.36339 8.76615 6.17687C7.80477 6.99035 7.02063 7.99254 6.46231 9.12139C5.90399 10.2502 5.58338 11.4817 5.52033 12.7395C5.45728 13.9973 5.65313 15.2546 6.09576 16.4336C6.53839 17.6126 7.21836 18.6882 8.09358 19.5938L18.5155 13.125H13.4843L22.1093 7.7343Z"
      />
      <path
        className={`${half} [--slide-from:-5px_3.1px]`}
        d="M9.89062 24.2657C10.6388 25.2787 11.587 26.1274 12.6765 26.759C13.766 27.3907 14.9736 27.792 16.2245 27.938C17.4754 28.084 18.7429 27.9716 19.9486 27.6078C21.1543 27.2441 22.2724 26.6366 23.2338 25.8231C24.1952 25.0097 24.9793 24.0075 25.5376 22.8786C26.096 21.7498 26.4166 20.5183 26.4796 19.2605C26.5427 18.0027 26.3468 16.7454 25.9042 15.5664C25.4616 14.3874 24.7816 13.3118 23.9064 12.4062L13.4844 18.875H18.5157L9.89062 24.2657Z"
      />
    </svg>
  );
}
