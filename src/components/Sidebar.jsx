import React, { useEffect, useState } from 'react'
import { db, collection, onSnapshot, query, orderBy } from '../firebase'


export default function Sidebar({ user, onSignOut, onSelectUser }) {
const [users, setUsers] = useState([])


useEffect(() => {
const q = query(collection(db, 'users'), orderBy('name'))
const unsub = onSnapshot(q, (snap) => {
const list = []
snap.forEach(doc => list.push({ id: doc.id, ...doc.data() }))
setUsers(list.filter(u => u.uid !== user.uid))
})
return () => unsub()
}, [user.uid])


return (
<div className="sidebar">
<div className="sidebar-header">
<div className="profile">
<img src={user.photoURL || '/favicon.ico'} alt="me" />
<div>
<div className="name">{user.displayName}</div>
<div className="email">{user.email}</div>
</div>
</div>
<button onClick={onSignOut} className="btn small">Sign out</button>
</div>


<div className="users-list">
{users.length === 0 && <div className="muted">No other users yet</div>}
{users.map(u => (
<div className="user-row" key={u.uid} onClick={() => onSelectUser(u)}>
<img src={u.photoURL || '/favicon.ico'} alt="avatar" />
<div className="user-info">
<div className="user-name">{u.name}</div>
<div className="user-email muted">{u.email}</div>
</div>
</div>
))}
</div>
</div>
)
}