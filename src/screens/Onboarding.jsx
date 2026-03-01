import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Recycle, AlertTriangle, Smartphone, ChevronRight, ChevronLeft } from 'lucide-react';

const slides = [
    {
        id: 1,
        title: 'Organic Waste',
        icon: <Leaf size={64} color="#10B981" />,
        items: 'Food scraps • Garden waste • Biodegradable',
        desc: 'Organic waste decomposes naturally and can be composted.'
    },
    {
        id: 2,
        title: 'Recyclable Waste',
        icon: <Recycle size={64} color="#3B82F6" />,
        items: 'Paper • Plastic • Glass • Metal',
        desc: 'Materials that can be processed and reused to create new products.'
    },
    {
        id: 3,
        title: 'Hazardous Waste',
        icon: <AlertTriangle size={64} color="#EF4444" />,
        items: 'Batteries • Chemicals • Medical waste',
        desc: 'Requires special handling due to potential environmental or health risks.'
    },
    {
        id: 4,
        title: 'E-Waste',
        icon: <Smartphone size={64} color="#F59E0B" />,
        items: 'Mobile phones • Laptops • Electronics',
        desc: 'Discarded electronic devices that must be properly recycled.'
    }
];

export default function Onboarding() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const navigate = useNavigate();

    const handleNext = () => {
        if (currentSlide < slides.length - 1) {
            setCurrentSlide(prev => prev + 1);
        } else {
            finishOnboarding();
        }
    };

    const handlePrev = () => {
        if (currentSlide > 0) {
            setCurrentSlide(prev => prev - 1);
        }
    };

    const finishOnboarding = () => {
        localStorage.setItem('hasSeenOnboarding', 'true');
        navigate('/report', { replace: true });
    };

    const slide = slides[currentSlide];

    return (
        <div className="screen-container" style={{ justifyContent: 'space-between', backgroundColor: 'var(--color-surface)' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '1rem' }}>
                <button onClick={finishOnboarding} style={{ background: 'none', border: 'none', color: 'var(--color-text-light)', cursor: 'pointer', fontSize: '1rem', fontWeight: 500 }}>
                    Skip
                </button>
            </div>

            {/* Content */}
            <div className="animate-fade-in" key={currentSlide} style={{ textAlign: 'center', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <h1 className="header" style={{ marginBottom: '0.5rem', fontSize: '1.75rem' }}>Understanding Waste</h1>
                <p style={{ marginBottom: '3rem' }}>Small actions create big environmental impact.</p>

                <div className="glass-card" style={{ backgroundColor: 'var(--color-bg)', display: 'flex', flexDirection: 'column', alignItems: 'center', border: 'none', boxShadow: 'none' }}>
                    <div style={{ marginBottom: '1.5rem', padding: '1.5rem', backgroundColor: 'white', borderRadius: 'var(--radius-full)', boxShadow: 'var(--shadow-sm)' }}>
                        {slide.icon}
                    </div>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{slide.title}</h2>
                    <div style={{ fontSize: '0.875rem', color: 'var(--color-primary-dark)', fontWeight: 500, marginBottom: '1rem', backgroundColor: 'var(--color-primary-light)', padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)' }}>
                        {slide.items}
                    </div>
                    <p style={{ fontSize: '1rem', lineHeight: '1.6' }}>{slide.desc}</p>
                </div>
            </div>

            {/* Controls */}
            <div style={{ paddingBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
                    {slides.map((_, idx) => (
                        <div
                            key={idx}
                            style={{
                                width: idx === currentSlide ? '24px' : '8px',
                                height: '8px',
                                borderRadius: '4px',
                                backgroundColor: idx === currentSlide ? 'var(--color-primary)' : '#E5E7EB',
                                transition: 'all 0.3s ease'
                            }}
                        />
                    ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <button
                        onClick={handlePrev}
                        disabled={currentSlide === 0}
                        style={{
                            background: 'none', border: 'none',
                            color: currentSlide === 0 ? 'transparent' : 'var(--color-text-light)',
                            cursor: currentSlide === 0 ? 'default' : 'pointer',
                            display: 'flex', alignItems: 'center'
                        }}
                    >
                        <ChevronLeft size={24} />
                    </button>

                    <button
                        className="btn btn-primary"
                        onClick={handleNext}
                        style={{ width: 'auto', padding: '0.75rem 2.5rem', display: 'flex', gap: '0.5rem' }}
                    >
                        {currentSlide === slides.length - 1 ? 'Get Started' : 'Continue'}
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
}
