'use server'

import { createClient } from '@/utils/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

// 1. Register Action
export async function signup(formData: FormData) {
  const supabase = await createClient()
  
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const fullName = formData.get('fullName') as string

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  })

  if (error) {
    console.error('Signup Error:', error)
    return redirect('/login?message=Signup failed: ' + error.message)
  }

  // Insert ke tabel profiles jika user berhasil dibuat
  if (data.user) {
    await supabase.from('profiles').insert({
        id: data.user.id,
        full_name: fullName
    })
  }

  revalidatePath('/', 'layout')
  redirect('/')
}

// 2. Login Action
export async function login(formData: FormData) {
  const supabase = await createClient()

  const email = formData.get('email') as string
  const password = formData.get('password') as string

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    console.error('Login Error:', error)
    return redirect('/login?message=Login failed: ' + error.message)
  }

  revalidatePath('/', 'layout')
  redirect('/')
}

// 3. Logout Action
export async function signout() {
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect('/login')
}

// 4. Update Profile Action
export async function updateProfile(formData: FormData) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
      return { error: 'Unauthorized' }
  }

  const fullName = formData.get('fullName') as string
  const address = formData.get('address') as string
  const ktpNumber = formData.get('ktpNumber') as string
  const file = formData.get('avatar') as File
  
  let avatarUrl = formData.get('existingAvatar') as string

  // Handle Upload Foto
  if (file && file.size > 0) {
    const fileName = `${user.id}-${Date.now()}`
    
    // Upload file
    const { error: uploadError } = await supabase
      .storage
      .from('avatars')
      .upload(fileName, file)

    if (uploadError) {
      return { error: 'Upload failed: ' + uploadError.message }
    }
    
    // Dapatkan Public URL
    const { data: publicUrlData } = supabase
      .storage
      .from('avatars')
      .getPublicUrl(fileName)
      
    avatarUrl = publicUrlData.publicUrl
  }

  // Update Database
  const { error } = await supabase
    .from('profiles')
    .upsert({
      id: user.id,
      full_name: fullName,
      address: address,
      ktp_number: ktpNumber,
      avatar_url: avatarUrl,
      updated_at: new Date().toISOString()
    })

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/')
  return { success: true, message: 'Profile updated successfully' }
}