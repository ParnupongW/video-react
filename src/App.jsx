import {useState, useEffect} from 'react'

function App() {
  const [ username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [token, setToken] = useState("")
  const [videos, setVideos] = useState([])
  const [title, setTitle] = useState("")
  const [views, setViews] = useState("")
  const [likes,setLikes] = useState("")
  const [message, setMessage] = useState("")

  useEffect(() => {
    loadVideos()
  }, [])
  async function loadVideos() {
    const response = await fetch("http://127.0.0.1:8000/videos")
    const data = await response.json()
    setVideos(data.videos)
  }
  async function login() {
    const formData = new URLSearchParams()
    formData.append("username", username)
    formData.append("password", password)
    const response = await fetch("http://127.0.0.1:8000/login", {
      method: "POST",
      headers: {"Content-Type": "application/x-www-form-urlencoded"},
      body: formData
    })
    if(response.status === 200){
      const data = await response.json()
      setToken(data.access_token)
    }
  }
  async function addVideo() {
    const response = await fetch("http://127.0.0.1:8000/videos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization":`Bearer ${token}`
      },
      body: JSON.stringify({
        title: title,
        views: Number(views),
        likes: Number(likes)
      })
    })
    if (response.status === 201){
      setMessage("เพิ่มสำเร็จ")
      loadVideos()
    } else{
      setMessage("เพิ่มไม่สำเร็จ (ต้องล็อคอินก่อน)")
    }
  }
  async function deleteVideo(id) {
    const response = await fetch(`http://127.0.0.1:8000/videos/${id}`,{
      method: "DELETE",
      headers:{
        "Authorization":`Bearer ${token}`
      },
    })
    if (response.status === 200){
      setMessage("ลบสำเร็จ")
      loadVideos()
    } else{
      setMessage("ลบไม่สำเร็จ (ต้องล็อคอิน)")
    }
  }
  return (
    <div>
      <h1>สถิติวิดีโอ</h1>
      <div>
        <input value={username} onChange={e => setUsername(e.target.value)} placeholder="username" />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="password" />
        <button onClick={login}>เข้าสู่ระบบ</button>
        {token && <span>เข้าสู่ระบบแล้ว</span>}
      </div>
      <div>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="ชื่อคลิป" />
        <input type="number" value={views} onChange={e => setViews(e.target.value)} placeholder="วิว" />
        <input type="number" value={likes} onChange={e => setLikes(e.target.value)} placeholder="ไลก์"/>
        <button onClick={addVideo}>เพิ่ม</button>
        <p>{message}</p>
      </div>
      <table>
        <thead>
          <tr>
            <th>ชื่อคลิป</th>
            <th>วิว</th>
            <th>ไลก์</th>
          </tr>
        </thead>
        <tbody>
          {videos.map(v => (
            <tr key={v.id}>
              <td>{v.title}</td>
              <td>{v.views}</td>
              <td>{v.likes}</td>
              <td><button onClick={() => deleteVideo(v.id)}>ลบ</button></td>
            </tr>
            ))}
        </tbody>
        </table>
    </div>
  ) 
}

export default App