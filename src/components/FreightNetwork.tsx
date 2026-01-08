export default function FreightNetwork() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-12 text-center text-4xl font-bold">
        Join a Network Managing 500K+ Tons of Cargo Annually
      </h1>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Shippers Card */}
        <div className="group relative">
          <div className="relative h-[400px] overflow-hidden">
            <img
              src="/images/cariers_img.jpg"
              alt="Two professionals discussing logistics in a warehouse"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="bg-black p-8 text-white">
            <h2 className="mb-4 text-3xl font-semibold">Shippers</h2>
            <p className="mb-6 text-gray-300">
              Whether you&apos;re a small business or a large enterprise, we
              have the software and solutions that you can tailor to your
              business to easily drive improvements.
            </p>
            <a
              href="#"
              className="inline-block border-b-2 border-white text-white transition-colors hover:border-gray-300 hover:text-gray-300"
            >
              Tell me more
            </a>
          </div>
        </div>

        {/* Carriers Card */}
        <div className="group relative">
          <div className="relative h-[400px] overflow-hidden">
            <img
              src="/images/loader_truck.jpg"
              alt="Freight carrier standing by a truck"
              className="h-full w-full object-cover object-right"
            />
          </div>
          <div className="bg-black p-8 text-white">
            <h2 className="mb-4 text-3xl font-semibold">Carriers</h2>
            <p className="mb-6 text-gray-300">
              With upfront pricing, instant booking, 24/7 support, and facility
              ratings, toffreight puts you in the driver&apos;s seat. Global
              shipping with comprehensive network coverage.
            </p>
            <a
              href="#"
              className="inline-block border-b-2 border-white text-white transition-colors hover:border-gray-300 hover:text-gray-300"
            >
              Tell me more
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
