import { initializeSocketConnection } from '../service/chat.socket.js'
import { sendMessage,getChats,getMessage,deleteChat, } from '../service/chat.api.js'
import { setChats, setCurrentChatId, setError,setLoading,createNewChat,addNewMessage} from '../chat.slice.js'
import { useDispatch } from 'react-redux'


export const useChat = () => {

    const dispatch = useDispatch()

    async function handleSendMessage({message,chatId}){
        dispatch(setLoading(true))
        const data = await sendMessage({message, chatId}) 
        const {chat , aiMessage} = data
        dispatch(createNewChat({
            chatId: chat._id,
            title: chat.title
        }))
        dispatch(addNewMessage({
            chatId:chat._id,
            content: message,
            role:"user"
        }))
        dispatch(addNewMessage({
            chatId: chat._id,
            content: aiMessage.content,
            role: aiMessage.role,
        }))
        dispatch(setCurrentChatId(chat._id))

    }
    return {
        initializeSocketConnection,
        handleSendMessage

    }
}

//ai jo response deta hai  wo md(mark down formete) form me response deta hai