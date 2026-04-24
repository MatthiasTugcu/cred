import { cache } from 'react'
import { supabase } from '../supabase'
import type { Conversation } from './types'

export const getUserConversations = cache(async (userId: string): Promise<Conversation[]> => {
  const { data } = await supabase
    .from('conversations')
    .select('*')
    .or(`participant_a.eq.${userId},participant_b.eq.${userId}`)
    .order('updated_at', { ascending: false })
  return data ?? []
})

export const getConversation = cache(async (
  userA: string,
  userB: string
): Promise<Conversation | null> => {
  const [least, greatest] = [userA, userB].sort()
  const { data } = await supabase
    .from('conversations')
    .select('*')
    .eq('participant_a', least)
    .eq('participant_b', greatest)
    .single()
  return data
})

export async function getOrCreateConversation(
  userA: string,
  userB: string
): Promise<Conversation> {
  const existing = await getConversation(userA, userB)
  if (existing) return existing

  const [least, greatest] = [userA, userB].sort()
  const { data, error } = await supabase
    .from('conversations')
    .insert({ participant_a: least, participant_b: greatest })
    .select()
    .single()
  if (error) throw error
  return data
}