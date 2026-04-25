export type CreditTransactionType = 'post_award' | 'dm_award' | 'daily_reset'

export interface User {
  id: string
  username: string
  email: string
  display_name: string | null
  avatar_url: string | null
  bio: string | null
  credit_balance: number
  lifetime_earned: number
  last_credit_refresh: string
  created_at: string
}

export interface Follow {
  follower_id: string
  following_id: string
  created_at: string
}

export interface Post {
  id: string
  author_id: string
  content: string
  total_credits_received: number
  created_at: string
}

export interface PostWithAuthor extends Post {
  author: Pick<User, 'id' | 'username' | 'display_name' | 'avatar_url' | 'lifetime_earned'>
}

export interface Conversation {
  id: string
  participant_a: string
  participant_b: string
  created_at: string
  updated_at: string
}

export interface Message {
  id: string
  conversation_id: string
  sender_id: string
  content: string
  total_credits_received: number
  created_at: string
}

export interface CreditTransaction {
  id: string
  sender_id: string | null
  receiver_id: string
  amount: number
  type: CreditTransactionType
  post_id: string | null
  message_id: string | null
  created_at: string
}

export interface Database {
  public: {
    Tables: {
      users: { Row: User; Insert: Omit<User, 'id' | 'created_at'>; Update: Partial<Omit<User, 'id'>> }
      follows: { Row: Follow; Insert: Omit<Follow, 'created_at'>; Update: never }
      posts: { Row: Post; Insert: Omit<Post, 'id' | 'created_at' | 'total_credits_received'>; Update: Partial<Pick<Post, 'content'>> }
      conversations: { Row: Conversation; Insert: Omit<Conversation, 'id' | 'created_at' | 'updated_at'>; Update: never }
      messages: { Row: Message; Insert: Omit<Message, 'id' | 'created_at' | 'total_credits_received'>; Update: never }
      credit_transactions: { Row: CreditTransaction; Insert: Omit<CreditTransaction, 'id' | 'created_at'>; Update: never }
    }
    Enums: {
      credit_transaction_type: CreditTransactionType
    }
  }
}