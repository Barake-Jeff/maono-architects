
import React from 'react';
import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <div className="group">
      <div className="bg-zinc-100 mb-4 overflow-hidden">
        <img 
          src={project.imageUrl} 
          alt={project.title} 
          className="w-full h-auto object-cover aspect-[4/5] group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="text-left">
        <p className="text-xs text-zinc-400 tracking-widest mb-2">
          <span className="uppercase">{project.date}</span>
          <span className="mx-2">•</span>
          <span className="uppercase">{project.category}</span>
        </p>
        <h3 className="text-md font-medium text-zinc-800 mb-1">{project.title}</h3>
        <p className="text-sm text-zinc-500">{project.author}</p>
      </div>
    </div>
  );
};

export default ProjectCard;
