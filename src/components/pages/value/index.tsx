import { motion } from "framer-motion";

// Define different variants for each card
const leftVariant = {
  hidden: { opacity: 0, x: -100 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8 } }
};

const bottomVariant = {
  hidden: { opacity: 0, y: 100 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

const rightVariant = {
  hidden: { opacity: 0, x: 100 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8 } }
};

const Value = () => {
  return (
    <div className="w-[100%] flex items-center justify-center bg-[#0B1118] px-[80px] py-[100px] max-[650px]:w-[100%] max-[650px]:px-[16px]">
      <div className="w-[100%] max-w-[1200px]">
        <header className="p-6">
          <div className="container mx-auto text-center">
            <p className="text-[12px] uppercase tracking-[0.35em] text-[#7F8B99]">Company Value</p>
            <p className="text-4xl mt-3 text-[#F7F3EA] font-semibold">Built on clarity and discipline</p>
            <p className="text-sm mt-2 text-[#9DB0C3]">
              We focus on focused markets, transparent plans, and consistent execution.
            </p>
          </div>
        </header>

        <section className="container mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {/* Vision: Slide in from the left */}
            <motion.div
              className="bg-[#111A23] border border-[#263342] p-6 rounded-[16px] shadow-[0_16px_40px_rgba(0,0,0,0.25)]"
              variants={leftVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-semibold mb-4 text-center text-[#F7F3EA]">Vision</h3>
              <p className="text-[#9DB0C3]">
                In a fast-moving and increasingly complex global economy, our
                success depends on how faithfully we adhere to our core
                principles: delivering exceptional client service and acting
                with integrity.
              </p>
            </motion.div>

            {/* Mission: Slide in from the bottom */}
            <motion.div
              className="bg-[#111A23] border border-[#263342] p-6 rounded-[16px] shadow-[0_16px_40px_rgba(0,0,0,0.25)]"
              variants={bottomVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-semibold mb-4 text-center text-[#F7F3EA]">Mission</h3>
              <p className="text-[#9DB0C3]">
                Our mission is to generate world-class investment returns over
                the long term. We aspire to do so in a way that makes our
                partners and portfolio companies proud, as we build a unique,
                global company.
              </p>
            </motion.div>

            {/* Guarantee: Slide in from the upper right */}
            <motion.div
              className="bg-[#111A23] border border-[#263342] p-6 rounded-[16px] shadow-[0_16px_40px_rgba(0,0,0,0.25)]"
              variants={rightVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-semibold mb-4 text-center text-[#F7F3EA]">Guarantee</h3>
              <p className="text-[#9DB0C3]">
                We are here because we are passionate about open, transparent
                markets and aim to be a major driving force in widespread
                adoption. We are the first and the best in investment
                management.
              </p>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Value;
