import { useState } from 'react'
import type { User } from '@/types'

export const useUser = () => {
  const [user, setUser] = useState<User | null>(null)

  const login = (info: User) => {
    setUser(info)
  }

  return { user, login }
}