import { createFileRoute } from '@tanstack/react-router'
import { EmptyState } from '../ui/empty-state'
import { PageHeader } from '../ui/page-header'

function Page() {
  return (
    <>
      <PageHeader title="审核" />
      <EmptyState title="审核页建设中" description="疑似重复的人工确认队列与未分类商户清单，随审核批次实现。" />
    </>
  )
}

export const Route = createFileRoute('/review')({
  component: Page,
})
