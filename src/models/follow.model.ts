import { cache } from 'react'
import { followUser, unfollowUser, isFollowing, getFollowers, getFollowing } from '@/lib/db/follows'
import { getUserById } from '@/lib/db/users'
import type { User } from '@/lib/db/types'

export interface FollowStats {
  follower_count: number
  following_count: number
  is_following: boolean
}

export const getFollowStats = cache(async (
  targetUserId: string,
  currentUserId?: string
): Promise<FollowStats> => {
  const [followers, following, following_status] = await Promise.all([
    getFollowers(targetUserId),
    getFollowing(targetUserId),
    currentUserId ? isFollowing(currentUserId, targetUserId) : Promise.resolve(false),
  ])
  return {
    follower_count: followers.length,
    following_count: following.length,
    is_following: following_status,
  }
})

export const getFollowersWithProfiles = cache(async (userId: string): Promise<User[]> => {
  const ids = await getFollowers(userId)
  const profiles = await Promise.all(ids.map(getUserById))
  return profiles.filter(Boolean) as User[]
})

export const getFollowingWithProfiles = cache(async (userId: string): Promise<User[]> => {
  const ids = await getFollowing(userId)
  const profiles = await Promise.all(ids.map(getUserById))
  return profiles.filter(Boolean) as User[]
})

export async function toggleFollow(followerId: string, followingId: string): Promise<boolean> {
  if (followerId === followingId) throw new Error('Cannot follow yourself')
  const already = await isFollowing(followerId, followingId)
  if (already) {
    await unfollowUser(followerId, followingId)
    return false
  }
  await followUser(followerId, followingId)
  return true
}