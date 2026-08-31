import { createFileRoute } from '@tanstack/react-router'
import { EmptyState } from '../ui/empty-state'
import { PageHeader } from '../ui/page-header'

function Page() {
  return (
    <>
      <PageHeader title="设置" />
      <EmptyState title="设置页建设中" description="AI provider、成员别名表、分类规则的管理，随设置批次实现。" />
    </>
  )
}

export const Route = createFileRoute('/settings')({
  component: Page,
})
