import React from 'react';

export const RealEstateLanding: React.FC = () => {
    return (
        <div className="min-h-screen bg-brand-bg text-brand-text-primary overflow-x-hidden">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center px-4">
                {/* Background gradient animation */}
                <div className="absolute inset-0 z-[-1] overflow-hidden pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-primary/10 rounded-full blur-[120px] animate-pulse"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-brand-accent/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>
                </div>

                <div className="max-w-6xl mx-auto text-center space-y-8 animate-fade-in">
                    <div className="inline-flex items-center gap-3 bg-brand-primary/10 border border-brand-primary/20 rounded-full px-6 py-3 backdrop-blur-xl">
                        <img
                            src="https://raw.githubusercontent.com/akashmanjunath2505/public/main/favicon.png"
                            alt="GharSathi Logo"
                            className="w-8 h-8"
                        />
                        <span className="text-brand-primary font-bold text-sm uppercase tracking-widest">
                            Powered by AI & Vastu Shastra
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
                        Find Your Perfect Home<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-accent">
                            With Vastu Guidance
                        </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-brand-text-secondary max-w-3xl mx-auto leading-relaxed">
                        GharSathi combines cutting-edge AI technology with ancient Vastu Shastra wisdom to help you discover properties that align with your needs and traditional principles.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                        <button className="px-8 py-4 bg-gradient-to-r from-brand-primary to-brand-accent text-white font-bold rounded-full shadow-lg hover:shadow-brand-primary/50 transition-all transform hover:scale-105 active:scale-95">
                            Start Your Search
                        </button>
                        <button className="px-8 py-4 bg-white/5 border border-white/10 text-brand-text-primary font-bold rounded-full backdrop-blur-xl hover:bg-white/10 transition-all">
                            Learn About Vastu
                        </button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 px-4">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-16">
                        Why Choose <span className="text-brand-primary">GharSathi?</span>
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="p-8 bg-brand-surface/50 border border-white/10 rounded-2xl backdrop-blur-xl hover:border-brand-primary/50 transition-all group">
                            <div className="w-16 h-16 bg-gradient-to-br from-brand-primary to-brand-accent rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3">AI-Powered Search</h3>
                            <p className="text-brand-text-secondary">
                                Our intelligent voice assistant understands your requirements and finds properties that match your needs perfectly.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="p-8 bg-brand-surface/50 border border-white/10 rounded-2xl backdrop-blur-xl hover:border-brand-primary/50 transition-all group">
                            <div className="w-16 h-16 bg-gradient-to-br from-brand-primary to-brand-accent rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3">Vastu Compliance</h3>
                            <p className="text-brand-text-secondary">
                                Get expert Vastu Shastra analysis for every property, ensuring harmony and positive energy in your future home.
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="p-8 bg-brand-surface/50 border border-white/10 rounded-2xl backdrop-blur-xl hover:border-brand-primary/50 transition-all group">
                            <div className="w-16 h-16 bg-gradient-to-br from-brand-primary to-brand-accent rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold mb-3">24/7 Voice Assistant</h3>
                            <p className="text-brand-text-secondary">
                                Chat with GharSathi anytime in your preferred language. Get instant answers to all your real estate questions.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-20 px-4 bg-brand-surface/30">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-16">
                        How It <span className="text-brand-primary">Works</span>
                    </h2>

                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            { step: "1", title: "Click GharSathi", desc: "Open our AI voice assistant in the bottom-right corner" },
                            { step: "2", title: "Tell Your Needs", desc: "Describe your ideal property, budget, and preferences" },
                            { step: "3", title: "Get Vastu Insights", desc: "Receive Vastu analysis and property recommendations" },
                            { step: "4", title: "Find Your Home", desc: "Discover properties aligned with your requirements" }
                        ].map((item, idx) => (
                            <div key={idx} className="text-center space-y-4">
                                <div className="w-16 h-16 bg-gradient-to-br from-brand-primary to-brand-accent rounded-full flex items-center justify-center text-2xl font-bold text-white mx-auto shadow-lg">
                                    {item.step}
                                </div>
                                <h3 className="text-xl font-bold">{item.title}</h3>
                                <p className="text-brand-text-secondary text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4">
                <div className="max-w-4xl mx-auto text-center space-y-8">
                    <h2 className="text-4xl md:text-5xl font-bold">
                        Ready to Find Your Dream Home?
                    </h2>
                    <p className="text-xl text-brand-text-secondary">
                        Start chatting with GharSathi now! Click the button in the bottom-right corner.
                    </p>
                    <div className="flex items-center justify-center gap-2 text-brand-accent">
                        <svg className="w-6 h-6 animate-bounce" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
                        </svg>
                        <span className="font-semibold">Look at the bottom-right corner</span>
                        <svg className="w-6 h-6 animate-bounce" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
                        </svg>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-white/10 py-8 px-4">
                <div className="max-w-6xl mx-auto text-center text-brand-text-secondary text-sm">
                    <p>© 2026 GharSathi. Powered by Google Gemini AI.</p>
                    <p className="mt-2">Your trusted guide to real estate with Vastu Shastra wisdom.</p>
                </div>
            </footer>
        </div>
    );
};
