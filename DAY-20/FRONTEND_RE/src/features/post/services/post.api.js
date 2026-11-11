  import axios from "axios"


  const api = axios.create({
    baseURL:"http://localhost:5000",
    withCredentials:true

  })


  export async function getFeed(){
    const response = await api.get('/api/posts/feed')
    return response.data
  }

  //axios me direct frontend se data/ file nhi send kar sakte hai send karne ke liye hu use karte hai {form DATA} ke formate me

  export async function createPost(imageFile, caption){

      const formData = new FormData()

      formData.append("image", imageFile)
      formData.append("caption", caption)

      const response = await api.post("/api/posts", formData)

      return response.data
  }

  export async function likePost(postId){
    const response = await api.post("/api/posts/like/"+ postId)
    return response.data
  }

  export async function unLikePost(postId){
    const response = await api.post("/api/posts/unlike/"+ postId)
    return response.data
  }