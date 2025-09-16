import Photo from '../assets/news-card-1.jpg';

const News = () => {
  const upNext = [
    {
      image: Photo,
      title: 'Judul',
      desc: ' Lorem ipsum dolor sit, amet consectetur adipisicing elit. Omnis blanditiis mollitia sequi. A, velit animi? Vel ea et numquam. Sunt iste voluptas corporis numquam minima dolor nisi rerum animi consequatur? Lorem ipsum dolor sit,',
      link: '/news/detail/1',
    },
    {
      image: Photo,
      title: 'Judul',
      desc: ' Lorem ipsum dolor sit, amet consectetur adipisicing elit. Omnis blanditiis mollitia sequi. A, velit animi? Vel ea et numquam. Sunt iste voluptas corporis numquam minima dolor nisi rerum animi consequatur? Lorem ipsum dolor sit,',
      link: '/news/detail/2',
    },
    {
      image: Photo,
      title: 'Judul',
      desc: ' Lorem ipsum dolor sit, amet consectetur adipisicing elit. Omnis blanditiis mollitia sequi. A, velit animi? Vel ea et numquam. Sunt iste voluptas corporis numquam minima dolor nisi rerum animi consequatur? Lorem ipsum dolor sit,',
      link: '/news/detail/3',
    },
  ];
  return (
    <div>
      <div className="mx-50">
        <div className="mx-50 my-10 w-200 text-center">
          <p className="text-4xl font-bold">
            PP Pemuda Muhammadiyah Apresiasi Kinerja <br /> Polri Tangani Rentetan Demo
          </p>
          <p className="text-xl my-3">Rakhmad Hidayatulloh Permana - TheZine</p>
          <p className="my-3">Minggu, 14 Sep 2025 13:46 WIB</p>
          <img className="w-200 h-auto" src={Photo} alt="" />
          <p className="text-left my-2">Source:</p>
          <p className="w-200 text-left text-xl">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Omnis blanditiis mollitia sequi. A, velit animi? Vel ea et numquam. Sunt iste voluptas corporis numquam minima dolor nisi rerum animi consequatur? Lorem ipsum dolor sit,
            amet consectetur adipisicing elit. Vitae, aliquam? Debitis, temporibus reprehenderit! Aut assumenda quos dolorem aperiam neque! Facere quos fugiat facilis, at aut laborum itaque eaque. Reiciendis, asperiores. Lorem ipsum dolor
            sit amet consectetur adipisicing elit. Dicta laboriosam blanditiis alias corporis, aspernatur animi consectetur aut voluptatibus atque debitis, temporibus omnis explicabo ipsam fugit commodi libero? Totam, laborum voluptates.
            <br />
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Omnis blanditiis mollitia sequi. A, velit animi? Vel ea et numquam. Sunt iste voluptas corporis numquam minima dolor nisi rerum animi consequatur? Lorem ipsum dolor sit,
            amet consectetur adipisicing elit. Vitae, aliquam? Debitis, temporibus reprehenderit! Aut assumenda quos dolorem aperiam neque! Facere quos fugiat facilis, at aut laborum itaque eaque. Reiciendis, asperiores. Lorem ipsum dolor
            sit amet consectetur adipisicing elit. Dicta laboriosam blanditiis alias corporis, aspernatur animi consectetur aut voluptatibus atque debitis, temporibus omnis explicabo ipsam fugit commodi libero? Totam, laborum voluptates.
            <br />
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Omnis blanditiis mollitia sequi. A, velit animi? Vel ea et numquam. Sunt iste voluptas corporis numquam minima dolor nisi rerum animi consequatur? Lorem ipsum dolor sit,
            amet consectetur adipisicing elit. Vitae, aliquam? Debitis, temporibus reprehenderit! Aut assumenda quos dolorem aperiam neque! Facere quos fugiat facilis, at aut laborum itaque eaque. Reiciendis, asperiores. Lorem ipsum dolor
            sit amet consectetur adipisicing elit. Dicta laboriosam blanditiis alias corporis, aspernatur animi consectetur aut voluptatibus atque debitis, temporibus omnis explicabo ipsam fugit commodi libero? Totam, laborum voluptates.
          </p>
        </div>
        <div className="text-center">
          <p>Seberapa Puas Anda Dengan Berita Ini?</p>
          <div className="rating">
            <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="1 star" />
            <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="2 star" defaultChecked />
            <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="3 star" />
            <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="4 star" />
            <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="5 star" />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <section>
          <h1 className="text-3xl font-bold text-gray-100 border-b-4 border-blue-600 pb-2">Latest News</h1>

          <div className="grid gap-6 mt-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white rounded-xl shadow hover:shadow-lg overflow-hidden">
              <img src={Photo} alt="" className="w-full h-40 object-cover" />
              <div className="p-4">
                <h2 className="font-semibold text-gray-800">Desak RUU Perampasan Asset</h2>
                <p className="text-sm text-gray-500 mt-2">
                  {' '}
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Omnis blanditiis mollitia sequi. A, velit animi? Vel ea et numquam. Sunt iste voluptas corporis numquam minima dolor nisi rerum animi consequatur? Lorem ipsum dolor
                  sit,
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow hover:shadow-lg overflow-hidden">
              <img src={Photo} alt="" className="w-full h-40 object-cover" />
              <div className="p-4">
                <h2 className="font-semibold text-gray-800">Spongeboob ternyata hidup di air</h2>
                <p className="text-sm text-gray-500 mt-2">
                  {' '}
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Omnis blanditiis mollitia sequi. A, velit animi? Vel ea et numquam. Sunt iste voluptas corporis numquam minima dolor nisi rerum animi consequatur? Lorem ipsum dolor
                  sit,
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow hover:shadow-lg overflow-hidden">
              <img src={Photo} alt="" className="w-full h-40 object-cover" />
              <div className="p-4">
                <h2 className="font-semibold text-gray-800">Pacitan Kota 1001 Goa</h2>
                <p className="text-sm text-gray-500 mt-2">
                  {' '}
                  Lorem ipsum dolor sit, amet consectetur adipisicing elit. Omnis blanditiis mollitia sequi. A, velit animi? Vel ea et numquam. Sunt iste voluptas corporis numquam minima dolor nisi rerum animi consequatur? Lorem ipsum dolor
                  sit,
                </p>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-gray-100 border-b-2 border-gray-600 pb-2">Up Next</h2>
          <div className="mt-6 space-y-4">
            {upNext.map((item, idx) => (
              <a key={idx} href={item.link} className="flex items-center gap-4 bg-white p-3 rounded-lg shadow hover:shadow-md transition">
                <img src={item.image} alt={item.title} className="w-28 h-20 object-cover rounded-lg" />
                <div>
                  <h5 className="font-medium text-gray-800 line-clamp-2">{item.title}</h5>
                  <p className="text-sm text-gray-500 line-clamp-2">{item.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default News;
