import { cache } from 'react'
import { supabase } from '@/lib/supabase'
import { createPost, deletePost, getFeed, getUserPosts } from '@/lib/db/posts'
import type { Post, User } from '@/lib/db/types'

export const MAX_POST_LENGTH = 280

export interface PostWithAuthor extends Post {
  author: Pick<User, 'id' | 'username' | 'display_name' | 'avatar_url' | 'lifetime_earned'>
}

export const getPostWithAuthor = cache(async (id: string): Promise<PostWithAuthor | null> => {
  const { data } = await supabase
    .from('posts')
    .select('*, author:users(id, username, display_name, avatar_url, lifetime_earned)')
    .eq('id', id)
    .single()
  return data as PostWithAuthor | null
})

export const getFeedWithAuthors = cache(async (
  userId: string,
  limit = 20,
  cursor?: string
): Promise<PostWithAuthor[]> => {
  const { data: follows } = await supabase
    .from('follows')
    .select('following_id')
    .eq('follower_id', userId)

  const followingIds = (follows ?? []).map((f) => f.following_id)
  if (followingIds.length === 0) return []

  let query = supabase
    .from('posts')
    .select('*, author:users(id, username, display_name, avatar_url, lifetime_earned)')
    .in('author_id', followingIds)
    .order('created_at', { ascending: false })
    .limit(limit)

  if (cursor) query = query.lt('created_at', cursor)
  const { data } = await query
  return (data as PostWithAuthor[]) ?? []
})

export const getUserPostsWithAuthor = cache(async (
  authorId: string,
  limit = 20,
  cursor?: string
): Promise<PostWithAuthor[]> => {
  let query = supabase
    .from('posts')
    .select('*, author:users(id, username, display_name, avatar_url, lifetime_earned)')
    .eq('author_id', authorId)
    .order('created_at', { ascending: false })
    .limit(limit)

  if (cursor) query = query.lt('created_at', cursor)
  const { data } = await query
  return (data as PostWithAuthor[]) ?? []
})

export async function publishPost(authorId: string, content: string): Promise<Post> {
  const trimmed = content.trim()
  if (!trimmed) throw new Error('Post cannot be empty')
  if (trimmed.length > MAX_POST_LENGTH)
    throw new Error(`Post must be ${MAX_POST_LENGTH} characters or fewer`)
  return createPost(authorId, trimmed)
}

export { deletePost, getFeed, getUserPosts }