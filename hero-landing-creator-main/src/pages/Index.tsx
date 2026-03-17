import { motion } from "framer-motion";
import AuditTerminal from "@/components/AuditTerminal";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <nav className="container flex items-center justify-between py-6">
        <span className="font-mono text-xs uppercase tracking-widest text-accent">
          Axiom
        </span>
        <div className="flex items-center gap-6">
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Docs</a>
          <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Pricing</a>
          <motion.button
            whileHover={{ scale: 0.98 }}
            whileTap={{ scale: 0.96 }}
            className="h-9 px-5 bg-secondary text-secondary-foreground text-sm font-medium rounded-sm transition-colors hover:bg-muted"
          >
            Sign In
          </motion.button>
        </div>
      </nav>

      {/* Hero */}
      <section className="container py-[15vh]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Left: Headline */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent mb-6 block">
                Fintech · Innovation · Entrepreneurship
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-0.04em] leading-[0.92] text-foreground">
                Yelle
                <br />
                Milcka
                <br />
                Orlane.
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease }}
              className="text-base md:text-lg leading-relaxed text-muted-foreground max-w-lg"
            >
              Fintech entrepreneur building the next generation of
              financial technology solutions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35, ease }}
              className="flex items-center gap-4"
            >
              <motion.button
                whileHover={{ scale: 0.98 }}
                whileTap={{ scale: 0.96 }}
                className="h-11 px-6 bg-primary text-primary-foreground font-medium rounded-sm transition-colors hover:bg-foreground/90"
              >
                View My Projects
              </motion.button>
            </motion.div>
          </div>

          {/* Right: Terminal */}
          <motion.div
            className="lg:col-span-5 xl:col-span-4"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease }}
          >
            <AuditTerminal />
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
