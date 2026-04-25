import { cache } from 'react'
import { supabase } from '../supabase'
import type { Post, PostWithAuthor } from './types'

export const getPostById = cache(async (id: string): Promise<Post | null> => {
  const { data } = await supabase
    .from('posts')
    .select('*')
    .eq('id', id)
    .single()
  return data
})

export const getUserPosts = cache(async (
  authorId: string,
  limit = 20,
  cursor?: string
): Promise<Post[]> => {
  let query = supabase
    .from('posts')
    .select('*')
    .eq('author_id', authorId)
    .order('created_at', { ascending: false })
    .limit(limit)

  if (cursor) query = query.lt('created_at', cursor)
  const { data } = await query
  return data ?? []
})

export const getFeed = cache(async (
  userId: string,
  limit = 20,
  cursor?: string
): Promise<Post[]> => {
  // Get IDs of users this person follows
  const { data: follows } = await supabase
    .from('follows')
    .select('following_id')
    .eq('follower_id', userId)

  const followingIds = (follows ?? []).map((f: { following_id: string }) => f.following_id)
  if (followingIds.length === 0) return []

  let query = supabase
    .from('posts')
    .select('*')
    .in('author_id', followingIds)
    .order('created_at', { ascending: false })
    .limit(limit)

  if (cursor) query = query.lt('created_at', cursor)
  const { data } = await query
  return data ?? []
})

export async function createPost(authorId: string, content: string): Promise<Post> {
  const { data, error } = await supabase
    .from('posts')
    .insert({ author_id: authorId, content })
    .select()
    .single()
  if (error) throw error
  return data
}

export async function deletePost(postId: string): Promise<void> {
  const { error } = await supabase.from('posts').delete().eq('id', postId)
  if (error) throw error
}

export async function getForYouFeed(limit = 20, cursor?: string): Promise<PostWithAuthor[]> {
  let query = supabase
    .from('posts')
    .select('*, author:users!author_id(id, username, display_name, avatar_url, lifetime_earned)')
    .order('created_at', { ascending: false })
    .limit(limit)
  if (cursor) query = query.lt('created_at', cursor)
  const { data } = await query
  return (data ?? []) as PostWithAuthor[]
}

export async function getFollowingFeed(userId: string, limit = 20, cursor?: string): Promise<PostWithAuthor[]> {
  const { data: follows } = await supabase
    .from('follows')
    .select('following_id')
    .eq('follower_id', userId)

  const followingIds = (follows ?? []).map((f: { following_id: string }) => f.following_id)
  if (followingIds.length === 0) return []

  let query = supabase
    .from('posts')
    .select('*, author:users!author_id(id, username, display_name, avatar_url, lifetime_earned)')
    .in('author_id', followingIds)
    .order('created_at', { ascending: false })
    .limit(limit)

  if (cursor) query = query.lt('created_at', cursor)
  const { data } = await query
  return (data ?? []) as PostWithAuthor[]
}