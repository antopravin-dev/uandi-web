import { centers } from '@/app/data/centersData';
import { notFound } from 'next/navigation';

type PageProps = {
  params: Promise<{
    'center-slug': string;
  }>;
};

export async function generateStaticParams() {
  return centers.map((center) => ({
    'center-slug': center.slug,
  }));
}

export default async function CenterPage({ params }: PageProps) {
  const { 'center-slug': slug } = await params;
  const center = centers.find((c) => c.slug === slug);

  if (!center) {
    return notFound();
  }

  return (
    <div className="px-4 py-10 md:py-16 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
        <div className="w-full overflow-hidden rounded-2xl shadow-lg border border-gray-100">
          <img
            src={center.image}
            alt={center.name}
            className="w-full h-72 md:h-[28rem] object-cover"
          />
        </div>

        <div>
          <h1 className="text-3xl md:text-5xl font-bold mb-4" style={{ color: '#2c3e50' }}>
            {center.name}
          </h1>
          <p className="text-gray-700 leading-relaxed mb-6">
            {center.description}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="p-4 rounded-xl bg-white border border-gray-100 shadow-sm">
              <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">Established</p>
              <p className="text-base font-semibold">{center.established}</p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-gray-100 shadow-sm">
              <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">Location</p>
              <p className="text-base font-semibold">{center.location}</p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-gray-100 shadow-sm">
              <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">Children</p>
              <p className="text-base font-semibold">{center.stats}</p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-gray-100 shadow-sm">
              <p className="text-xs uppercase tracking-wide text-gray-500 mb-1">Rating</p>
              <p className="text-base font-semibold">★ {center.rating.toFixed(1)}</p>
            </div>
          </div>

          <div>
            <p className="text-sm uppercase tracking-wide text-gray-500 mb-2">Programs</p>
            <div className="flex flex-wrap gap-2">
              {center.programs.map((program) => (
                <span
                  key={program}
                  className="px-3 py-1 rounded-full text-sm bg-red-50 text-red-700 border border-red-100"
                >
                  {program}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Location Map */}
      {center.mapEmbedUrl && (
        <div className="mt-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: '#2c3e50' }}>
            Location
          </h2>
          <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-md">
            <iframe
              title={`${center.name} location`}
              src={center.mapEmbedUrl}
              width="100%"
              height="420"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full"
            />
          </div>
        </div>
      )}
    </div>
  );
}

