import { cache } from 'react'
import { awardPost, awardMessage, getTransactionHistory } from '@/lib/db/credits'
import { getUserById } from '@/lib/db/users'
import type { CreditTransaction, User } from '@/lib/db/types'

export const MIN_AWARD = 1
export const MAX_AWARD = 100

export interface CreditSummary {
  balance: number
  lifetime_earned: number
  recent_transactions: CreditTransaction[]
}

export const getCreditSummary = cache(async (userId: string): Promise<CreditSummary | null> => {
  const [user, recent_transactions] = await Promise.all([
    getUserById(userId),
    getTransactionHistory(userId, 20),
  ])
  if (!user) return null
  return {
    balance: user.credit_balance,
    lifetime_earned: user.lifetime_earned,
    recent_transactions,
  }
})

export function validateAwardAmount(amount: number): string | null {
  if (!Number.isInteger(amount)) return 'Amount must be a whole number'
  if (amount < MIN_AWARD) return `Minimum award is ${MIN_AWARD} credit`
  if (amount > MAX_AWARD) return `Maximum award is ${MAX_AWARD} credits`
  return null
}

export async function awardCreditsToPost(
  senderId: string,
  postId: string,
  amount: number
): Promise<void> {
  const error = validateAwardAmount(amount)
  if (error) throw new Error(error)
  return awardPost(senderId, postId, amount)
}

export async function awardCreditsToMessage(
  senderId: string,
  messageId: string,
  amount: number
): Promise<void> {
  const error = validateAwardAmount(amount)
  if (error) throw new Error(error)
  return awardMessage(senderId, messageId, amount)
}

export { getTransactionHistory }