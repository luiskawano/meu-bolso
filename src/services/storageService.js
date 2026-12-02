import { supabase } from './supabase';

export async function uploadAvatar(userId, asset) {
  const response = await fetch(asset.uri);
  const arrayBuffer = await response.arrayBuffer();
  const path = `${userId}/avatar.jpg`;

  const { error: uploadError } = await supabase.storage
    .from('avatars')
    .upload(path, arrayBuffer, {
      contentType: asset.mimeType || 'image/jpeg',
      upsert: true,
    });

  if (uploadError) return { error: uploadError };

  const { data } = supabase.storage.from('avatars').getPublicUrl(path);

  // o nome do arquivo é sempre o mesmo, então o ?v= força recarregar a foto nova
  const avatarUrl = `${data.publicUrl}?v=${Date.now()}`;

  const { data: updated, error } = await supabase.auth.updateUser({
    data: { avatar_url: avatarUrl },
  });

  return { user: updated?.user, avatarUrl, error };
}
