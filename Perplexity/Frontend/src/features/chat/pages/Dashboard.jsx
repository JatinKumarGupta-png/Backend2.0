import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useChat } from '../hooks/useChat.js'

const Dashboard = () => {
  const chat = useChat()
  const [chatInput, setChatInput] = useState('')
  const [userMessage, setUserMessage] = useState('')

  const chats = useSelector((state)=> state.chat.chats)
  const currentChatId = useSelector((state)=> state.chat.currentChatId)


  useEffect(() => {
    chat.initializeSocketConnection()
  }, [])

  const handleSubmitMessage = (event)=>{
    event.preventDefault()

    const trimmedMessage = chatInput.trim()
    if(!trimmedMessage)  return

    setUserMessage(trimmedMessage)
    setChatInput('')
  }
  return (
    <main className="h-screen w-full flex bg-neutral-800">
      {user ? <div>Welcome, {user.name || 'User'}</div> : null}
    </main>
  )
}

export default Dashboard