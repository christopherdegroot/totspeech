'use client'

import Image from 'next/image'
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

const team = [
  {
    name: 'Laura de Groot',
    image: '/laura_home.png',
    bio: `Hi, I’m Laura! 

I am a registered speech-language pathologist, and the founder of Tip of the Tongue Speech & Language Therapy.  

I received my Master of Science degree in Speech-Language Pathology from the University of British Columbia, and I am registered with the College of Health and Care Professionals of BC. I am also a member of Speech & Audiology Canada, as well as Speech & Hearing BC.  

I enjoy taking professional development courses to further my skills, and I have completed specialized training courses such as Introduction to PROMPT (PROMPTs for Restructuring Oral Muscular Phonetic Targets) and DTTC (Dynamic Temporal and Tactile Cueing).  

My special areas of interest include speech sound/articulation disorders, literacy skills, word-finding and language development, and stuttering. 

I have had the privilege of helping children and teens develop their speech and language skills for over 5 years, both in the school systems and private practice settings. I love meeting new families, and supporting them in developing their child’s communication skills and self-confidence. 

 
A bit about me: 
I love running (sometimes half-marathons) 🏃‍♀️, my 2 cats, Hugo and Meep 🐈🐈, musical theatre 🎶, and traveling ✈️. 
 
I am passionate about building trust with my clients through play, encouragement, and fun. My goal is for children to feel proud of themselves, to see their potential for all that they can accomplish, and to have fun in the process! 

I am currently providing speech-language therapy sessions in the Vancouver area. Let’s connect! `,
  },
  {
    name: 'Macaela MacWilliams',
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
    image: '/Picture2.jpg',
    bio: `Hi, I’m Emily! 

 

I am a speech-language pathology assistant with Tip of the Tongue and joined the team in April 2025. I enjoy taking a play-based, neurodivergent-affirming approach to my therapy sessions. My favourite part of my job is being able to connect with a diversity of people and children. 

 

I have my Bachelor of Arts in Psychology, minoring in Linguistics, Educational Psychology, and Learning and Developmental Disabilities, with a certificate in the Linguistics of Speech Science. I am currently in UBC’s Masters of Science in Speech-Language Pathology program, with the goal of becoming a speech-language pathologist. 

 

Outside of work and school, I love spending time with my cats Toad and George, and going to the movie theatre. I look forward to travelling more and enjoying nature all around the world! `,
  },
  {
    name: 'Tana Glesman',
    image: '/Picture3.jpg',
    bio: `Hi, I'm Tana! 

I am a registered-speech-language pathologist, and I am passionate about working with children and families to help foster their communication skills in a fun and play-based way. I love creating meaningful relationships with my clients and their families. I value creating an engaging and supportive environment where children can feel confident and find success.  

 

I received my Master of Science degree in Speech-Language Pathology from the University of Alberta in 2019 and I am registered with the College of Health and Care Professionals of BC. I have been an SLP for 7 years and have had the privilege of supporting children in a variety of settings including daycares, preschools, at home, in the public school system, and private practice.  

 

My special interests include speech sound/articulation disorders, receptive and expressive language development, pre-literacy skills, and I have experience working with children who use Augmentative and Alternative Communication (AAC).  

  

I value life-long learning and continue taking professional development courses and attending webinars to further my knowledge and skills in different areas. Some of the courses I have completed are: DTTC (Dynamic Temporal and Tactile Cueing), Meaningful Speech (Echolalia Education Course), Neurodiversity Affirming Practice with your Autistic Clients, and the Hanen workshops It Takes Two to Talk and More than Words.  

 

A bit about me:  

I am a mom to three kids who keep me busy and are always looking for new adventures!  

I love the beach and being outside in nature, or snuggled up on my couch with my dog and a good book :)  

I do not like coffee and prefer iced water over anything else! `,
  },
  {
    name: 'Madison Copiak ',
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

I believe every child is unique, with their own strengths, interests, and ways of connecting with the world. By taking the time to understand each individual child, I strive to make therapy engaging, motivating, and fun. My goal is to help children discover their potential and build communication skills that enrich their daily lives. Through meaningful connections and personalized strategies, I aim to support children in achieving success both in and out of therapy. `,
  },
]

export default function Team() {
  return (
    <main className="flex flex-col items-center">
      <Header />

      {/* HERO / INTRO */}
      <section className="w-full py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Our Team
          </h1>

          <p className="text-gray-700 text-lg leading-8">
            This is a warm introduction to your team. You can describe your
            practice philosophy, values, collaboration style, and what makes
            your team unique. Keep it human, calm, and reassuring.
          </p>
        </div>
      </section>

      <ColoredLine />

      {/* TEAM MEMBERS */}
      <section className="w-full bg-[#FFF9F5]">
        <div className="mx-auto space-y-20">

          {team.map((member, i) => (
  <motion.section
    key={member.name}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    custom={i}
    variants={fadeUp}
    className={`w-full py-24 px-6 ${
      i % 2 === 0 ? 'bg-[#DCCEF2]' : 'bg-[#FFF9F5]'
    }`}
  >
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
      
      {/* IMAGE */}
      <div className={`w-full ${i % 2 === 1 ? 'md:order-2' : ''}`}>
        <div className="relative w-full aspect-square">
          <Image
            src={member.image}
            alt={member.name}
            fill
            className="object-cover rounded-2xl shadow-md"
          />
        </div>
      </div>

      {/* TEXT */}
      <div className={`flex flex-col justify-center ${
        i % 2 === 1 ? 'md:order-1' : ''
      }`}>
        <h2 className="text-4xl font-bold mb-6">
          {member.name}
        </h2>

        <div className="max-w-xl space-y-6 text-gray-700 text-lg leading-8">
          {member.bio}
        </div>
      </div>
    </div>
  </motion.section>
))}

        </div>
      </section>

      <Footer />
    </main>
  )
}