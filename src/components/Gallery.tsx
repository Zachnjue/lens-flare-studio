const images = [
  {
    src: 'https://images.unsplash.com/photo-1593538116043-34a2c135a532?w=500&h=700&fit=crop',
    alt: 'Portrait of a woman with traditional face paint',
  },
  {
    src: 'https://images.unsplash.com/photo-1518531400342-8d762b17d1e4?w=500&h=700&fit=crop',
    alt: 'Giraffes against a sunset in the Maasai Mara',
  },
  {
    src: 'https://images.unsplash.com/photo-1547471080-7cc2d5d88e93?w=500&h=700&fit=crop',
    alt: 'A vibrant market scene in Marrakech',
  },
  {
    src: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=500&h=700&fit=crop',
    alt: 'An elephant in Amboseli National Park',
  },
  {
    src: 'https://images.unsplash.com/photo-1599338435137-33471b931a2c?w=500&h=700&fit=crop',
    alt: 'Close-up of a Maasai warrior',
  },
  {
    src: 'https://images.unsplash.com/photo-1536994329243-ca3c13876b32?w=500&h=700&fit=crop',
    alt: 'Aerial view of the winding roads of the Atlas Mountains',
  },
];

const Gallery = () => {
  return (
    <section className="container mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-center mb-8">Featured Work</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((image, index) => (
          <div key={index} className="overflow-hidden rounded-lg group">
            <img 
              src={image.src} 
              alt={image.alt} 
              className="w-full h-full object-cover aspect-[5/7] transform group-hover:scale-105 transition-transform duration-300 ease-in-out cursor-pointer"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
