'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PageHeader from '@/components/PageHeader'
import ColoredLine from '@/components/ColoredLine'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6 },
  }),
}

const link = 'text-blue-600 hover:text-blue-800 underline'

const faqs: { question: string; answer: React.ReactNode[] }[] = [
  {
    question: 'When should I seek speech-language therapy?',
    answer: [
      'You may have heard that early intervention is important—and for good reason. Identifying and addressing speech and language concerns as early as possible allows children to receive the support they need during key stages of development, giving them the best opportunity for positive long-term outcomes. The longer concerns go unaddressed, the more difficult it may be for your child to develop age-appropriate skills.',
      'If you’re concerned about your child’s speech, language, or communication, it’s best not to wait and see. An assessment can provide reassurance if development is on track or identify whether support would be beneficial.',
    ],
  },
  {
    question: 'Where are sessions held?',
    answer: [
      <>
        Sessions are held in the comfort of your home. We currently have speech-language pathologists servicing Vancouver, Burnaby, Maple Ridge, Pitt Meadows, Port Coquitlam, Coquitlam, and areas of Surrey. Please{' '}
        <a href="mailto:laura@tipofthetonguespeech.ca" className={link}>email</a>{' '}
        to inquire whether a speech-language pathologist is available in your area.
      </>,
    ],
  },
  {
    question: 'How do I pay for sessions?',
    answer: [
      'Payment can be made via e-transfer or credit card on the Jane app.',
      'Private speech-language pathology services are not covered by MSP.',
      'If you have extended health insurance, you may have coverage for SLP services. Unfortunately, we are unable to bill directly to insurance companies at this time. You can claim your payment receipts with your insurance provider to receive reimbursement in accordance with your plan’s allotted coverage.',
      'If you have been approved for external funding such as Autism funding or At-Home Program funding, we can direct bill these programs. Please inform us of your funding source so that we can submit any necessary paperwork before beginning therapy.',
      <>
        For additional funding options, please see our{' '}
        <Link href="/funding" className={link}>funding page</Link>.
      </>,
    ],
  },
  {
    question: 'What is your cancellation policy?',
    answer: [
      'Your appointment time is reserved just for you. A late cancellation or missed visit leaves a hole in the therapist’s day that could have been filled by another client. As such, we require 24 hours’ notice for any cancellations or changes to your appointment.',
      'Clients who provide less than 24 hours’ notice will be charged a cancellation fee of $50. Clients who provide less than 4 hours’ notice or miss their appointment will be charged the full session rate.',
    ],
  },
  {
    question: 'Do I need a referral from a doctor?',
    answer: [
      'No! If you have concerns about speech and language skills, you can self-refer by contacting a speech-language pathologist directly.',
    ],
  },
  {
    question: 'How much therapy will my child need?',
    answer: [
      'Recommendations for the frequency and length of therapy will depend on your child’s individual needs, rate of progress, and consistency of home practice you are able to provide between therapy sessions. Some children benefit from weekly or twice-weekly sessions, while others may attend biweekly or participate in a short, intensive block of therapy.',
      'Your speech-language pathologist will work with you to recommend a treatment plan that best supports your child’s communication goals.',
    ],
  },
]

export default function FAQs() {
  return (
    <main className="flex flex-col items-center">
      <Header />

      <PageHeader page="faqs" title="FAQs" />

      <ColoredLine />

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="w-full py-16 px-6 bg-[#FFF9F5]"
      >
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <details
              key={faq.question}
              open={i === 0}
              className="group rounded-2xl border border-gray-200 bg-white shadow-sm open:border-[#f6b1cb] open:shadow-md transition"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 md:p-6 text-xl md:text-2xl font-bold text-gray-900 hover:bg-[#f6b1cb]/20 group-open:bg-[#f6b1cb]/30 group-open:rounded-b-none [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f6b1cb] text-gray-900 transition-transform duration-300 group-open:rotate-180"
                  aria-hidden="true"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </span>
              </summary>

              <div className="space-y-4 px-5 pb-6 pt-4 md:px-6 text-gray-700 text-lg leading-8">
                {faq.answer.map((para, j) => (
                  <p key={j}>{para}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </motion.section>

      <section className="w-full bg-white py-12 px-6 text-center">
        <Link
          href="/contact"
          className="inline-block bg-[#f6b1cb] text-black font-semibold px-8 py-3 rounded-full hover:bg-[#ee94b6] transition"
        >
          Contact Us
        </Link>
      </section>

      <Footer />
    </main>
  )
}
