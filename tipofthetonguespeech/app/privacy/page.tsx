import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PageHeader from '@/components/PageHeader'

export const metadata = {
  title: 'Privacy | Tip of the Tongue Speech & Language Therapy',
}

const link = 'text-blue-600 hover:text-blue-800 underline'

export default function Privacy() {
  return (
    <main className="flex flex-col items-center">
      <Header />

      <PageHeader page="privacy" title="Privacy" />

      <section className="w-full py-16 px-6 bg-[#FFF9F5]">
        <div className="max-w-3xl mx-auto space-y-4 text-gray-700 text-lg leading-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-gray-900 [&_h2]:pt-6">
          <p>
            Tip of the Tongue Speech &amp; Language Therapy respects your privacy
            and handles personal information in line with British Columbia’s
            Personal Information Protection Act (PIPA).
          </p>

          <h2>What we collect</h2>
          <p>
            When you contact us, we receive what you choose to send, such as your
            name and email address, your child’s name, age and location, and
            information or reports about your child’s communication and health.
          </p>

          <h2>How we use it</h2>
          <p>
            We use this information to respond to you, to decide how we can help,
            and to provide services to your child. We do not sell it. We share it
            only with your consent or where the law requires or allows it.
          </p>

          <h2>Email</h2>
          <p>
            No email is completely secure. If you would rather not send reports
            or diagnoses by email, tell us in your first message so we can discuss
            another way. Our email provider may store messages outside Canada.
          </p>

          <h2>Storage and retention</h2>
          <p>
            We take reasonable steps to protect your information, and keep it only
            as long as needed for these purposes or as required by law and
            professional standards.
          </p>

          <h2>This website</h2>
          <p>
            This website has no forms, advertising or analytics. It is hosted on
            GitHub Pages, and GitHub logs visitors’ IP addresses for security
            purposes. Links to other websites are covered by their own privacy
            policies.
          </p>

          <h2>Questions, access and corrections</h2>
          <p>
            You can ask to see or correct the information we hold, withdraw your
            consent, or raise a concern by emailing our privacy officer, Laura de
            Groot, at{' '}
            <a href="mailto:laura@tipofthetonguespeech.ca" className={`${link} break-all`}>
              laura@tipofthetonguespeech.ca
            </a>
            . If your concern is not resolved, you can contact the{' '}
            <a href="https://www.oipc.bc.ca" target="_blank" rel="noopener noreferrer" className={link}>
              Office of the Information and Privacy Commissioner for BC
            </a>
            .
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
