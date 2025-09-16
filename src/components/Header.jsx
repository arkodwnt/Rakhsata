import headerImage from '../assets/bg-header.jpg';

export default function Header() {
  return (
    <header
      className="relative h-[30vh] my-10 flex items-center justify-center text-center text-white"
      style={{
        backgroundImage: `url(${headerImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="relative z-10 px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Skyvance News Portal</h1>
        <p className="text-lg md:text-2xl text-gray-200 max-w-2xl mx-auto">Dapatkan berita terbaru, terpercaya, dan ringkas hanya di satu tempat.</p>
      </div>
    </header>
  );
}
