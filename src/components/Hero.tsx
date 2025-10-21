const Hero = () => {
  return (
    <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-white">
      <div className="absolute inset-0 bg-black/50 z-10"></div>
      <img 
        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop"
        alt="A stunning portrait"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="relative z-20 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Capturing Moments, Creating Art</h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">Explore the world through my lens. Based in Nairobi, Kenya, capturing the soul of Africa and beyond.</p>
      </div>
    </section>
  );
};

export default Hero;
