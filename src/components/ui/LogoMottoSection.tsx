import { motion } from "framer-motion";
import { useThemedLogo } from "@/hooks/useThemedLogo";

const LogoMottoSection = () => {
  const logo = useThemedLogo();
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-card p-12 text-center max-w-2xl mx-auto relative"
        >
          <img src={logo} alt="SlythZ Logo" className="w-24 h-24 mx-auto mb-6 object-contain" />
          <motion.h2
            className="font-display text-3xl font-bold mb-4"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Know and Visualize the Future
          </motion.h2>
          <motion.p
            className="text-foreground/60"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            Our motto drives everything we do – helping you see and build
            tomorrow's possibilities today.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default LogoMottoSection;
