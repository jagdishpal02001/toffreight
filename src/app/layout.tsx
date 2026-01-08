import ClientLayout from "./ClientLayout";

export const metadata = {
  title: "Toffreight - Freight & Logistics",
  description:
    "Toffreight is your trusted partner in freight and logistics solutions. Discover our range of services.",
  openGraph: {
    title: "Toffreight - Freight & Logistics",
    description:
      "Toffreight is your trusted partner in freight and logistics solutions. Discover our range of services.",
    url: "https://toffreight.com/",
    siteName: "Toffreight",
    images: [
      {
        url: "https://toffreight.com/og-image.jpg",
        width: 800,
        height: 600,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Toffreight - Freight & Logistics",
    description:
      "Toffreight is your trusted partner in freight and logistics solutions. Discover our range of services.",
    images: ["https://toffreight.com/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
