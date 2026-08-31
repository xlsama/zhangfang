import { createFileRoute } from '@tanstack/react-router'
import { EmptyState } from '../ui/empty-state'
import { PageHeader } from '../ui/page-header'

function Page() {
  return (
    <>
      <PageHeader title="分析" />
      <EmptyState title="分析页建设中" description="深挖分类下钻、周期性支出、两期对比与成员对比，随第三批实现。" />
    </>
  )
}

export const Route = createFileRoute('/analytics')({
  component: Page,
})
