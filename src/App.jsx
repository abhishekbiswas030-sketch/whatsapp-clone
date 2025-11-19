// import React, { useEffect, useState } from 'react'
// import { auth, provider, signInWithPopup, signOut, onAuthStateChanged, createOrUpdateUser } from './firebase'
// import Login from './components/Login'
// import Sidebar from './components/Sidebar'
// import ChatWindow from './components/ChatWindow'


// export default function App() {
// const [user, setUser] = useState(null)
// const [activeChatWith, setActiveChatWith] = useState(null)


// useEffect(() => {
// const unsub = onAuthStateChanged(auth, async (u) => {
// if (u) {
// await createOrUpdateUser(u)
// setUser(u)
// } else {
// setUser(null)
// }
// })
// return () => unsub()
// }, [])


// if (!user) return <Login />


// return (
// <div className="app-root">
// <Sidebar
// user={user}
// onSignOut={() => signOut(auth)}
// onSelectUser={(u) => setActiveChatWith(u)}
// />
// <ChatWindow currentUser={user} chatWith={activeChatWith} />
// </div>
// )
// }

//

import React, { useEffect, useState } from 'react'
import { auth, signOut, onAuthStateChanged, createOrUpdateUser } from './firebase'
import Login from './components/Login'
import Sidebar from './components/Sidebar'
import ChatWindow from './components/ChatWindow'

export default function App() {
  const [user, setUser] = useState(null)
  const [activeChatWith, setActiveChatWith] = useState(null)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (u) {
        await createOrUpdateUser(u)
        setUser(u)
      } else {
        setUser(null)
      }
    })
    return () => unsub()
  }, [])

  if (!user) return <Login />

  return (
    <div className="app-root">
      <Sidebar
        user={user}
        onSignOut={async () => {
          await signOut(auth);     // log out user
          setUser(null);           // clear state
          setActiveChatWith(null); // reset chat screen
        }}
        onSelectUser={(u) => setActiveChatWith(u)}
      />
      <ChatWindow currentUser={user} chatWith={activeChatWith} />
    </div>
  )
}
