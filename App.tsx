import React, { useState } from 'react';
import type { Project } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import ProjectCard from './components/ProjectCard';
import AboutPage from './pages/AboutPage';

const allProjects: Project[] = [
  { id: 1, imageUrl: 'https://res.cloudinary.com/ddfa67uba/image/upload/v1761648456/house1_uon9bo.jpg', category: 'RESIDENCE', date: 'OCT 27, 2025', title: 'Sint-Amands Residence', author: 'by Max Luciano Geld', featured: true },
  { id: 2, imageUrl: 'https://res.cloudinary.com/ddfa67uba/image/upload/v1761649152/house3_lq0tv7.jpg', category: 'ARCHITECTURE', date: 'OCT 27, 2025', title: 'Patio House', author: 'by Arquitectura-G' },
  { id: 3, imageUrl: 'https://picsum.photos/seed/c3/800/600', category: 'ARCHITECTURE', date: 'OCT 26, 2025', title: 'MMJYSV', author: 'by Sasha Hamolin' },
  { id: 4, imageUrl: 'https://res.cloudinary.com/ddfa67uba/image/upload/v1761648888/house2_jn639a.jpg', category: 'INTERIORS', date: 'OCT 25, 2025', title: 'Olanduô', author: 'by NAMOI' },
  { id: 5, imageUrl: 'https://res.cloudinary.com/ddfa67uba/image/upload/v1761649968/table_hkh4bl.jpg', category: 'FURNITURE', date: 'OCT 24, 2025', title: 'Intra Side Table', author: 'by Tom Robinson Studio' },
  { id: 6, imageUrl: 'https://res.cloudinary.com/ddfa67uba/image/upload/v1761649527/house4_i5exlm.jpg', category: 'INTERIORS', date: 'OCT 21, 2025', title: 'Casa 01', author: 'by Supersonic Architects' },
  { id: 7, imageUrl: 'https://res.cloudinary.com/ddfa67uba/image/upload/v1761650374/chair2_ev6pnn.jpg', category: 'LOUNGE CHAIRS', date: 'MARQUEL WILLIAMS', title: 'Beam Lounge Chair', author: '$7750 USD' },
  { id: 8, imageUrl: 'https://res.cloudinary.com/ddfa67uba/image/upload/v1761650986/garden_jbcmrl.jpg', category: 'INTERIORS', date: 'OCT 20, 2025', title: 'Strandgården', author: 'by Norm Architects' },
  { id: 9, imageUrl: 'https://res.cloudinary.com/ddfa67uba/image/upload/v1761651378/tube_ncfudx.jpg', category: 'LOUNGE CHAIRS', date: 'TIM TEVEN', title: 'Tube Chair', author: '$9029 USD' },
  { id: 10, imageUrl: 'https://res.cloudinary.com/ddfa67uba/image/upload/v1761652953/softdwelling_nvss9c.jpg', category: 'INTERIORS', date: 'OCT 19, 2025', title: 'Soft Dwelling', author: 'by Nianshang Architects' },
  { id: 11, imageUrl: 'https://picsum.photos/seed/k11/800/1000', category: 'INTERIORS', date: 'OCT 18, 2025', title: 'Mokum', author: 'by Studio J.Braunfels' },
  { id: 12, imageUrl: 'https://picsum.photos/seed/l12/800/600', category: 'ARCHITECTURE', date: 'OCT 13, 2025', title: 'Canada House', author: 'by Escobedo Soliz' },
  { id: 13, imageUrl: 'https://picsum.photos/seed/m13/800/600', category: 'STOOLS', date: 'SASHASASHA', title: 'Sella Curulis', author: '$5549 USD' },
  { id: 14, imageUrl: 'https://res.cloudinary.com/ddfa67uba/image/upload/v1761654153/wallunit_oit6wy.jpg', category: 'FURNITURE', date: 'OCT 20, 2025', title: 'Modular Wall Unit', author: 'by Paul Coenen' },
  { id: 15, imageUrl: 'https://res.cloudinary.com/ddfa67uba/image/upload/v1761654593/armchair_mypizq.jpg', category: 'LOUNGE CHAIRS', date: 'JAUME RAMIREZ', title: 'Ele Armchair', author: '$6400 USD' },
  { id: 16, imageUrl: 'https://res.cloudinary.com/ddfa67uba/image/upload/v1761651757/basalthouse_ilyzgv.jpg', category: 'INTERIORS', date: 'OCT 13, 2025', title: 'Basalt House', author: 'by EBBA Architects' },
  { id: 17, imageUrl: 'https://res.cloudinary.com/ddfa67uba/image/upload/v1761652025/bbchair_d710nv.jpg', category: 'DINING CHAIRS', date: 'CORPUS STUDIO', title: 'BB Chair', author: '$10500 USD' },
  { id: 18, imageUrl: 'https://picsum.photos/seed/r18/800/600', category: 'INTERIORS', date: 'OCT 17, 2025', title: 'Blue Bottle Coffee', author: 'by CASE-REAL' },
  { id: 19, imageUrl: 'https://res.cloudinary.com/ddfa67uba/image/upload/v1761652580/fragmenttable_i2mnhu.jpg', category: 'FURNITURE', date: 'OCT 17, 2025', title: 'Fragment Side Table', author: 'by Fict Studio' },
  { id: 20, imageUrl: 'https://picsum.photos/seed/t20/800/1000', category: 'INTERIORS', date: 'OCT 16, 2025', title: '99 Spring Street', author: 'by Lovell Burton' },
  { id: 21, imageUrl: 'https://picsum.photos/seed/u21/800/1000', category: 'EXHIBITION', date: 'OCT 16, 2025', title: 'KAMEH 0.5 Collection', author: 'by KAMEH' },
  { id: 22, imageUrl: 'https://picsum.photos/seed/v22/800/600', category: 'A DAY IN', date: 'OCT 15, 2025', title: 'Sutton Tower', author: 'by Thomas Juul-Hansen' },
  { id: 23, imageUrl: 'https://picsum.photos/seed/w23/800/600', category: 'ARCHITECTURE', date: 'OCT 15, 2025', title: 'La Vetta', author: 'by Park' },
  { id: 24, imageUrl: 'https://picsum.photos/seed/x24/800/1000', category: 'LOUNGE CHAIRS', date: 'PAUL COENEN', title: 'Rubber Lounge Armchair', author: '$5100 USD', price: '$5100 USD' },
  { id: 25, imageUrl: 'https://picsum.photos/seed/y25/800/1000', category: 'DESKS', date: 'JOHAN VILADRICH', title: 'AL Desk', author: '$8250 USD', price: '$8250 USD' },
  { id: 26, imageUrl: 'https://picsum.photos/seed/z26/800/1000', category: 'SHELVING', date: 'MOCK STUDIO', title: 'Domino Bookshelf 02', author: '$5000 USD', price: '$5000 USD' },
  { id: 27, imageUrl: 'https://picsum.photos/seed/ab27/800/1000', category: 'SIDE TABLES', date: 'YOON SHUN', title: 'Waves in Object, Book Stand', author: '$5085 USD', price: '$5085 USD' },
  { id: 28, imageUrl: 'https://picsum.photos/seed/cd28/800/1000', category: 'STOOLS', date: 'JOHAN VILADRICH', title: 'SE01', author: '$1050 USD', price: '$1050 USD' },
];


