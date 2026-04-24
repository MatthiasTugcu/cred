import { cache } from 'react'
import { supabase } from '../supabase'
import type { CreditTransaction } from './types'

export const getTransactionHistory = cache(async (
  userId: string,
  limit = 50
): Promise<CreditTransaction[]> => {
  const { data } = await supabase
    .from('credit_transactions')
    .select('*')
    .or(`sender_id.eq.${userId},receiver_id.eq.${userId}`)
    .order('created_at', { ascending: false })
    .limit(limit)
  return data ?? []
})

export async function awardPost(
  senderId: string,
  postId: string,
  amount: number
): Promise<void> {
  // Fetch sender balance and post author in parallel
  const [{ data: sender }, { data: post }] = await Promise.all([
    supabase.from('users').select('credit_balance').eq('id', senderId).single(),
    supabase.from('posts').select('author_id').eq('id', postId).single(),
  ])

  if (!sender) throw new Error('Sender not found')
  if (!post) throw new Error('Post not found')
  if (sender.credit_balance < amount) throw new Error('Insufficient credits')
  if (post.author_id === senderId) throw new Error('Cannot award your own post')

  const receiverId = post.author_id

  await Promise.all([
    // Deduct from sender
    supabase
      .from('users')
      .update({ credit_balance: sender.credit_balance - amount })
      .eq('id', senderId),
    // Credit receiver balance + reputation
    supabase.rpc('increment_credits', { user_id: receiverId, amount }),
    // Update post total
    supabase.rpc('increment_post_credits', { post_id: postId, amount }),
    // Append ledger row
    supabase.from('credit_transactions').insert({
      sender_id: senderId,
      receiver_id: receiverId,
      amount,
      type: 'post_award',
      post_id: postId,
    }),
  ])
}

export async function awardMessage(
  senderId: string,
  messageId: string,
  amount: number
): Promise<void> {
  const [{ data: sender }, { data: message }] = await Promise.all([
    supabase.from('users').select('credit_balance').eq('id', senderId).single(),
    supabase.from('messages').select('sender_id').eq('id', messageId).single(),
  ])

  if (!sender) throw new Error('Sender not found')
  if (!message) throw new Error('Message not found')
  if (sender.credit_balance < amount) throw new Error('Insufficient credits')
  if (message.sender_id === senderId) throw new Error('Cannot award your own message')

  const receiverId = message.sender_id

  await Promise.all([
    supabase
      .from('users')
      .update({ credit_balance: sender.credit_balance - amount })
      .eq('id', senderId),
    supabase.rpc('increment_credits', { user_id: receiverId, amount }),
    supabase.rpc('increment_message_credits', { message_id: messageId, amount }),
    supabase.from('credit_transactions').insert({
      sender_id: senderId,
      receiver_id: receiverId,
      amount,
      type: 'dm_award',
      message_id: messageId,
    }),
  ])
}

// Called by a nightly cron job — resets every user's spendable balance to 100
export async function dailyReset(): Promise<void> {
  const now = new Date().toISOString()

  const { data: users, error } = await supabase
    .from('users')
    .select('id')

  if (error) throw error

  const transactions = (users ?? []).map((u: { id: string }) => ({
    sender_id: null,
    receiver_id: u.id,
    amount: 100,
    type: 'daily_reset' as const,
    post_id: null,
    message_id: null,
  }))

  await Promise.all([
    supabase.from('users').update({ credit_balance: 100, last_credit_refresh: now }),
    supabase.from('credit_transactions').insert(transactions),
  ])
}