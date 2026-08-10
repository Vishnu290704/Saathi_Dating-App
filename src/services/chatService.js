import { conversations } from '@/data/conversations'

export async function getConversations() {
  return conversations
}

export async function getConversation(id) {
  return conversations.find((c) => c.id === id) ?? null
}

export async function sendMessage(conversationId, text) {
  const conv = conversations.find((c) => c.id === conversationId)
  if (!conv) return null
  const msg = { id: `m${Date.now()}`, sender: 'me', text, time: 'Now', read: true }
  conv.messages.push(msg)
  conv.lastMessage = `You: ${text}`
  conv.lastTime = 'Now'
  return msg
}
