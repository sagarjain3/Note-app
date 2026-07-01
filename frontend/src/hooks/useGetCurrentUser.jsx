import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { getUser } from '../features/auth/authService.js'
import { setUser, setAuthChecked } from '../features/auth/authSlice.js'

function useGetCurrnetUser() {
    const dispatch = useDispatch()

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const result = await getUser()
                dispatch(setUser(result))
            } catch (error) {
                console.log(error)
            } finally {
                dispatch(setAuthChecked(true))
            }
        }

        fetchUser()
    }, [])
}

export default useGetCurrnetUser