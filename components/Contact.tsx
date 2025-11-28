import React, { useState } from 'react';
import { CONTACT_INFO } from '../constants';
import { Mail, MapPin, Phone, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Thank you for your inquiry. We will contact you shortly.");
        setFormData({ name: '', email: '', phone: '', message: '' });
    };

    return (
        <section id="contact" className="py-24 bg-[#0F1115] text-white relative overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#1a1d23] to-transparent pointer-events-none"></div>
            
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                    
                    {/* Left Column - Minimalist Info */}
                    <div className="flex flex-col justify-between h-full">
                        <div>
                            <span className="text-red-500 font-bold tracking-[0.2em] uppercase text-xs mb-4 block">Contact Us</span>
                            <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-medium leading-tight mb-8 text-white">
                                Let's discuss <br />
                                <span className="text-gray-500">your case.</span>
                            </h2>
                            <p className="text-xl text-gray-400 font-light max-w-md leading-relaxed mb-12">
                                We are ready to listen, understand, and fight for your future. Reach out for a privileged consultation.
                            </p>
                        </div>

                        <div className="space-y-8 mt-auto">
                            <div className="flex flex-col gap-2 group cursor-pointer">
                                <p className="text-xs text-gray-500 uppercase tracking-wider">Call Us</p>
                                <a href={`tel:${CONTACT_INFO.phone}`} className="text-3xl font-serif text-white group-hover:text-red-400 transition-colors">
                                    {CONTACT_INFO.phone}
                                </a>
                            </div>

                            <div className="flex flex-col gap-2">
                                <p className="text-xs text-gray-500 uppercase tracking-wider">Email Us</p>
                                <a href={`mailto:${CONTACT_INFO.email}`} className="text-xl text-white hover:text-red-400 transition-colors">
                                    {CONTACT_INFO.email}
                                </a>
                            </div>

                            <div className="flex flex-col gap-2">
                                <p className="text-xs text-gray-500 uppercase tracking-wider">Visit Us</p>
                                <div className="flex flex-col gap-1">
                                    {CONTACT_INFO.locations.map((loc, i) => (
                                        <p key={i} className="text-gray-300 text-lg">{loc}</p>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - High End Form */}
                    <div className="bg-[#15181e] p-10 md:p-14 rounded-sm border border-white/5 shadow-2xl">
                        <form onSubmit={handleSubmit} className="space-y-12">
                            <div className="space-y-8">
                                <div className="group">
                                    <input 
                                        type="text" 
                                        id="name" 
                                        required
                                        className="w-full bg-transparent border-b border-gray-700 py-4 text-lg text-white placeholder-gray-600 focus:outline-none focus:border-red-500 transition-colors"
                                        placeholder="Your Name"
                                        value={formData.name}
                                        onChange={e => setFormData({...formData, name: e.target.value})}
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="group">
                                        <input 
                                            type="email" 
                                            id="email" 
                                            required
                                            className="w-full bg-transparent border-b border-gray-700 py-4 text-lg text-white placeholder-gray-600 focus:outline-none focus:border-red-500 transition-colors"
                                            placeholder="Email Address"
                                            value={formData.email}
                                            onChange={e => setFormData({...formData, email: e.target.value})}
                                        />
                                    </div>
                                    <div className="group">
                                        <input 
                                            type="tel" 
                                            id="phone" 
                                            required
                                            className="w-full bg-transparent border-b border-gray-700 py-4 text-lg text-white placeholder-gray-600 focus:outline-none focus:border-red-500 transition-colors"
                                            placeholder="Phone Number"
                                            value={formData.phone}
                                            onChange={e => setFormData({...formData, phone: e.target.value})}
                                        />
                                    </div>
                                </div>
                                <div className="group">
                                    <textarea 
                                        id="message" 
                                        rows={3}
                                        required
                                        className="w-full bg-transparent border-b border-gray-700 py-4 text-lg text-white placeholder-gray-600 focus:outline-none focus:border-red-500 transition-colors resize-none"
                                        placeholder="How can we help you?"
                                        value={formData.message}
                                        onChange={e => setFormData({...formData, message: e.target.value})}
                                    ></textarea>
                                </div>
                            </div>

                            <button 
                                type="submit"
                                className="group w-full bg-white text-black font-medium text-lg py-5 px-8 rounded-sm hover:bg-red-600 hover:text-white transition-all duration-300 flex items-center justify-between"
                            >
                                <span>Request Consultation</span>
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                            
                            <p className="text-xs text-gray-600 text-center">
                                By submitting this form, you agree to our privacy policy. <br/>
                                This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
                            </p>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;