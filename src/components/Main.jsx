import Card from './Card';
import news1 from '../assets/news-card-1.jpg';
import news2 from '../assets/news-card-2.jpg';

export default function Main() {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-12">
        <div className="relative rounded-2xl overflow-hidden shadow-md">
          <img src={news1} alt="Main News" className="w-full h-72 object-cover" />
          <div className="absolute inset-0 flex flex-col justify-end p-6">
            <span className="bg-red-600 text-white text-xs px-2 py-1 rounded mb-2 w-fit">HOT</span>
            <h2 className="text-2xl md:text-3xl font-bold text-white">Top 10 orang paling serius</h2>
            <p className="text-gray-200 text-sm mt-2">Dec 21, 2015 • by Admin</p>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-white border-b-2 border-red-600 mb-4">Sering di Omongin</h3>
          <div className="grid gap-6 md:grid-cols-2">
            <Card image={news1} title="Tips langgeng Pacaran" description="lorem ipsum aksaksnajsjasjbajsbajsbajsb" link="/news" />
            <div className="space-y-4">
              <Card image={news2} title="Cara Diet" description="Lorem Ipsum sbasbabsabsjabs" link="/news" />
              <Card image={news1} title="Gempar ternyata Atta.." description="Lorem Ipsum asbabsjabsjas" link="/news" />
              <Card image={news2} title="Kenapa Bumi Bulat?" description="Lorem ipsum bshashabs" link="/news" />
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-gray-800 border-b-2 border-blue-600 mb-4">BUSINESS</h3>
          <div className="space-y-6">
            <Card image={news1} title="Tips and Trick Menjadi CEO " description="kskaskajsasjashjasjahs" link="/news" />
            <Card image={news2} title="pemain Game Roblox Meningkat " description="Bang minta robux" link="/news" />
          </div>
        </div>
      </div>

      <aside className="space-y-8">
        <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 shadow-xl hover:shadow-2xl rounded-xl p-5 transition">
          <h4 className="font-semibold mb-4 text-gray-800">Follow Us</h4>
          <div className="grid gap-3">
            <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              🔵 Facebook <span className="ml-auto text-xs">1.4K Likes</span>
            </button>
            <button className="flex items-center gap-2 bg-sky-500 text-white px-4 py-2 rounded-lg hover:bg-sky-600 transition">
              🐦 Twitter <span className="ml-auto text-xs">1.1K Followers</span>
            </button>
            <button className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition">
              ▶️ YouTube <span className="ml-auto text-xs">5.6K Subs</span>
            </button>
            <button className="flex items-center gap-2 bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition">
              📸 Instagram <span className="ml-auto text-xs">500 Followers</span>
            </button>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 via-white to-teal-50 shadow-xl hover:shadow-2xl rounded-xl p-5 transition">
          <h4 className="font-semibold mb-4 text-gray-800">Email Newsletter</h4>
          <p className="text-gray-600 text-sm mb-3">Subscribe to receive inspiration, ideas, and news in your inbox</p>
          <input type="email" placeholder="Email address" className="w-full border rounded-lg px-3 py-2 text-sm mb-3 focus:ring-2 focus:ring-blue-400" />
          <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">Submit</button>
        </div>
      </aside>
    </main>
  );
}
