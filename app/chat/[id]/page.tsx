import { getChat } from "@/app/actions"
import { ChatContainer } from "./chat-container"
import { notFound } from "next/navigation"

interface ChatPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function ChatPage({ params }: ChatPageProps) {
  const { id } = await params
  const { chat, messages } = await getChat(id)

  if (!chat) {
    notFound()
  }

  return <ChatContainer chatId={id} initialMessages={messages} chatTitle={chat.title} />
}
