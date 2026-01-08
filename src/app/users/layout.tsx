import DefaultLayout from "@/components/Layouts/DefaultLayout";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
      <DefaultLayout>
      {children}
      </DefaultLayout>
  )
}