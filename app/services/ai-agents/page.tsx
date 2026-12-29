import ServicePageTemplate, { buildServiceMetadata } from "@/components/service-page-template"
import { SERVICE_PAGES } from "@/lib/services-data"

const service = SERVICE_PAGES["ai-agents"]

export const metadata = buildServiceMetadata(service)

export default function AiAgentsPage() {
  return <ServicePageTemplate service={service} />
}
