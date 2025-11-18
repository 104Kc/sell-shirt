import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative flex min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">

      {/* 🔹 Navbar ด้านบน */}
      <nav className="absolute top-0 left-0 w-full flex justify-between items-center px-10 py-6">
        <Link href="/">
          <h1 className="text-3xl font-bold text-white cursor-pointer">
            Sell-Shirt
          </h1>
        </Link>

        <Link href="/login">
          <button className="bg-white text-purple-900 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition shadow-md">
            เข้าสู่ระบบ
          </button>
        </Link>
      </nav>

      {/* 🔹 เนื้อหาหลัก */}
      <div className="flex-1 flex flex-col justify-center px-12 lg:px-20 mt-20">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-8">
            <Image src="/next.svg" alt="Logo" width={60} height={60} className="dark:invert" />
            <h1 className="text-5xl font-bold text-white">Sell-Shirt</h1>
          </div>

          <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            ยินดีต้อนรับสู่<br />แพลตฟอร์มขายเสื้อ<br />ออนไลน์
          </h2>

          <p className="text-xl text-gray-200 mb-8 leading-relaxed">
            สร้างร้านค้าออนไลน์ของคุณได้ง่ายๆ ด้วย Next.js 
            พร้อมระบบจัดการสินค้า การชำระเงิน และจัดส่งที่ครบครัน
          </p>
        </div>
      </div>

    </main>
  );
}
