import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiArrowRight } from 'react-icons/hi';
import { IoCheckmark } from 'react-icons/io5';

const trustItems = [
  'Quality Construction',
  'On-Time Delivery',
  'Trusted Engineers',
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: i * 0.12 },
  }),
};

function ArchGrid() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {[...Array(12)].map((_, i) => (
        <div
          key={`h${i}`}
          className="absolute left-0 right-0 h-px bg-gold/[0.025]"
          style={{ top: `${(i + 1) * 8}%` }}
        />
      ))}
      {[...Array(16)].map((_, i) => (
        <div
          key={`v${i}`}
          className="absolute top-0 bottom-0 w-px bg-gold/[0.025]"
          style={{ left: `${(i + 1) * 6.25}%` }}
        />
      ))}
      <div className="absolute top-16 left-16 w-20 h-20 border border-gold/[0.04] rounded-sm rotate-45" />
      <div className="absolute bottom-20 right-20 w-14 h-14 border border-gold/[0.04] rounded-sm rotate-12" />
    </div>
  );
}

export default function Hero() {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section
      id="home"
      ref={ref}
      className="relative min-h-screen flex items-center bg-white overflow-hidden"
    >
      <ArchGrid />

      <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-l from-offwhite/40 via-transparent to-transparent pointer-events-none" />

      <div className="relative container-site w-full pt-[112px] pb-20 lg:pt-[104px] lg:pb-0">
        <div className="grid lg:grid-cols-[45%_55%] gap-10 lg:gap-16 items-center min-h-[calc(100vh-200px)]">

          {/* ─── LEFT COLUMN ─── */}
          <div className="max-w-[620px]">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={0}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-gold/20 bg-gold/[0.04] mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green" />
              </span>
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-gold">
                ISO 9001:2015 Certified
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={1}
              className="font-[family-name:var(--font-display)] text-[clamp(2.8rem,5vw,4.5rem)] leading-[1.05] font-bold text-text mb-7"
            >
              Design & Build
              <br />
              For A{' '}
              <span className="relative inline-block">
                <span className="text-gold">Better World</span>
                <svg
                  className="absolute -bottom-1.5 left-0 w-full"
                  viewBox="0 0 200 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 6C30 2 70 2 100 4.5S170 7 198 3"
                    stroke="#C49A2C"
                    strokeWidth="2"
                    strokeLinecap="round"
                    opacity="0.35"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={2}
              className="text-text-light text-[16px] leading-[1.8] mb-9 max-w-[600px]"
            >
              Swathi Infrastructure delivers premium residential, commercial and
              infrastructure construction with engineering excellence, quality
              craftsmanship and timely delivery.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={3}
              className="flex flex-wrap items-center gap-5 mb-7"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-2.5 px-8 py-4 bg-gold text-white text-[14px] font-semibold rounded-md transition-all duration-300 hover:shadow-[0_8px_30px_-4px_rgba(196,154,44,0.4)]"
              >
                Explore Projects
                <HiArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-2.5 px-8 py-4 border border-text/15 text-text text-[14px] font-semibold rounded-md hover:border-gold/40 hover:text-gold transition-all duration-300"
              >
                Book Consultation
              </motion.a>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              custom={4}
              className="flex flex-wrap items-center gap-x-8 gap-y-3"
            >
              {trustItems.map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <span className="flex items-center justify-center w-[18px] h-[18px] rounded-full bg-green/10">
                    <IoCheckmark className="w-3 h-3 text-green" strokeWidth={3} />
                  </span>
                  <span className="text-[13px] font-medium text-text-muted">{item}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ─── RIGHT COLUMN ─── */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            custom={2}
            className="relative lg:ml-auto w-full max-w-[600px]"
          >
            <div className="absolute -top-6 -right-6 w-full h-full border-2 border-gold/[0.08] rounded-[28px]" />
            <div className="absolute -bottom-5 -left-5 w-36 h-36 bg-gold/[0.05] rounded-3xl -z-10" />

            <div className="relative rounded-[24px] overflow-hidden shadow-[0_25px_80px_-15px_rgba(0,0,0,0.12)]">
              <motion.img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=85&auto=format&fit=crop"
                alt="Modern luxury villa by Swathi Infrastructure"
                className="w-full aspect-[4/3.2] object-cover"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/8 via-transparent to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="absolute -bottom-6 -left-4 lg:-left-10 bg-white rounded-xl shadow-[0_10px_40px_-8px_rgba(0,0,0,0.1)] px-5 py-3.5 border border-border/50"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 text-gold" fill="currentColor">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                  </svg>
                </div>
                <div>
                  <div className="text-[13px] font-bold text-text">20+ Years</div>
                  <div className="text-[11px] text-text-muted">Trusted Excellence</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
