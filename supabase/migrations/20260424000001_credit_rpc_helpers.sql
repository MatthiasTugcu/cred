-- Atomically increments a user's credit_balance and lifetime_earned
CREATE OR REPLACE FUNCTION increment_credits(user_id uuid, amount int)
RETURNS void AS $$
BEGIN
  UPDATE users
  SET credit_balance  = credit_balance  + amount,
      lifetime_earned = lifetime_earned + amount
  WHERE id = user_id;
END;
$$ LANGUAGE plpgsql;

-- Atomically increments a post's total_credits_received
CREATE OR REPLACE FUNCTION increment_post_credits(post_id uuid, amount int)
RETURNS void AS $$
BEGIN
  UPDATE posts
  SET total_credits_received = total_credits_received + amount
  WHERE id = post_id;
END;
$$ LANGUAGE plpgsql;

-- Atomically increments a message's total_credits_received
CREATE OR REPLACE FUNCTION increment_message_credits(message_id uuid, amount int)
RETURNS void AS $$
BEGIN
  UPDATE messages
  SET total_credits_received = total_credits_received + amount
  WHERE id = message_id;
END;
$$ LANGUAGE plpgsql;