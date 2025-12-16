'use client'

import { updateProfile } from '@/app/actions/index'
import { useState } from 'react'

export default function ProfileForm({ profile }: { profile: any }) {
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(formData: FormData) {
    setIsLoading(true)
    setMessage('')
    
    const result = await updateProfile(formData)
    
    if (result?.error) {
      setMessage('❌ Error: ' + result.error)
    } else {
      setMessage('✅ Success! Profile updated.')
    }
    setIsLoading(false)
  }

  return (
    <form action={handleSubmit} className="flex flex-col gap-5 border p-8 rounded-xl bg-white dark:bg-gray-800 shadow-md">
      
      <input type="hidden" name="existingAvatar" value={profile?.avatar_url || ''} />

      {/* Bagian Foto Profil */}
      <div className="flex flex-col items-center mb-2">
        {profile?.avatar_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img 
              src={profile.avatar_url} 
              alt="Avatar" 
              className="w-32 h-32 rounded-full object-cover border-4 border-blue-100 shadow-sm"
            />
        ) : (
            <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">No Photo</div>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Upload New Photo</label>
        <input type="file" name="avatar" accept="image/*" className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
      </div>

      <div className="flex flex-col gap-2">
          <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Full Name</label>
          <input 
            name="fullName" 
            defaultValue={profile?.full_name || ''} 
            className="border p-3 rounded-lg dark:bg-gray-700 dark:text-white" 
            required 
          />
      </div>

      <div className="flex flex-col gap-2">
          <label className="text-sm font-bold text-gray-700 dark:text-gray-300">Address</label>
          <textarea 
            name="address" 
            defaultValue={profile?.address || ''} 
            className="border p-3 rounded-lg dark:bg-gray-700 dark:text-white"
            rows={3} 
          />
      </div>

      <div className="flex flex-col gap-2">
          <label className="text-sm font-bold text-gray-700 dark:text-gray-300">No KTP</label>
          <input 
            name="ktpNumber" 
            type="text" 
            defaultValue={profile?.ktp_number || ''} 
            className="border p-3 rounded-lg dark:bg-gray-700 dark:text-white" 
          />
      </div>

      <button 
        type="submit" 
        disabled={isLoading}
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg mt-4 disabled:opacity-50 transition-all"
      >
        {isLoading ? 'Saving...' : 'Save Changes'}
      </button>

      {message && <p className="mt-2 text-center font-medium">{message}</p>}
    </form>
  )
}