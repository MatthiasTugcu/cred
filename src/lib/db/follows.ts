import { cache } from 'react'
import { supabase } from '../supabase'

export const isFollowing = cache(async (followerId: string, followingId: string): Promise<boolean> => {
  const { data } = await supabase
    .from('follows')
    .select('follower_id')
    .eq('follower_id', followerId)
    .eq('following_id', followingId)
    .single()
  return !!data
})

export const getFollowers = cache(async (userId: string): Promise<string[]> => {
  const { data } = await supabase
    .from('follows')
    .select('follower_id')
    .eq('following_id', userId)
  return (data ?? []).map((r: { follower_id: string }) => r.follower_id)
})

export const getFollowing = cache(async (userId: string): Promise<string[]> => {
  const { data } = await supabase
    .from('follows')
    .select('following_id')
    .eq('follower_id', userId)
  return (data ?? []).map((r: { following_id: string }) => r.following_id)
})

export async function followUser(followerId: string, followingId: string): Promise<void> {
  const { error } = await supabase
    .from('follows')
    .insert({ follower_id: followerId, following_id: followingId })
  if (error) throw error
}

export async function unfollowUser(followerId: string, followingId: string): Promise<void> {
  const { error } = await supabase
    .from('follows')
    .delete()
    .eq('follower_id', followerId)
    .eq('following_id', followingId)
  if (error) throw error
}