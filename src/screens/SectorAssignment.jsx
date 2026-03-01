import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Users, Clock, CheckCircle, Navigation, LayoutList } from 'lucide-react';

export default function SectorAssignment() {
    const [assigning, setAssigning] = useState(true);
    const [assignment, setAssignment] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        // Mock algorithm delay to "calculate" zone based on coords
        const timer = setTimeout(() => {
            setAssigning(false);
            setAssignment({
                sectorName: 'Sector 4 – East Municipal Zone',
                team: 'Team Alpha',
                estimatedTime: 'Within 24 Hours',
                distance: '1.2 km away'
            });
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    const statuses = [
        { label: 'Report Submitted', completed: true },
        { label: 'AI Verified', completed: true },
        { label: 'Sector Assigned', completed: true },
        { label: 'In Progress', completed: false },
        { label: 'Completed', completed: false }
    ];

    return (
        <div className="screen-container" style={{ backgroundColor: 'var(--color-bg)' }}>
            <h1 className="header" style={{ marginBottom: '1.5rem', textAlign: 'left', fontSize: '1.75rem' }}>Assignment</h1>

            {assigning ? (
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <Navigation size={48} color="var(--color-primary)" className="animate-pulse" style={{ animation: 'pulse 1.5s infinite', marginBottom: '1rem' }} />
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Mapping Sector...</h2>
                    <p style={{ color: 'var(--color-text-light)', textAlign: 'center' }}>Analyzing location data to dispatch the nearest available cleanup team.</p>
                </div>
            ) : (
                <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: 1 }}>
                    <div className="glass-card" style={{ padding: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', borderBottom: '1px solid #E5E7EB', paddingBottom: '1rem' }}>
                            <div style={{ padding: '0.5rem', backgroundColor: 'var(--color-primary-light)', borderRadius: 'var(--radius-md)' }}>
                                <MapPin size={24} color="var(--color-primary-dark)" />
                            </div>
                            <div>
                                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-light)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Assigned Sector</p>
                                <h3 style={{ fontSize: '1.125rem', fontWeight: 600 }}>{assignment.sectorName}</h3>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Users size={18} color="var(--color-accent-blue)" />
                                <div>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>Cleanup Team</p>
                                    <p style={{ fontSize: '0.875rem', fontWeight: 500 }}>{assignment.team}</p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Clock size={18} color="var(--color-warning)" />
                                <div>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>Estimated SLA</p>
                                    <p style={{ fontSize: '0.875rem', fontWeight: 500 }}>{assignment.estimatedTime}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div style={{ marginTop: '1rem' }}>
                        <h3 style={{ fontSize: '1rem', marginBottom: '1rem', fontWeight: 600 }}>Status Tracker</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', position: 'relative' }}>
                            {/* Vertical line connecting steps */}
                            <div style={{ position: 'absolute', top: '10px', bottom: '20px', left: '11px', width: '2px', backgroundColor: '#E5E7EB', zIndex: 0 }} />

                            {statuses.map((s, idx) => (
                                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '1rem', position: 'relative', zIndex: 1 }}>
                                    <div style={{
                                        width: '24px', height: '24px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        backgroundColor: s.completed ? 'var(--color-primary)' : 'white',
                                        border: s.completed ? 'none' : '2px solid #E5E7EB'
                                    }}>
                                        {s.completed && <CheckCircle size={14} color="white" />}
                                    </div>
                                    <p style={{ fontSize: '0.875rem', color: s.completed ? 'var(--color-text)' : 'var(--color-text-light)', fontWeight: s.completed ? 500 : 400 }}>
                                        {s.label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={{ marginTop: 'auto', backgroundColor: 'var(--color-primary-light)', padding: '1rem', borderRadius: 'var(--radius-md)', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                        <CheckCircle size={20} color="var(--color-primary-dark)" style={{ flexShrink: 0, marginTop: '2px' }} />
                        <p style={{ fontSize: '0.875rem', color: 'var(--color-primary-dark)', lineHeight: 1.4 }}>
                            Your report has been successfully assigned. Thank you for contributing to a cleaner environment.
                        </p>
                    </div>

                    <button className="btn btn-primary" onClick={() => navigate('/feed')} style={{ width: '100%', display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '1rem' }}>
                        <LayoutList size={20} /> View Public Feed
                    </button>
                </div>
            )}
            <style>{`
        @keyframes pulse { 
          0%, 100% { opacity: 1; transform: scale(1); } 
          50% { opacity: 0.5; transform: scale(1.1); } 
        }
      `}</style>
        </div>
    );
}
