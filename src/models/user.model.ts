import { cache } from 'react'
import { supabase } from '@/lib/supabase'
import { getUserByUsername, updateProfile } from '@/lib/db/users'
import { getFollowers, getFollowing } from '@/lib/db/follows'
import type { User } from '@/lib/db/types'

export const USERNAME_REGEX = /^[a-zA-Z0-9_]{3,20}$/

export interface UserProfile extends User {
  follower_count: number
  following_count: number
  post_count: number
}

export const getProfile = cache(async (username: string): Promise<UserProfile | null> => {
  const user = await getUserByUsername(username)
  if (!user) return null

  const [followers, following, { count: post_count }] = await Promise.all([
    getFollowers(user.id),
    getFollowing(user.id),
    supabase.from('posts').select('id', { count: 'exact', head: true }).eq('author_id', user.id),
  ])

  return {
    ...user,
    follower_count: followers.length,
    following_count: following.length,
    post_count: post_count ?? 0,
  }
})

export const searchUsers = cache(async (query: string): Promise<User[]> => {
  if (!query.trim()) return []
  const { data } = await supabase
    .from('users')
    .select('*')
    .ilike('username', `${query}%`)
    .limit(20)
  return data ?? []
})

export function validateUsername(username: string): string | null {
  if (!USERNAME_REGEX.test(username))
    return 'Username must be 3–20 characters: letters, numbers, underscores only'
  return null
}

export async function updateUserProfile(
  userId: string,
  fields: { display_name?: string; bio?: string; avatar_url?: string }
): Promise<User> {
  if (fields.display_name !== undefined && fields.display_name.length > 50)
    throw new Error('Display name must be 50 characters or fewer')
  if (fields.bio !== undefined && fields.bio.length > 160)
    throw new Error('Bio must be 160 characters or fewer')
  return updateProfile(userId, fields)
}