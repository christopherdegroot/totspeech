'use client'

import Image from 'next/image'
import { useState } from 'react'
import { motion } from 'framer-motion'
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

const team = [
  {
    name: 'Laura de Groot',
    role: 'Founder · Speech-Language Pathologist',
    image: '/laura_home.webp',
    bio: `Hi, I’m Laura! 

I am a registered speech-language pathologist, and the founder of Tip of the Tongue Speech & Language Therapy.  

I received my Master of Science degree in Speech-Language Pathology from the University of British Columbia, and I am registered with the College of Health and Care Professionals of BC. I am also a member of Speech & Audiology Canada, as well as Speech & Hearing BC.  

I enjoy taking professional development courses to further my skills, and I have completed specialized training courses such as Introduction to PROMPT (PROMPTs for Restructuring Oral Muscular Phonetic Targets) and DTTC (Dynamic Temporal and Tactile Cueing).  

My special areas of interest include speech sound/articulation disorders, literacy skills, word-finding and language development, and stuttering. 

I have had the privilege of helping children and teens develop their speech and language skills for over 5 years, both in the school systems and private practice settings. I love meeting new families, and supporting them in developing their child’s communication skills and self-confidence. 

A bit about me: 
I love running (sometimes half-marathons) 🏃‍♀️, my 2 cats, Hugo and Meep 🐈🐈, musical theatre 🎶, and traveling ✈️. 

I am passionate about building trust with my clients through play, encouragement, and fun. My goal is for children to feel proud of themselves, to see their potential for all that they can accomplish, and to have fun in the process! 

I am currently providing speech-language therapy sessions in the Vancouver area. Let’s connect!`,
  },
  {
    name: 'Macaela MacWilliams',
    role: 'Speech-Language Pathologist',
    image: '/Picture1.jpg',
    bio: `Hi! I'm Macaela.  

I'm a registered speech-language pathologist who has been working to support childhood communication for the past seven years both in public and private practice.  

I received my Master of Science degree in Speech-Language Pathology from the University of British Columbia, and I am registered with the College of Health and Care Professionals of BC. I am also a member of Speech & Audiology Canada, as well as Speech & Hearing BC. 

I am passionate about growing my knowledge in all areas of communication. I have completed several trainings on picky eating, including the SOS approach to feeding. I have been trained on natural language acquisition in Autism Spectrum Disorder, as well as specialized courses such as DTTC (Dynamic, Temporal and Tactile Cueing).  

My special areas of interest include augmentative and alternative communication systems, early language acquisition, and speech sound and articulation disorders. I have extensive experience working with medically complex children to explore early language development and introduce communication systems.  

I love meeting new families and working alongside them to meet their family communication goals and help their children become more confident communicators.  

A bit about me: 

I love being outdoors whether on long walks or in a garden. My hobbies include baking something delicious and playing piano.  

I care deeply about connecting with the family and making all intervention centered around play and fun. My hope is that every child that I work with will move closer to reaching their potential while gaining more self-confidence through our time together.  

I am currently providing speech-language therapy sessions in Maple Ridge.`,
  },
  {
    name: 'Emily Yuan',
    role: 'Speech-Language Pathology Assistant',
    image: '/Picture2.jpg',
    bio: `Hi, I’m Emily! 

I am a speech-language pathology assistant with Tip of the Tongue and joined the team in April 2025. I enjoy taking a play-based, neurodivergent-affirming approach to my therapy sessions. My favourite part of my job is being able to connect with a diversity of people and children. 

I have my Bachelor of Arts in Psychology, minoring in Linguistics, Educational Psychology, and Learning and Developmental Disabilities, with a certificate in the Linguistics of Speech Science. I am currently in UBC’s Masters of Science in Speech-Language Pathology program, with the goal of becoming a speech-language pathologist. 

Outside of work and school, I love spending time with my cats Toad and George, and going to the movie theatre. I look forward to travelling more and enjoying nature all around the world!`,
  },
  {
    name: 'Tana Glesman',
    role: 'Speech-Language Pathologist',
    image: '/Picture3.jpg',
    bio: `Hi, I'm Tana! 

I am a registered speech-language pathologist, and I am passionate about working with children and families to help foster their communication skills in a fun and play-based way. I love creating meaningful relationships with my clients and their families. I value creating an engaging and supportive environment where children can feel confident and find success.  

I received my Master of Science degree in Speech-Language Pathology from the University of Alberta in 2019 and I am registered with the College of Health and Care Professionals of BC. I have been an SLP for 7 years and have had the privilege of supporting children in a variety of settings including daycares, preschools, at home, in the public school system, and private practice.  

My special interests include speech sound/articulation disorders, receptive and expressive language development, pre-literacy skills, and I have experience working with children who use Augmentative and Alternative Communication (AAC).  

I value life-long learning and continue taking professional development courses and attending webinars to further my knowledge and skills in different areas. Some of the courses I have completed are: DTTC (Dynamic Temporal and Tactile Cueing), Meaningful Speech (Echolalia Education Course), Neurodiversity Affirming Practice with your Autistic Clients, and the Hanen workshops It Takes Two to Talk and More than Words.  

A bit about me:  

I am a mom to three kids who keep me busy and are always looking for new adventures!  

I love the beach and being outside in nature, or snuggled up on my couch with my dog and a good book :)  

I do not like coffee and prefer iced water over anything else!`,
  },
  {
    name: 'Madison Copiak',
    role: 'Speech-Language Pathologist',
    image: '/Picture4.jpg',
    bio: `Hello! My name is Madison Copiak, and I am a registered Speech-Language Pathologist with Tip of the Tongue Speech & Language Therapy. I have a passion for empowering children and families, and I strive to create a welcoming and supportive environment for every client I work with. 

Education and Credentials 

In 2024, I earned my Master of Science degree in Educational Speech-Language Pathology from the University of Washington in Seattle, where I gained comprehensive training in assessment, intervention, and collaborative care. I am proudly registered with both the College of Health and Care Professionals of British Columbia and the American Speech-Language-Hearing Association, reflecting my commitment to professional excellence and ongoing learning. 

Professional Experience 

After spending several years in the United States, I am excited to be back in Canada, bringing with me diverse experiences and fresh perspectives. Over the past year, I have supported school-aged children in their speech and language development and collaborated closely with families and educational teams to foster growth and confidence in every child. Building strong relationships with families is a cornerstone of my practice, and I look forward to continuing this collaborative approach in the private practice setting. 

Special Interests 

My clinical interests are centered around augmentative and alternative communication (AAC) devices, literacy skills, speech sound/articulation, and language development. I am committed to staying current with best practices and innovative strategies to help children thrive in their communication journeys. 

Personal Interests 

Outside of my professional life, I enjoy exploring new activities and sports that challenge me—drawing inspiration from my background in gymnastics. I also have a love for art, travel, and spending quality time outdoors! 

Philosophy of Care 

I believe every child is unique, with their own strengths, interests, and ways of connecting with the world. By taking the time to understand each individual child, I strive to make therapy engaging, motivating, and fun. My goal is to help children discover their potential and build communication skills that enrich their daily lives. Through meaningful connections and personalized strategies, I aim to support children in achieving success both in and out of therapy.`,
  },
]

