import { cache } from 'react'
import { supabase } from '../supabase'
import type { User } from './types'

export const getUserById = cache(async (id: string): Promise<User | null> => {
  const { data } = await supabase
    .from('users')
    .select('*')
    .eq('id', id)
    .single()
  return data
})

export const getUserByUsername = cache(async (username: string): Promise<User | null> => {
  const { data } = await supabase
    .from('users')
    .select('*')
    .eq('username', username)
    .single()
  return data
})

export async function updateProfile(
  userId: string,
  fields: { display_name?: string; bio?: string; avatar_url?: string }
): Promise<User> {
  const { data, error } = await supabase
    .from('users')
    .update(fields)
    .eq('id', userId)
    .select()
    .single()
  if (error) throw error
  return data
}