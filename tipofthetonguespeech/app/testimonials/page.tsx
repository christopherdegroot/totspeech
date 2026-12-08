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
    transition: {
      delay: i * 0.12,
      duration: 0.6,
      ease: 'easeOut',
    },
  }),
}

const testimonials = [
  {
    name: 'Mor Cohen-Eilig, MD, Developmental Pediatrician',
    text: `Laura has been working with our daughter, Noga, for the past four years. Since Noga was diagnosed with a mild language and learning disorder, we have never seen her show such excitement and eagerness to attend therapy sessions. Laura brings a calm, inviting presence and seems to create a kind of magic that keeps Noga engaged and wanting to continue the interaction.
Her sessions are full of creativity and fun, and she has given Noga excellent strategies that have pushed her forward in school. Beyond her skill in therapy, Laura is always available, responsive, and accommodating. We feel very lucky to have her as part of Noga’s journey — the connection she has built is truly unique.
`,
  },
  {
    name: 'Golnar Zandpour',
    text: `When our son started 1st grade, he had fewer than 20 words, and even those were difficult to understand for us as his parents, let alone anyone less familiar with him. We were incredibly worried about how he would be able to communicate and be understood and his entire future. Then we met our wonderful speech therapist, Laura, and everything began to change.
From the very first session, she created a warm, supportive, and engaging environment where our son felt comfortable, motivated, and excited to learn. Her sessions are so fun and creative that he looks forward to them all week long.
Thanks to her expertise, patience, and genuine care, his speech and confidence have improved beyond anything we could have ever imagined. Today, he speaks clearly, is able to express himself with joy, and takes pride in how far he’s come. This is because of Laura's dedication and love for her work.
We are endlessly grateful for the compassion, skill, and commitment she has shown our family. She has made a truly priceless life-changing difference in his life and for our family. We wholeheartedly recommend her to anyone seeking an exceptional speech therapist.
`,
  },
  {
    name: 'Kari & Dayne Michaud',
    text: `Our family is incredibly grateful for the support and dedication Laura has shown while working with our son. From the very beginning, Laura built a warm and trusting relationship with him, creating an environment where he feels both understood and motivated to learn.
Her sessions are engaging, patient, and thoughtfully adapted to meet his unique needs. We’ve seen so much growth in his communication skills, confidence, and ability to stay focused which has also carried over into school and daily life.

What truly sets Laura apart is her ability to combine professional expertise with genuine care and encouragement. She not only helps our son succeed but also helps us as parents with strategies we can use at home.

We couldn’t be more thankful for the difference she has made in our son’s speech journey.

` }
]

export default function Testimonials() {
  return (
    <main className="flex flex-col items-center overflow-hidden">
      <Header />

      {/* HERO */}
      <section className="w-full py-28 px-6 bg-white text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          What Families Say
        </motion.h1>

        <p className="max-w-2xl mx-auto text-gray-700 text-lg leading-8">
          Every story matters. Here’s what families have shared about their
          experience with Tip of the Tongue Speech & Language Therapy.
        </p>
      </section>

      <ColoredLine />

      {/* TESTIMONIAL GRID */}
      <section className="w-full py-32 px-6 bg-[#FFF9F5] relative">
        
        {/* SOFT BACKGROUND SHAPES */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 left-1/2 w-[600px] h-[600px] bg-gray-200 rounded-full blur-3xl opacity-40 -translate-x-1/2" />
          <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-gray-300 rounded-full blur-3xl opacity-30" />
        </div>

        <div className="relative max-w-7xl mx-auto columns-1 md:columns-2 gap-8 space-y-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className={`
                bg-white rounded-2xl border border-gray-200 p-8 md:p-10
                shadow-sm hover:shadow-xl transition-all duration-300
                hover:-translate-y-1 break-inside-avoid
                ${i % 2 === 0 ? 'md:scale-[1.02]' : 'md:scale-[0.98]'}
              `}
            >
              <p className="text-gray-700 text-lg leading-8 italic mb-8">
                “{t.text}”
              </p>

              <div className="flex justify-between items-center">

                <span className="font-semibold text-gray-900">
                  — {t.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="w-full py-28 px-6 bg-[#FFF9F5] text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to get started?
        </h2>

        <p className="text-gray-700 mb-8">
          We’d love to support your family’s journey.
        </p>

        <a
          href="/contact"
          className="inline-block bg-[#f6b1cb] text-black px-8 py-3 rounded-full hover:bg-[#ee94b6] transition"
        >
          Contact Us
        </a>
      </section>

      <Footer />
    </main>
  )
}