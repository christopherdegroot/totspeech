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

export default function Funding() {
  return (
    <main className="flex flex-col items-center">
      <Header />

      {/* PAGE INTRO */}
      <section className="w-full py-24 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Funding & Coverage
          </h1>

          
        </div>
      </section>

      <ColoredLine />

      {/* MAIN TEXT BLOCK */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
        className="w-full py-24 px-6 bg-[#FFF9F5]"
      >
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">
          

          <div className="text-gray-700 text-lg leading-8 md:text-center">
            <p>
<strong className="block text-gray-900">Extended Health Insurance</strong>
Many extended health insurance plans offer a certain amount of coverage for SLP services annually. Please inquire with your insurer if you are able to be reimbursed for SLP services. Examples of insurance providers include Pacific Blue Cross, Canada Life, Manulife, etc.
</p>
<br></br>
<p>
<strong className="block text-gray-900">CKNW Kids’ Fund</strong>
Families with a household income under $85,000/year may be eligible for funding up to $2,500 for SLP services. 
Visit <a href="https://www.cknwkidsfund.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">here</a> for more information (‘Request for Individual Funding’). 
</p>
<br></br>
<p>
<strong className="block text-gray-900">Variety – The Children’s Charity</strong>
Families with a household income under $85,000/year may be eligible for funding up to $2,500 for SLP services. 
Visit <a href="https://www.variety.bc.ca/grants/individual-grants/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">here</a> for more information.
</p>
<br></br>
<p>
<strong className="block text-gray-900">Autism Funding Unit</strong>
Families with a child who has a diagnosis of Autism Spectrum Disorder are eligible for funding through British Columbia’s Autism Funding Unit.
Visit <a href="https://www2.gov.bc.ca/gov/content/health/managing-your-health/child-behaviour-development/support-needs/faq-families-eligible-for-autism-funding" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">here</a> for more information.
</p>
<br></br>
<p>
<strong className="block text-gray-900">At-Home Program</strong>
The At Home Program assists parents with some of the extraordinary costs of caring for a child with severe disabilities at home through a range of health supports and services. The School-Aged Extended Therapies (SAET) benefit of the At Home Program (AHP) is available to children aged five or older who are enrolled in AHP Medical Benefits. 
Visit <a href="https://www2.gov.bc.ca/gov/content/health/managing-your-health/child-behaviour-development/support-needs/complex-health-needs/at-home-program" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">here</a> for more information. 
</p>
<br></br>
<p>
<strong className="block text-gray-900">The Wellbeing Program (MNBC)</strong>
The Wellbeing program through the Métis Nation of British Columbia offers up to $5,000/year for speech-language therapy for children under the age of 8 who are enrolled in the Métis Family Connections program.
Visit <a href="https://mnbc.ca/node/485" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">here</a> for more information.
</p>
<br></br>
<p>
<strong className="block text-gray-900">Child Disability Benefit</strong>
The child disability benefit (CDB) is a tax-free monthly payment funded by the government of Canada, to families who care for a child under age 18 with a severe disability. 
Visit <a href="https://www.canada.ca/en/services/benefits/child-disability.html" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">here</a> for more information.
</p>
          </div>
        </div>
      </motion.section>

      <Footer />
    </main>
  )
}