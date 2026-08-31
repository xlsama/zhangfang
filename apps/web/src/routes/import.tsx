import { createFileRoute } from '@tanstack/react-router'
import { EmptyState } from '../ui/empty-state'
import { PageHeader } from '../ui/page-header'

function Page() {
  return (
    <>
      <PageHeader title="导入" />
      <EmptyState title="导入页建设中" description="三步导入向导（上传、预览、确认）与导入历史，随导入批次实现。" />
    </>
  )
}

export const Route = createFileRoute('/import')({
  component: Page,
})
