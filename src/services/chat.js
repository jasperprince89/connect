import { supabase } from "./supabase";

export async function getOrCreateConversation(myId, otherId) {
  // Find existing conversation
  const { data: memberships } = await supabase
    .from("conversation_members")
    .select("conversation_id")
    .eq("user_id", myId);

  if (memberships) {
    for (const member of memberships) {
      const { data } = await supabase
        .from("conversation_members")
        .select("*")
        .eq("conversation_id", member.conversation_id)
        .eq("user_id", otherId);

      if (data && data.length > 0) {
        return member.conversation_id;
      }
    }
  }

  // Create new conversation
  const { data: conversation, error } = await supabase
    .from("conversations")
    .insert({})
    .select()
    .single();

  if (error) throw error;

  await supabase.from("conversation_members").insert([
    {
      conversation_id: conversation.id,
      user_id: myId,
    },
    {
      conversation_id: conversation.id,
      user_id: otherId,
    },
  ]);

  return conversation.id;
}

export async function getMessages(conversationId) {
  const { data } = await supabase
    .from("messages")
    .select("*")
    .eq("conversation_id", conversationId)
    .order("created_at");

  return data || [];
}

export async function sendMessage(
  conversationId,
  senderId,
  message
) {
  return await supabase.from("messages").insert({
    conversation_id: conversationId,
    sender_id: senderId,
    message,
  });
}