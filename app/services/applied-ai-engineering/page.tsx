import ServicePageTemplate, { buildServiceMetadata } from "@/components/service-page-template"
import { SERVICE_PAGES } from "@/lib/services-data"

const service = SERVICE_PAGES["applied-ai-engineering"]

export const metadata = buildServiceMetadata(service)

export default function AppliedAiEngineeringPage() {
  return <ServicePageTemplate service={service} />
}
