import { Inform } from "@/components/ui-kit"

export const showInform = (params: { title: string, message?: string, type?: 'info' | 'warning' | 'danger' | 'success' }) => {
  const { title, message, type } = params;
  Inform.show({
    autoClose: true,
    size: 'small',
    verticalAlign: 'top',
    type: type || 'info',
    title: title,
    content: message,
  })
}
