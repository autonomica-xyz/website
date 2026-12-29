import ServicePageTemplate, { buildServiceMetadata } from "@/components/service-page-template"
import { SERVICE_PAGES } from "@/lib/services-data"

const service = SERVICE_PAGES["sovereign-ai"]

export const metadata = buildServiceMetadata(service)

export default function SovereignAiPage() {
  return <ServicePageTemplate service={service} />
}
