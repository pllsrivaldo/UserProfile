import { login, signup } from '@/app/actions/index'

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ message: string }>
}) {
  const { message } = await searchParams

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 bg-gray-50 dark:bg-gray-900">
      <form className="flex flex-col gap-4 w-full max-w-md border p-8 rounded-lg bg-white dark:bg-gray-800 shadow-xl">
        <h1 className="text-3xl font-bold mb-4 text-center dark:text-white">Welcome</h1>
        
        {message && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4">
            {message}
          </div>
        )}

        <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold dark:text-gray-300" htmlFor="email">Email</label>
            <input 
                name="email" 
                type="email" 
                required 
                className="border p-3 rounded dark:bg-gray-700 dark:text-white dark:border-gray-600 focus:ring-2 focus:ring-blue-500 outline-none" 
                placeholder="you@example.com"
            />
        </div>
        
        <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold dark:text-gray-300" htmlFor="password">Password</label>
            <input 
                name="password" 
                type="password" 
                required 
                className="border p-3 rounded dark:bg-gray-700 dark:text-white dark:border-gray-600 focus:ring-2 focus:ring-blue-500 outline-none" 
                placeholder="••••••••"
            />
        </div>
        
        <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold dark:text-gray-300" htmlFor="fullName">Full Name (Only for Register)</label>
            <input 
                name="fullName" 
                type="text" 
                className="border p-3 rounded dark:bg-gray-700 dark:text-white dark:border-gray-600 focus:ring-2 focus:ring-blue-500 outline-none" 
                placeholder="John Doe"
            />
        </div>

        <div className="flex gap-4 mt-6">
          <button 
            formAction={login as any} 
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded transition-colors"
          >
            Log In
          </button>
          <button 
            formAction={signup as any} 
            className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded transition-colors"
          >
            Sign Up
          </button>
        </div>
      </form>
    </div>
  )
}