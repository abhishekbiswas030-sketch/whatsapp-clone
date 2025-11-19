import React from 'react'


export default function Message({ msg, me }) {
return (
<div className={"message " + (me ? 'me' : 'them')}>
<div className="bubble">
<div className="text">{msg.text}</div>
</div>
</div>
)
}