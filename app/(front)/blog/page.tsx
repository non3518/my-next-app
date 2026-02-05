import NavBar from "@/components/Navbar"

export default async function BlogPage() {
  await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate a 2-second delay
  return (
    <>
      <div className="p-8">
        <h1 className="text-3xl font-bold">บทความ</h1>
        <p className="mt-4">
          ยินดีต้อนรับสู่หน้า Blog
        </p>
      </div>
    </>
  )
}
