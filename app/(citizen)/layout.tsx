import { ReactNode } from 'react'
import { AuthenticatedLayout } from '@/components/auth/authenticated-layout'

export default function CitizenLayout({
  children,
}: {
  children: ReactNode
}) {
  return <AuthenticatedLayout>{children}</AuthenticatedLayout>
}
