import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';

// Import the markdown content directly

const aboutContent = `I'm Elizabeth Nguyen, a former Ferrari Master Technician turned automotive interior restoration specialist. With a background in Ferrari and other high-end automotive brands, I specialize in restoring and preserving the interiors of exotic and luxury vehicles, including Ferrari, Lamborghini, Maserati, Porsche, and other collectible automobiles.

**What I Do**
- **Sticky Trim Restoration:** Remove deteriorated soft-touch coatings and restore factory-like finishes.
- **Leather Restoration & Repair:** Repair cracks, scuffs, fading, and wear on seats, dashboards, door panels, and other leather surfaces.
- **Vinyl & Plastic Restoration:** Repair and refinish damaged, worn, or discolored interior components.
- **Stencil Recreation:** Recreate worn or missing symbols, lettering, and factory-style iconography.
- **Mobile & Mail-In Services:** Convenient mobile appointments and nationwide mail-in restoration services.

My goal is simple: to preserve the originality of your vehicle's interior through careful craftsmanship, attention to detail, and lasting results.`;


const About = () => {
  return (
    <section id="about" className="py-20 bg-brand-surface">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-brand-text mb-4">
            About Le Reserve Motorworks
          </h2>
          <div className="w-24 h-1 bg-brand-accent mx-auto"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-brand-bg rounded-2xl p-8 md:p-12 shadow-2xl"
        >
          <div className="prose prose-lg prose-invert max-w-none">
            <ReactMarkdown
              components={{
                h1: ({ children }) => (
                  <h1 className="text-2xl md:text-3xl font-bold text-brand-text mb-6">
                    {children}
                  </h1>
                ),
                p: ({ children }) => (
                  <p className="text-brand-text/90 leading-relaxed mb-6 text-lg">
                    {children}
                  </p>
                ),
                strong: ({ children }) => (
                  <strong className="text-brand-accent font-semibold">
                    {children}
                  </strong>
                ),
                ul: ({ children }) => (
                  <ul className="space-y-3 mb-6 text-brand-text/90">
                    {children}
                  </ul>
                ),
                li: ({ children }) => (
                  <li className="flex items-start">
                    <span className="text-brand-accent mr-3 mt-1">•</span>
                    <span className="text-lg">{children}</span>
                  </li>
                ),
              }}
            >
              {aboutContent}
            </ReactMarkdown>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default About;
