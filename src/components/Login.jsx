import React from 'react'
import { auth, provider, signInWithPopup, createOrUpdateUser } from '../firebase'


export default function Login() {
const handleGoogle = async () => {
try {
const result = await signInWithPopup(auth, provider)
const user = result.user
await createOrUpdateUser(user)
} catch (err) {
console.error(err)
alert('Sign in failed')
}
}


return (
<div className="login-screen">
<div className="login-card">
<h1>WhatsApp Clone</h1>
<p>Sign in to continue</p>
<button onClick={handleGoogle} className="btn">Sign in with Google</button>
</div>
</div>
)
}