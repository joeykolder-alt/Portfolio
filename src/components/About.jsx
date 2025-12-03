// About Component - قسم "نبذة عني"
function About() {
    return (
        <section id="about" className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
            <div className="container mx-auto px-4 max-w-4xl">
                {/* العنوان */}
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 fade-in">
                    About Me
                </h2>

                {/* خط تزييني ملون */}
                <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mb-8 rounded-full fade-in-delay-1"></div>

                {/* النص - يمكنك تغيير هذا النص عن نفسك */}
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 fade-in-delay-2">
                    <p className="text-lg text-gray-700 leading-relaxed text-center">
                        "I'm a beginner React developer passionate about building clean and simple web applications. I enjoy learning new technologies every day and improving my problem-solving skills. My goal is to become a professional full-stack developer and work on real-world projects."
                    </p>
                </div>
            </div>
        </section>
    );
}

export default About;
