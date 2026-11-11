import React ,{useEffect} from 'react'
import "../style/feed.scss"
import {usePost} from "../hooks/usePost"
import Post from "../components/post"
import Nav from '../../shared/components/Nav'

const feed = () => {
    const {feed ,loading,handleGetFeed,handleLike,handleUnLike}= usePost()

    useEffect(()=>{
        handleGetFeed()
    }, [])
    if(loading || !feed){
        return (<main><h1>Feed is Loading....</h1></main>)
    }
  return (
    <main className='feed-page'>
           <Nav/>
        <div className="feed">
            <div className="posts">
              {feed.map(post=>{
                return <Post user={post.user} post={post} loading={loading} handleLike={handleLike} handleUnLike={handleUnLike} />
              })}
            </div>
        </div>
    </main>
  )
}

export default feed