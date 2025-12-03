// Projects Component - قسم المشاريع
// يجلب قائمة المشاريع من ملف data/projects.js
import projectsList from '../data/projects';
import ProjectCard from './ProjectCard';

function Projects() {
    return (
        <section id="projects" className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
            <div className="container mx-auto px-4">
                {/* العنوان */}
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 fade-in">
                    My Projects
                </h2>

                {/* خط تزييني ملون */}
                <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-12 rounded-full fade-in-delay-1"></div>

                {/* عرض المشاريع في Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {/* نعرض كل مشروع باستخدام ProjectCard */}
                    {projectsList.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;
