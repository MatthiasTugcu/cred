import { cache } from 'react'
import { getOrCreateConversation, getUserConversations } from '@/lib/db/conversations'
import { getMessages, sendMessage } from '@/lib/db/messages'
import { getUserById } from '@/lib/db/users'
import type { Conversation, Message, User } from '@/lib/db/types'

export interface ConversationWithParticipant extends Conversation {
  other_user: User
}

export interface ConversationThread {
  conversation: Conversation
  messages: Message[]
  other_user: User
}

export const getConversationsWithParticipants = cache(async (
  userId: string
): Promise<ConversationWithParticipant[]> => {
  const conversations = await getUserConversations(userId)

  const enriched = await Promise.all(
    conversations.map(async (conv) => {
      const otherId = conv.participant_a === userId ? conv.participant_b : conv.participant_a
      const other_user = await getUserById(otherId)
      return { ...conv, other_user: other_user! }
    })
  )

  return enriched.filter((c) => c.other_user !== null)
})

export async function openDM(
  currentUserId: string,
  targetUserId: string
): Promise<ConversationThread> {
  if (currentUserId === targetUserId) throw new Error('Cannot DM yourself')

  const [conversation, other_user] = await Promise.all([
    getOrCreateConversation(currentUserId, targetUserId),
    getUserById(targetUserId),
  ])

  if (!other_user) throw new Error('User not found')

  const messages = await getMessages(conversation.id)
  return { conversation, messages, other_user }
}

export async function sendDM(
  conversationId: string,
  senderId: string,
  content: string
): Promise<Message> {
  const trimmed = content.trim()
  if (!trimmed) throw new Error('Message cannot be empty')
  if (trimmed.length > 1000) throw new Error('Message must be 1000 characters or fewer')
  return sendMessage(conversationId, senderId, trimmed)
}