const AboutPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
        <img 
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=faces"
          alt="Portrait of the photographer, Jelani Okoro"
          className="w-48 h-48 md:w-60 md:h-60 rounded-full object-cover shadow-lg"
        />
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-bold mb-2">About Jelani Okoro</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">Photographer & Storyteller</p>
        </div>
      </div>
      <div className="prose dark:prose-invert max-w-none mx-auto mt-12 text-lg">
        <p>
          My name is Jelani Okoro, and I am a visual storyteller based in the heart of Nairobi, Kenya. 
          For me, photography is not just about capturing an image; it's about seizing a moment, a feeling, an entire narrative within a single frame.
        </p>
        <p>
          Born and raised with the breathtaking landscapes of the Great Rift Valley as my backyard, I developed a deep appreciation for the beauty of nature and the vibrant cultures that thrive within it. My work is a celebration of Africa—its people, its wildlife, and its untold stories. I strive to create images that are both authentic and evocative, offering a glimpse into the soul of this continent.
        </p>
        <p>
          From the bustling streets of Lagos to the serene plains of the Serengeti, my journey has taken me across this incredible continent. Whether I'm shooting a candid portrait, a dramatic landscape, or a dynamic cultural event, my goal is always the same: to create a powerful connection between the viewer and the subject. Thank you for visiting my portfolio. I hope my work inspires you.
        </p>
      </div>
    </div>
  );
};

export default AboutPage;
