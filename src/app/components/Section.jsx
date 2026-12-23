const Section = ({ id, title, children }) => (
  <section
    id={id}
    className="scroll-mt-4 border-t border-neutral-200 py-12 dark:border-neutral-800"
  >
    <h2 className="mb-8 text-2xl font-semibold">{title}</h2>
    {children}
  </section>
);

export default Section;
