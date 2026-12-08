'use client'

import { motion } from 'framer-motion'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ColoredLine from '@/components/ColoredLine'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6 },
  }),
}

export default function Services() {
  return (
    <main className="flex flex-col items-center">
      <Header />

      {/* PAGE INTRO */}
      <section className="w-full py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Our Services
          </h1>

          <p className="text-gray-700 text-lg leading-8">
            We provide individualized speech and language therapy tailored to
            each child’s unique strengths, needs, and goals.
          </p>
        </div>
      </section>

      <ColoredLine />

      {/* TEXT BLOCK 1 */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="w-full py-24 px-6 bg-[#FFF9F5]"
      >
        <div className="max-w-4xl mx-auto space-y-6 text-gray-700 text-lg leading-8">
          <h2 className="text-3xl font-bold text-gray-900">
            We have team members specializing in the following areas:
          </h2>

          <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Articulation and Speech Sound Disorders</li>
            <li>Childhood Apraxia of Speech</li>
            <li>Receptive and Expressive Language Delays and Disorders</li>
            <li>Early Communication and Language Development</li>
            <li>Social Communication Skills</li>
            <li>Augmentative &amp; Alternative Communication (AAC)</li>
            <li>Fluency (Stuttering)</li>
            <li>Literacy Skills</li>
            <li>Word-Finding Difficulties</li>
            <li>Orofacial Myofunctional Therapy</li>
            <li>Voice &amp; Resonance</li>
            <li>Feeding</li>
            <li>Selective Mutism</li>
          </ul>
        </div>
      </motion.section>

      {/* TEXT BLOCK 2 */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="w-full py-24 px-6 bg-white"
      >
        <div className="max-w-4xl mx-auto space-y-6 text-gray-700 text-lg leading-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Therapy
          </h2>
          <p>
            Therapy sessions are evidence-based and built to help your child or teen succeed! All sessions are individualized to the client’s needs, and are focused on developing a trusting relationship between client and therapist. We believe in helping our clients achieve their therapy goals through empowerment, trust, and fun! 
Therapy sessions are typically provided on a weekly basis but may also occur more or less frequently as needed (biweekly, or monthly in some cases).
          </p>
        </div>
      </motion.section>

      {/* TEXT BLOCK 3 */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="w-full py-24 px-6 bg-[#FFF9F5]"
      >
        <div className="max-w-4xl mx-auto space-y-6 text-gray-700 text-lg leading-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Assessment
          </h2>
          <p>
          Assessment is available upon request for families looking to acquire a comprehensive report of their child or teen’s current speech and/or language skills. The report will contain clinician observations and assessment results, as well as strategies, recommendations, and a set of goals for moving forward in therapy, if indicated.
          </p>
        </div>
      </motion.section>

      <Footer />
    </main>
  )
}