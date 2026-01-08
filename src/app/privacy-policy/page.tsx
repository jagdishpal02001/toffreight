// File: pages/privacy-policy.tsx

import { NextPage } from 'next'
import Head from 'next/head'
// import Link from 'next/link'

const PrivacyPolicy: NextPage = () => {
  return (
    <>
      <Head>
        <title>Privacy Policy - Toffreight</title>
        <meta
          name="description"
          content="Toffreight Privacy Policy - how we collect, use, and protect your information."
        />
      </Head>

      <main className="max-w-3xl mx-auto p-6 space-y-8">
        <h1 className="text-3xl font-bold">Privacy Policy</h1>
        <p>Last updated: April 19, 2025</p>

        <section>
          <h2 className="text-2xl font-semibold">1. Introduction</h2>
          <p>
            Welcome to Toffreight. Your privacy is important to us. This Privacy
            Policy explains what information we collect, why we collect it, and
            how we use, share, and secure it.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">2. Information We Collect</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>
              <strong>Personal Data:</strong> name, email address, phone
              number, company name (when you request a quote or contact us).
            </li>
            <li>
              <strong>Usage Data:</strong> pages visited, links clicked,
              session duration, IP address, browser type.
            </li>
            <li>
              <strong>Cookies & Tracking:</strong> cookies, local storage,
              web beacons for analytics and site performance.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">3. How We Use Your Data</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>To provide and maintain our services (quotes, support).</li>
            <li>To personalize your experience on our website.</li>
            <li>To send updates, newsletters, and promotional materials.</li>
            <li>To analyse and improve site functionality and performance.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">4. Cookies & Tracking</h2>
          <p>
            We use cookies to remember your preferences and to collect usage
            statistics. You can control cookie settings via your browser or our{' '}
            {/* <Link href="/cookies-settings"> */}
              <a className="text-blue-600 underline">Cookies Settings</a>
            {/* </Link>{' '} */}
            page.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">5. Third‑Party Services</h2>
          <p>
            We may share your data with trusted third parties such as Google
            Analytics for site analytics, or our CRM provider to manage
            inquiries. Each third party is contractually bound to keep your
            data secure.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">6. Data Security</h2>
          <p>
            We implement industry-standard technical and organisational measures
            (SSL encryption, secure servers) to protect your personal data
            against unauthorised access or disclosure.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">7. Data Retention</h2>
          <p>
            We retain collected data only as long as necessary for the purposes
            described. You may request deletion of your personal data at any
            time by contacting us (see Section 10).
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">8. Children’s Privacy</h2>
          <p>
            Our services are not directed to children under 16. We do not
            knowingly collect personal data from minors. If you believe we have
            any data from a child, please contact us to have it removed.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">9. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy to reflect changes in our
            practices. When we do, we will revise the “Last updated” date at
            the top and, where appropriate, notify you via email or a notice on
            our website.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">10. Contact Us</h2>
          <p>
            If you have questions or requests regarding this Privacy Policy,
            please email us at{' '}
            <a href="mailto:support@toffreight.com" className="text-blue-600 underline">
              support@toffreight.com
            </a>
            .
          </p>
        </section>
      </main>
    </>
  )
}

export default PrivacyPolicy
