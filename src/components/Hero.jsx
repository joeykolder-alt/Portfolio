// Hero Component - السكشن الترحيبي
// هنا تستطيع تغيير اسمك ووصفك
function Hero() {
    return (
        <section id="hero" className="gradient-bg text-white py-32 relative overflow-hidden">
            <div className="container mx-auto text-center px-4 relative z-10">
                {/* الاسم - غير "Mohammed Ahmed" إلى اسمك */}
                <h1 className="text-5xl md:text-6xl font-bold mb-4 fade-in">
                    Mohammed Ahmed
                </h1>

                {/* الوصف - غير "React Developer - Beginner" إلى وصفك */}
                <p className="text-2xl md:text-3xl mb-8 fade-in-delay-1">
                    React Developer - Beginner
                </p>

                {/* زر تحميل السيرة الذاتية - ضع رابط السيرة الذاتية بدلاً من # */}
                <a
                    href="#"
                    className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 hover:scale-110 transition-all duration-300 inline-block shadow-lg hover:shadow-2xl fade-in-delay-2"
                >
                    Download CV
                </a>
            </div>

            {/* دوائر ديكور خلفية */}
            <div className="absolute top-10 left-10 w-72 h-72 bg-white opacity-10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-white opacity-10 rounded-full blur-3xl"></div>
        </section>
    );
}

export default Hero;
