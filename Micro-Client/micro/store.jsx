import { atom, useAtom } from 'jotai'
import { atomWithStorage } from 'jotai/utils'

export const textAtom = atom('hello')
export const uppercaseAtom = atom(
  (get) => get(textAtom).toUpperCase(),
  (set) => get(textAtom),
)

export const AccessTokenValid = atomWithStorage('AccessTokenValid', false)
export const LoggedIn = atomWithStorage('LoggedIn', false)
export const JWT_access = atomWithStorage('JWT_access', null)
export const JWT_refresh = atomWithStorage('JWT_refresh', null)
export const UserData = atomWithStorage('UserData', {})
export const UserUrls = atom('Hi')