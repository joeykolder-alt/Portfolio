// Skills Component - قسم المهارات
// يجلب قائمة المهارات من ملف data/skills.js
import skillsList from '../data/skills';

function Skills() {
    // مصفوفة الألوان المتدرجة
    const gradients = [
        'from-pink-500 to-rose-500',
        'from-purple-500 to-indigo-500',
        'from-blue-500 to-cyan-500',
        'from-green-500 to-emerald-500',
        'from-yellow-500 to-orange-500',
        'from-red-500 to-pink-500',
        'from-indigo-500 to-purple-500',
    ];

    return (
        <section id="skills" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
            <div className="container mx-auto px-4">
                {/* العنوان */}
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 fade-in">
                    My Skills
                </h2>

                {/* خط تزييني ملون */}
                <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-12 rounded-full fade-in-delay-1"></div>

                {/* قائمة المهارات */}
                <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
                    {/* نعرض كل مهارة من المصفوفة بلون مختلف */}
                    {skillsList.map((skill, index) => (
                        <div
                            key={index}
                            className={`bg-gradient-to-r ${gradients[index % gradients.length]} text-white px-6 py-3 rounded-lg font-semibold hover-lift cursor-pointer shadow-md hover:shadow-xl transition-all duration-300`}
                        >
                            {skill}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;
