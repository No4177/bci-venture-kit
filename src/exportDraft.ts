export function exportDraft(topic: string, snapshot: object) {
  const contents = JSON.stringify({ format: 'labside-1', topic, snapshot }, null, 2)
  const file = new Blob([contents], { type: 'application/json' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = 'LabSide-' + topic.slice(1) + '-' + Date.now() + '.json'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 30000)
}
