import Image from "next/image";

export default function HomePage() {
  return (
    <section className="text-center p-10">
      <h1 className="text-5xl font-bold text-green-900">🏛️ Historical Places of Pakistan</h1>
      <p className="mt-4 text-lg text-gray-700 max-w-2xl mx-auto">
        Pakistan is home to some of the world’s most fascinating historical landmarks,
        from Mughal-era forts to ancient Buddhist ruins.
      </p>
      <div className="mt-6 flex justify-center">
        <Image
          src="https://images.unsplash.com/photo-1578926375605-eaf7559b1458"
          alt="Lahore Fort"
          width={800}
          height={400}
          className="rounded-xl shadow-lg"
        />
      </div>
    </section>
  );
}
