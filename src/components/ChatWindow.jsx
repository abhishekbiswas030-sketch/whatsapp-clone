import React, { useEffect, useState, useRef } from 'react'
import { db, collection, addDoc, query, orderBy, onSnapshot, serverTimestamp, doc, setDoc, getDoc } from '../firebase'
import Message from './Message'


function chatIdFor(u1, u2) {
const a = u1.uid < u2.uid ? u1.uid : u2.uid
const b = u1.uid < u2.uid ? u2.uid : u1.uid
return `${a}_${b}`
}
export default function ChatWindow({ currentUser, chatWith }) {
const [messages, setMessages] = useState([])
const [text, setText] = useState('')
const messagesEnd = useRef(null)
const [chatId, setChatId] = useState(null)


useEffect(() => {
if (!chatWith) return
const id = chatIdFor(currentUser, chatWith)
setChatId(id)


const q = query(collection(db, 'chats', id, 'messages'), orderBy('createdAt'))
const unsub = onSnapshot(q, (snap) => {
const arr = []
snap.forEach(d => arr.push({ id: d.id, ...d.data() }))
setMessages(arr)
// scroll
setTimeout(() => messagesEnd.current?.scrollIntoView({ behavior: 'smooth' }), 50)
})
return () => unsub()
}, [chatWith])


const sendMessage = async (e) => {
e?.preventDefault()
if (!text.trim() || !chatWith) return
const id = chatIdFor(currentUser, chatWith)
// ensure chat doc exists
await setDoc(doc(db, 'chats', id), {
participants: [currentUser.uid, chatWith.uid],
updatedAt: serverTimestamp()
}, { merge: true })


await addDoc(collection(db, 'chats', id, 'messages'), {
text: text.trim(),
from: currentUser.uid,
to: chatWith.uid,
createdAt: serverTimestamp()
})
setText('')
}


if (!chatWith) {
return (
<div className="chat-window empty">
<h2>Select a user to start chat</h2>
</div>
)
}


return (
<div className="chat-window">
<div className="chat-header">
<img src={chatWith.photoURL || '/favicon.ico'} alt="p" />
<div>
    <div className="name">{chatWith.name}</div>
<div className="muted">{chatWith.email}</div>
</div>
</div>


<div className="messages-area">
{messages.map(m => (
<Message key={m.id} msg={m} me={currentUser.uid === m.from} />
))}
<div ref={messagesEnd} />
</div>
<form className="composer" onSubmit={sendMessage}>
<input value={text} onChange={e => setText(e.target.value)} placeholder={`Message ${chatWith.name}...`} />
<button type="submit" className="btn">Send</button>
</form>
</div>
)
}