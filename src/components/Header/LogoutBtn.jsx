/*import React from 'react'
import {useDispatch} from 'react-redux'
import authService from '../../appwrite/auth.js'
import {logout} from '../../store/authSlice.js'

function LogoutBtn() {
    const dispatch = useDispatch()
    const logoutHandler = () => {
        authService.logout().then(() => {
            dispatch(logout())
        })
    }
  return (
    <button
    className = 'px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200 text-red-500 bg-white border border-red-500 hover:bg-red-500 hover:text-white'
    onClick={logoutHandler}
    >Logout</button>
  )
}

export default LogoutBtn */

import React from 'react'
import {useDispatch} from 'react-redux'
import authService from '../../appwrite/auth.js'
import {logout} from '../../store/authSlice.js'

function LogoutBtn() {
    const dispatch = useDispatch()
    const logoutHandler = () => {
        authService.logout().then(() => {
            dispatch(logout())
        })
    }
  return (
    <button
    className = 'px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200 text-red-500 bg-white border border-red-500 hover:bg-red-500 hover:text-white'
    onClick={logoutHandler}
    >Logout</button>
  )
}

export default LogoutBtn