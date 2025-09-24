import Image from "next/image";

export default function PlacesPage() {
  const places = [
    {
      name: "Lahore Fort",
      img: "https://images.unsplash.com/photo-1600522713974-75eb6b70d433",
    },
    {
      name: "Badshahi Mosque",
      img: "https://images.unsplash.com/photo-1589308078054-8324e1ef1c59",
    },
    {
      name: "Mohenjo-Daro",
      img: "https://images.unsplash.com/photo-1648482517776-24f1525c5e8b",
    },
  ];

  return (
    <section className="p-10 text-center">
      <h2 className="text-4xl font-bold text-green-900 mb-6">Famous Historical Places</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {places.map((place, idx) => (
          <div key={idx} className="shadow-lg rounded-xl overflow-hidden">
            <Image
              src={place.img}
              alt={place.name}
              width={400}
              height={250}
              className="w-full h-60 object-cover"
            />
            <h3 className="text-2xl font-semibold mt-2">{place.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
