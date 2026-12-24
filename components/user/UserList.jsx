'use client'
import React from 'react'
import { useEffect, useState } from 'react'
const UserList = () => {
    const [users, setUsers] = useState(
        []
    )
    useEffect(() => {
        let ignore = false
        fetch('https://dummyjson.com/users')
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Failed to load users: ${response.status}`)
                }
                return response.json()
            })
            .then((data) => {
                if (!ignore) {
                    setUsers(data.users)
                }
            })
            .catch((error) => {
                if (!ignore) {
                    console.error(error)
                }
            })
        return () => {
            ignore = true
        }
    }, [])
    return (
        <div>
            <h1>User List</h1>
            <ul>
                {users.map((user) => (
                    <li key={user.id} className="list-item " >
                        <div className="firstname-list-item">
                            <span>{user.id} {user.firstName}</span>
                        </div>
                      
                        
                    </li>
                ))}
            </ul>
        </div>
    )
}
export default UserList