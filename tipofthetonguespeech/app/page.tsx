'use client'

import Image from 'next/image'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ColoredLine from '@/components/ColoredLine'
import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6 },
  }),
}

export default function Home() {
  return (
    <main className='flex flex-col items-center justify-center bg-[#FFF9F5]'>
      {/* Header Component */}
      <Header />

      {/* Hero Section */}
      <section className='relative w-full h-[80vh]'>
        <Image
          src='/header_3.jpg'
          alt='Hero Banner'
          fill
          className='object-cover object-[50%_25%]'
          priority  
        />
        <div className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end justify-center pb-[12vh] md:pb-[17vh]'>
          <div className='flex flex-col items-center px-4 text-center'>
            <motion.h1
              initial='hidden'
              animate='visible'
              variants={fadeUp}
              className='text-white text-4xl md:text-6xl !leading-tight font-bold [text-shadow:0_2px_12px_rgb(0_0_0/0.8)]'
            >
              Tip of the Tongue Speech & Language Therapy
            </motion.h1>

            <motion.div
              initial='hidden'
              animate='visible'
              custom={2.5}
              variants={fadeUp}
              className='mt-6 flex flex-col items-center'
            >
              <span className='h-1 w-16 rounded-full bg-[#f6b1cb]' aria-hidden='true' />
              <p className='mt-5 max-w-3xl text-white text-xl md:text-3xl font-medium !leading-snug [text-shadow:0_2px_12px_rgb(0_0_0/0.8)]'>
                In-home speech & language therapy services across areas of Metro Vancouver
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content Block 1 */}
<motion.section
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={fadeUp}
  className="max-w-7xl w-full my-24 px-6"
>
  <div className="bg-[#AFC7A5] rounded-2xl p-8 md:p-12 grid md:grid-cols-2 gap-12 items-center">
    <div className="flex flex-col justify-center">
      <h2 className="text-3xl font-bold mb-6">
        What we do
      </h2>

      <div className="space-y-6 text-gray-700 text-lg leading-8 mb-10">
        <p>
          <strong className="text-gray-900">We come to you!</strong>{' '}
          Tip of the Tongue Speech & Language Therapy is a private practice
          providing speech and language therapy to children in the comfort of
          their own home.
        </p>

        <p>
          We provide evidence-based speech-language therapy rooted in
          encouragement and trust.
        </p>

        <p>
          We provide services across Greater Vancouver and areas of the Fraser
          Valley. We currently have availability in Vancouver, Burnaby, Maple Ridge,
          Pitt Meadows, Port Coquitlam, Coquitlam, and areas of Surrey.
        </p>
      </div>

      <div className="flex flex-wrap gap-4">
        <a
          href="/contact"
          className="inline-block bg-[#f6b1cb] text-black font-semibold px-6 py-3 rounded-full hover:bg-[#ee94b6] transition"
        >
          Get in Touch
        </a>
        <a
          href="/services"
          className="inline-block bg-white text-gray-900 px-6 py-3 rounded-full hover:bg-gray-100 transition"
        >
          Read more about our services
        </a>
      </div>
    </div>

    <div className="relative w-full aspect-[4/3]">
      <Image
        src="/what-we-do.jpg"
        alt="Services"
        fill
        className="object-cover rounded-xl shadow-md"
      />
    </div>
  </div>
</motion.section>


     <ColoredLine />  
      {/* Content Block 2 */}
      <motion.section
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={fadeUp}
  className="max-w-7xl w-full mb-24 px-6"
>
  <div className="bg-[#AFC7A5] rounded-2xl p-8 md:p-12 grid md:grid-cols-2 gap-12 items-center">
    <div className="relative w-full aspect-[4/3] order-1 md:order-2">
      <Image
        src="/laura_banner.webp"
        alt="Our Team"
        fill
        className="object-cover rounded-xl shadow-md"
      />
    </div>

    <div className="order-2 md:order-1 flex flex-col justify-center">
      <h2 className="text-3xl font-bold mb-6">
        Who we are
      </h2>

      <p className="text-gray-700 leading-8 text-lg mb-10">
        Our team is committed to providing a warm and supportive environment
        in which your child can feel empowered to develop their skills and
        grow their self-confidence. We believe that meaningful change is
        achieved through connection, trust, and play.
      </p>

      <a
        href="/team"
        className="inline-block w-fit bg-[#f6b1cb] text-black px-6 py-3 rounded-full hover:bg-[#ee94b6] transition"
      >
        Read more about our team
      </a>
    </div>
  </div>
</motion.section>

<p className="text-gray-700 leading-relaxed">

     
      </p>

      {/* Testimonials */}
      <section className='bg-[#E8DDF5] w-full py-20 px-6'>
        <div className='max-w-7xl mx-auto'>
          <h2 className='text-3xl font-bold text-center mb-12'>What Our Families Say</h2>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            
             <motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={fadeUp}
  className="bg-[#FFF9F5] rounded-xl p-6 shadow-md flex flex-col h-full"
>
  <p className="text-gray-700 italic leading-7 mb-8">
    “Laura has been working with our daughter, Noga, for the past four years.
    Since Noga was diagnosed with a mild language and learning disorder, we
    have never seen her show such excitement and eagerness to attend therapy
    sessions. Laura helped us achieve our goals faster than we imagined.
    Incredibly professional and...”
  </p>

  <div className="mt-auto flex justify-end">
    <a
      href="/testimonials"
      className="inline-block bg-[#f6b1cb] text-black px-5 py-2 rounded-full hover:bg-[#ee94b6] transition"
    >
      Read more
    </a>
  </div>
</motion.div><motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={fadeUp}
  className="bg-[#FFF9F5] rounded-xl p-6 shadow-md flex flex-col h-full"
>
  <p className="text-gray-700 italic leading-7 mb-8">
    “When our son started 1st grade, he had fewer than 20 words, and even those were difficult to understand for us as his parents, let alone anyone less familiar with him. We were incredibly worried about how he would be able to communicate and be understood and his entire future. Then we met our wonderful speech therapist, Laura, and everything began to change...”
  </p>

  <div className="mt-auto flex justify-end">
    <a
      href="/testimonials"
      className="inline-block bg-[#f6b1cb] text-black px-5 py-2 rounded-full hover:bg-[#ee94b6] transition"
    >
      Read more
    </a>
  </div>
</motion.div><motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  variants={fadeUp}
  className="bg-[#FFF9F5] rounded-xl p-6 shadow-md flex flex-col h-full"
>
  <p className="text-gray-700 italic leading-7 mb-8">
    “Our family is incredibly grateful for the support and dedication Laura has shown while working with our son. From the very beginning, Laura built a warm and trusting relationship with him, creating an environment where he feels both understood and motivated to learn. 

Her sessions are engaging, patient, and thoughtfully adapted to meet his unique needs...”
  </p>
  <div className="mt-auto flex justify-end">
    <a
      href="/testimonials"
      className="inline-block bg-[#f6b1cb] text-black px-5 py-2 rounded-full hover:bg-[#ee94b6] transition"
    >
      Read more
    </a>
  </div>
</motion.div>
                
            
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <motion.section
        initial='hidden'
        whileInView='visible'
        viewport={{ once: true }}
        variants={fadeUp}
        className='py-20 px-6 text-center bg-[#FFF9F5] w-full'
      >
        <h2 className='text-3xl font-bold mb-4'>Ready to get started?</h2>
        <p className='mb-6 text-gray-600'>
          If you have concerns about your child or teen’s speech and/or language development, <br></br>contact us today for an initial assessment with a friendly and caring registered speech-language pathologist. 
        </p>
        <a
          href='/contact'
          className='bg-[#f6b1cb] text-black px-6 py-3 rounded-full hover:bg-[#ee94b6] transition'
        >
          Get in Touch
        </a>
      </motion.section>

      <Footer />
    </main>
  )
}