function TeamCard({ member, tint }: { member: (typeof team)[number]; tint: string }) {
  const [open, setOpen] = useState(false)
  // The preview skips short greetings and headings and runs the paragraphs together.
  const preview = member.bio
    .split('\n')
    .filter((line) => line.trim().length > 40)
    .join(' ')

  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      className={`rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8 items-center md:items-start ${tint}`}
    >
      <div className="relative w-full max-w-xs md:w-64 shrink-0 aspect-square">
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="object-cover object-top rounded-xl shadow-md"
        />
      </div>

      <div className="flex-1 w-full">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{member.name}</h2>
        <p className="mt-1 font-medium text-gray-600">{member.role}</p>

        <p
          className={`mt-4 text-gray-700 leading-7 ${
            open ? 'whitespace-pre-line' : 'line-clamp-4'
          }`}
        >
          {open ? member.bio : preview}
        </p>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="mt-5 cursor-pointer bg-[#f6b1cb] text-black px-5 py-2 rounded-full hover:bg-[#ee94b6] transition"
        >
          {open ? 'Show less' : `Read more about ${member.name.split(' ')[0]}`}
        </button>
      </div>
    </motion.article>
  )
}

export default function Team() {
  return (
    <main className="flex flex-col items-center">
      <Header />

      <PageHeader
        page="team"
        title="Our Team"
        subtitle="Our team is committed to providing a warm and supportive environment in which your child can feel empowered to develop their skills and grow their self-confidence."
      />

      <ColoredLine />

      {/* TEAM MEMBERS */}
      <section className="w-full bg-[#FFF9F5] py-16 px-6">
        <div className="max-w-4xl mx-auto space-y-8">
          {team.map((member, i) => (
            <TeamCard
              key={member.name}
              member={member}
              tint={i % 2 === 0 ? 'bg-[#E8DDF5]' : 'bg-[#AFC7A5]/50'}
            />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  )
}