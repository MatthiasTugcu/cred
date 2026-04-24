import { cache } from 'react'
import { supabase } from '../supabase'
import type { Message } from './types'

export const getMessages = cache(async (
  conversationId: string,
  limit = 50,
  cursor?: string
): Promise<Message[]> => {
  let query = supabase
    .from('messages')
    .select('*')
    .eq('conversation_id', conversationId)
    .order('created_at', { ascending: true })
    .limit(limit)

  if (cursor) query = query.gt('created_at', cursor)
  const { data } = await query
  return data ?? []
})

export async function sendMessage(
  conversationId: string,
  senderId: string,
  content: string
): Promise<Message> {
  const { data, error } = await supabase
    .from('messages')
    .insert({ conversation_id: conversationId, sender_id: senderId, content })
    .select()
    .single()
  if (error) throw error
  return data
}