const HomePage: React.FC = () => {
    const featuredProject = allProjects.find(p => p.featured);
    const mainColumnProjects1 = allProjects.slice(1, 5);
    const mainColumnProjects2 = allProjects.slice(9, 15);
    const sidebarProjects = [...allProjects.slice(5, 9), ...allProjects.slice(15, 19)];
    const featuredProducts = allProjects.slice(24, 29);

    return (
        <>
            <div className="h-20" /> {/* Spacer */}
            <div className="block lg:grid lg:grid-cols-10 lg:gap-8">
                {/* Main Column */}
                <div className="lg:col-span-6">
                    {featuredProject && (
                        <section className="mb-16">
                            <img src={featuredProject.imageUrl} alt={featuredProject.title} className="w-full h-auto object-cover mb-4" />
                            <div className="flex flex-col items-start">
                                <div>
                                    <h1 className="text-3xl md:text-4xl font-light mb-2">{featuredProject.title}</h1>
                                    <p className="text-sm text-zinc-500 mb-4">{featuredProject.author}</p>
                                </div>
                                <div className="flex items-center text-xs tracking-widest text-zinc-400 space-x-2">
                                    <span>{featuredProject.date.toUpperCase()}</span>
                                    <span>•</span>
                                    <span>{featuredProject.category.toUpperCase()}</span>
                                </div>
                            </div>
                        </section>
                    )}
                    <section className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-16 mb-16">
                        {mainColumnProjects1.map(project => <ProjectCard key={project.id} project={project} />)}
                    </section>
                    <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-16 mb-16">
                        {mainColumnProjects2.map(project => <ProjectCard key={project.id} project={project} />)}
                    </section>
                </div>
                {/* Sticky Sidebar - LG and up */}
                <div className="hidden lg:block lg:col-span-4">
                    <div className="sticky top-24">
                        <section className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-16">
                            {sidebarProjects.map(project => <ProjectCard key={project.id} project={project} />)}
                        </section>
                    </div>
                </div>
            </div>
            {/* Sidebar Content for Mobile / Tablet - Below LG */}
            <div className="block lg:hidden">
                <section className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-16">
                    {sidebarProjects.map(project => <ProjectCard key={project.id} project={project} />)}
                </section>
            </div>
            {/* Moods Section */}
            <section className="my-20 py-16 border-y border-zinc-200">
                <div className="grid grid-cols-1 md:grid-cols-10 gap-8 md:gap-16 items-center">
                    <div className="md:col-span-4">
                        <p className="text-sm tracking-widest text-zinc-500 mb-4">INTRODUCING</p>
                        <h2 className="text-5xl sm:text-6xl md:text-8xl font-light tracking-tighter mb-8">MOODS</h2>
                        <p className="max-w-md text-zinc-600 mb-8">Become a subscriber to access all of Maono, including our newest image-saving platform, MOODS.</p>
                        <p className="max-w-md text-zinc-600 mb-10">Create collections, organize images and export your boards with MOODS.</p>
                        <button className="px-12 py-3 border border-zinc-300 hover:border-zinc-800 transition-colors duration-300">Sign Up</button>
                    </div>
                    <div className="md:col-span-6 flex justify-end">
                        <img src="https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExdmM3aWhsaTg3YWw5MHdpczlzaGl2dHFsaDlkOHdzZXdqdW5wY2JodSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/GHGgDeHgFhZnfWaq4a/giphy.gif" alt="Moods preview" className="w-full h-auto object-cover max-w-6xl" />
                    </div>
                </div>
            </section>
            {/* Featured Products Section */}
            <section className="my-20">
                <p className="text-xs uppercase tracking-widest text-zinc-500 mb-4">Featured products on Maono Store</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-8 gap-y-16">
                    {featuredProducts.map(project => <ProjectCard key={project.id} project={project} />)}
                </div>
            </section>
            {/* Pagination */}
            <section className="my-20 grid grid-cols-2 md:grid-cols-10 gap-4 md:gap-8">
                <div className="md:col-span-4">
                    <button className="w-full px-8 py-3 border border-zinc-300 hover:border-zinc-800 transition-colors duration-300 text-zinc-500">Previous Page</button>
                </div>
                <div className="md:col-span-4">
                    <button className="w-full px-8 py-3 border border-zinc-300 hover:border-zinc-800 transition-colors duration-300 text-zinc-500">Next Page</button>
                </div>
                <div className="col-span-2">
                    <button className="w-full px-8 py-3 border border-zinc-800 bg-zinc-800 text-white hover:bg-zinc-700 transition-colors duration-300">Store</button>
                </div>
            </section>
        </>
    );
}

const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState('home');

    const navigateTo = (page: string) => {
        setCurrentPage(page);
        window.scrollTo(0, 0);
    };

    return (
        <div className="bg-white text-zinc-800 min-h-screen">
            <Header currentPage={currentPage} navigateTo={navigateTo} />
            <main className="px-4 lg:px-16">
                {currentPage === 'home' && <HomePage />}
                {currentPage === 'about' && <AboutPage />}
            </main>
            <Footer />
        </div>
    );
};

export default App;
