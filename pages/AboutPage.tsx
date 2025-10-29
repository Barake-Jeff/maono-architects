import React from 'react';
import MediaBetweenText from '../components/fancy/MediaBetweenText';

const AboutPage: React.FC = () => {
  return (
    <div className="py-20 lg:py-32">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-light tracking-tighter mb-12 text-center">
          About MAONO
        </h1>

        <div className="text-lg text-zinc-700 leading-relaxed space-y-8">
          <p>
            Maono is a curated platform dedicated to showcasing the finest in architecture, design, and art. We believe in the power of aesthetics to shape our world and inspire our lives. Our mission is to bring together a community of creators and connoisseurs, providing a space where exceptional work can be discovered and celebrated.
          </p>
          <p>
            Founded in 2025, Maono began as a simple journal for sharing inspiring projects. It has since grown into a global destination for design professionals and enthusiasts alike. We feature a diverse range of projects, from residential and commercial architecture to furniture, lighting, and objects of art.
          </p>
        </div>

        <div className="my-20">
           <MediaBetweenText
                firstText="Our philosophy is rooted in"
                secondText="a deep appreciation for craftsmanship."
                mediaUrl="https://picsum.photos/seed/about1/400/300"
                className="text-3xl md:text-5xl font-light tracking-tighter text-center"
                mediaContainerClassName="w-full h-[50px] sm:h-[150px] overflow-hidden mx-2 sm:mx-4"
                mediaWidths={{ mobile: '80px', desktop: '240px' }}
            />
        </div>

        <div className="text-lg text-zinc-700 leading-relaxed space-y-8">
          <p>
            Each project on Maono is carefully selected by our editorial team for its quality, innovation, and timeless appeal. We strive to tell the stories behind the designs, highlighting the creative process and the vision of the artists and architects who bring them to life.
          </p>
          <p>
            Beyond a showcase, Maono is also a marketplace. Our Store features a curated selection of products from the designers and brands we admire, allowing our audience to bring a piece of exceptional design into their own homes.
          </p>
        </div>

        <div className="my-20 py-16 border-y border-zinc-200 text-center">
            <h2 className="text-3xl font-light mb-4">Join Our Community</h2>
            <p className="max-w-2xl mx-auto text-zinc-600 mb-8">
                Whether you're a professional looking for inspiration, a student of design, or simply someone who appreciates beauty, we invite you to explore Maono. Subscribe to our newsletter for the latest stories and product launches, and follow us on social media to stay connected.
            </p>
            <button className="px-12 py-3 border border-zinc-300 hover:border-zinc-800 transition-colors duration-300">
                Sign Up
            </button>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;

