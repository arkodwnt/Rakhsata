import { Link } from "react-router-dom";

export default function Card({ image, title, description, link }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition overflow-hidden">
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover"
      />

      <div className="p-5 flex flex-col h-full">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {title}
        </h3>
        <p className="text-gray-600 flex-grow">{description}</p>

        <Link
          to={link}
          className="mt-4 inline-block px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition self-start"
        >
          Baca Selengkapnya →
        </Link>
      </div>
    </div>
  );
}
