'use client'

import { motion } from 'framer-motion'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ColoredLine from '@/components/ColoredLine'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

export default function Contact() {
  return (
    <main className="flex flex-col items-center">
      <Header />

      {/* HEADER */}
      <section className="w-full py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Contact Us
          </h1>

          <p className="text-gray-700 text-lg leading-8">
            We’d love to hear from you. If you have any questions, inquiries,
            or would like to book a consultation, please reach out.
          </p>

          <a
            href="mailto:laura@tipofthetonguespeech.ca"
            className="mt-8 inline-flex flex-col items-center gap-1 max-w-full rounded-2xl border-2 border-[#f6b1cb] bg-[#FFF9F5] px-8 py-5 hover:bg-[#fde8f0] transition"
          >
            <span className="text-sm font-semibold text-gray-600">Email us at</span>
            <span className="text-base sm:text-xl font-bold text-gray-900 underline underline-offset-4 break-all">
              laura@tipofthetonguespeech.ca
            </span>
          </a>
        </div>
      </section>

      <ColoredLine />

      {/* CONTACT BLOCK */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="w-full py-24 px-6 bg-[#FFF9F5]"
      >
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 p-10 md:p-14">
          
        <div className="text-gray-700 text-lg leading-8 space-y-6">
  <p>
    When contacting us, please include the following information to help us
    understand your child’s needs:
  </p>

  <div className="bg-[#FFF9F5] border border-gray-200 rounded-xl p-6">
    <ul className="list-disc pl-6 space-y-3">
      <li>Your child’s name</li>
      <li>Your child’s age</li>
      <li>Your location</li>
      <li>
        Any questions or concerns you have regarding your child’s communication
        skills, including any previous or suspected diagnoses.
      </li>
      <li>
        Any written documentation you wish to share from previous service
        providers (such as assessment reports or a list of therapy goals). This
        is encouraged so the therapist can gain a better understanding of your
        child’s needs before the initial session.
      </li>
    </ul>
  </div>

  <p>
    Thank you for reaching out. We look forward to meeting you and your child!
  </p>
</div>

          <div className="mt-10 border-t border-gray-200 pt-8 text-center">
            <a
              href="mailto:laura@tipofthetonguespeech.ca"
              className="inline-block bg-[#f6b1cb] text-black font-semibold px-8 py-3 rounded-full hover:bg-[#ee94b6] transition"
            >
              Email Us
            </a>
            <p className="mt-4 text-gray-600">
              or write to{' '}
              <a
                href="mailto:laura@tipofthetonguespeech.ca"
                className="font-medium text-gray-900 underline underline-offset-4 break-all"
              >
                laura@tipofthetonguespeech.ca
              </a>
            </p>
          </div>

        </div>
      </motion.section>

      <Footer />
    </main>
  )
}