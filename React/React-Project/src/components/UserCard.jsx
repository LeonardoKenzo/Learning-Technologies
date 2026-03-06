import React from "react"

const UserCard = React.memo(function UserCard({name, username}) {
    return (
        <div className="user">
            <h2>{name}</h2>
            <p>@{username}</p>
        </div>
    )
})

export default UserCard