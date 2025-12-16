import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import ProfileForm from './profile-form'
import { signout } from '@/app/actions/index'

export default async function Home() {
  const supabase = await createClient()

  // 1. Cek User Session
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error || !user) {
    redirect('/login')
  }

  // 2. Fetch Profile Data
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  return (
    <main className="flex min-h-screen flex-col items-center py-12 px-4 bg-gray-100 dark:bg-black">
      <div className="w-full max-w-2xl">
        <div className="flex justify-between items-center mb-8 bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
            <div>
                <h1 className="text-2xl font-bold dark:text-white">User Dashboard</h1>
                <p className="text-gray-500 text-sm">{user.email}</p>
            </div>
            <form action={signout}>
                <button className="bg-red-100 hover:bg-red-200 text-red-600 font-semibold py-2 px-4 rounded transition-colors">
                    Sign Out
                </button>
            </form>
        </div>
        
        <ProfileForm profile={profile} />
      </div>
    </main>
  )
}