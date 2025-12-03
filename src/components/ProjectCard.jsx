// ProjectCard Component - بطاقة لعرض مشروع واحد
function ProjectCard({ project }) {
    return (
        <div className="bg-white rounded-2xl shadow-lg p-6 hover-lift border-2 border-transparent hover:border-purple-400 transition-all duration-300 group">
            {/* اسم المشروع */}
            <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent group-hover:from-pink-600 group-hover:to-purple-600 transition-all duration-300">
                {project.title}
            </h3>

            {/* وصف المشروع */}
            <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>

            {/* زر رابط GitHub */}
            <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-lg hover:from-pink-600 hover:to-purple-600 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
            >
                View on GitHub →
            </a>
        </div>
    );
}

export default ProjectCard;
