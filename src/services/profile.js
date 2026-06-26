import { supabase } from "./supabase";

export async function getProfiles(currentUserId) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .neq("id", currentUserId)
    .order("created_at");

  return { data, error };
}

export async function getMyProfile(id) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", id)
    .single();

  return { data, error };
}