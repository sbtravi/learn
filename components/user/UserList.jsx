'use client'
import React from 'react'
import { useEffect, useState } from 'react'
const UserList = () => {
    const [users, setUsers] = useState(
        []
    )
    const handleGetUsers = async () => {
        try{
            const response = await fetch('https://dummyjson.com/users')
        const data = await response.json()
        setUsers(data.users)
        console.log(data.users)
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(() => {
        handleGetUsers()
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