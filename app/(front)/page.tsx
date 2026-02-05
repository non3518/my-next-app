import Image from 'next/image'
import NavBar from '@/components/Navbar'

async function getUsers() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  return res.json()
}

export default async function App() {
  const users = await getUsers()
  console.log(users)

  return (

    <div className="p-8">
      <Image
        src="/Screenshot.png"
        alt="Screenshot"
        width={600}
        height={400}
        style={{ width: '80%', height: 'auto' }}
      />
      {/* <img src="Screenshot.png" /> */}
      <h1 className="text-3xl text-indigo-700 animate-bounce">รายชื่อผู้ใช้</h1>
      <ul className="list-disc pl-7">
        {users.map((user: any) => (
          <li key={user.id}>
            {user.name} ({user.email})
          </li>
        ))}
      </ul>
    </div>
  )
}
