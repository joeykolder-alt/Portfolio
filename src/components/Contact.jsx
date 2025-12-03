// Contact Component - قسم التواصل
import { useState } from 'react';

function Contact() {
    // حالة للـ Form inputs
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    // دالة لإرسال النموذج
    const handleSubmit = (e) => {
        e.preventDefault(); // منع إعادة تحميل الصفحة

        // عرض رسالة تأكيد
        alert('Message sent!');

        // تفريغ الحقول
        setName('');
        setEmail('');
        setMessage('');
    };

    return (
        <section id="contact" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
            <div className="container mx-auto px-4 max-w-2xl">
                {/* العنوان */}
                <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 fade-in">
                    Contact Me
                </h2>

                {/* خط تزييني ملون */}
                <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-12 rounded-full fade-in-delay-1"></div>

                {/* النموذج */}
                <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-2xl shadow-xl fade-in-delay-2">
                    {/* حقل الاسم */}
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-purple-500 transition-colors duration-300"
                            placeholder="Your name"
                        />
                    </div>

                    {/* حقل الإيميل */}
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition-colors duration-300"
                            placeholder="your@email.com"
                        />
                    </div>

                    {/* حقل الرسالة */}
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">Message</label>
                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            required
                            rows="5"
                            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-pink-500 transition-colors duration-300"
                            placeholder="Your message..."
                        />
                    </div>

                    {/* زر الإرسال */}
                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-lg font-semibold hover:from-pink-600 hover:to-purple-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                    >
                        Send Message ✉️
                    </button>
                </form>
            </div>
        </section>
    );
}

export default Contact;
