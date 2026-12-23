const Section = ({ id, title, children }) => (
  <section id={id} className="scroll-mt-4 pt-20">
    <h2 className="wide mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
    {children}
  </section>
);

export default Section;
