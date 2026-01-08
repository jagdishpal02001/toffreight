// File: pages/delete-account.tsx

import { NextPage } from 'next';
import Head from 'next/head';
import Link from 'next/link';

const DeleteAccount: NextPage = () => {
  return (
    <>
      <Head>
        <title>Delete Account - Toffreight</title>
        <meta
          name="description"
          content="Request account deletion from Toffreight by contacting our support team."
        />
      </Head>

      <main className="max-w-3xl mx-auto p-6 space-y-8">
        <h1 className="text-3xl font-bold">Delete Your Account</h1>
        <p>
          We&apos;re sorry to see you go. If you&apos;d like to delete your Toffreight account, please send an email to our support team.
        </p>

        <section>
          <h2 className="text-2xl font-semibold">How to Request Account Deletion</h2>
          <p>
            To initiate the deletion of your account, please email us at{' '}
            <a
              href="mailto:support@toffreight.com"
              className="text-blue-600 underline"
            >
              support@toffreight.com
            </a>
            . In your email, include the following information:
          </p>
          <ul className="list-disc list-inside space-y-2 mt-4">
            <li>Your full name</li>
            <li>The email address associated with your Toffreight account</li>
            <li>A brief statement requesting account deletion</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">What Happens Next?</h2>
          <p>
            Upon receiving your request, our support team will verify your identity and process the deletion of your account. Please note that this action is irreversible. Once your account is deleted, all associated data will be permanently removed from our systems.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold">Need Assistance?</h2>
          <p>
            If you have any questions or need further assistance, feel free to reach out to our support team at{' '}
            <a
              href="mailto:support@toffreight.com"
              className="text-blue-600 underline"
            >
              support@toffreight.com
            </a>
            .
          </p>
        </section>

        <p>
          Return to our{' '}
          <Link href="/">
            Homepage
          </Link>
          .
        </p>
      </main>
    </>
  );
};

export default DeleteAccount;
