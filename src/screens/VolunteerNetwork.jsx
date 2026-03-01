import { useState } from 'react';
import { UserPlus, Star, MapPin, Phone, MessageSquare, ShieldCheck } from 'lucide-react';

const mockVolunteers = [
    { id: 1, name: 'Sarah Jenkins', rating: 4.8, distance: '0.3 mi away', trips: 156, available: true },
    { id: 2, name: 'Mike T.', rating: 4.9, distance: '0.8 mi away', trips: 342, available: true },
    { id: 3, name: 'Elena R.', rating: 4.5, distance: '1.2 mi away', trips: 89, available: false }
];

export default function VolunteerNetwork() {
    const [assigned, setAssigned] = useState(null);

    return (
        <div className="screen-container" style={{ backgroundColor: 'var(--color-bg)' }}>
            <header style={{ marginBottom: '1.5rem' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <UserPlus size={24} color="var(--color-primary)" /> Local Volunteers
                </h1>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-light)' }}>Find nearby community members to help with cleanup.</p>
            </header>

            {assigned ? (
                <div className="animate-fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                    <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', color: 'var(--color-primary-dark)', fontSize: '2rem', fontWeight: 700 }}>
                        {assigned.name.charAt(0)}
                    </div>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Volunteer Assigned!</h2>
                    <p style={{ color: 'var(--color-text-light)', marginBottom: '2rem' }}>{assigned.name} has been notified and is heading to the location.</p>

                    <div className="glass-card" style={{ width: '100%', padding: '1.5rem', display: 'flex', justifyContent: 'space-around', marginBottom: '2rem' }}>
                        <button style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-primary-dark)' }}>
                            <div style={{ padding: '0.75rem', backgroundColor: 'var(--color-primary-light)', borderRadius: '50%' }}>
                                <Phone size={24} />
                            </div>
                            <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Call Proxy</span>
                        </button>
                        <button style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-accent-blue)' }}>
                            <div style={{ padding: '0.75rem', backgroundColor: '#E0F2FE', borderRadius: '50%' }}>
                                <MessageSquare size={24} />
                            </div>
                            <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Message</span>
                        </button>
                    </div>

                    <button className="btn btn-outline" onClick={() => setAssigned(null)} style={{ border: 'none', color: 'var(--color-text-light)' }}>Cancel Request</button>
                </div>
            ) : (
                <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {mockVolunteers.map(vol => (
                        <div key={vol.id} className="glass-card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem', opacity: vol.available ? 1 : 0.6 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', fontWeight: 600 }}>
                                        {vol.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 style={{ fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                            {vol.name} {vol.rating >= 4.8 && <ShieldCheck size={16} color="var(--color-primary)" />}
                                        </h3>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--color-text-light)', marginTop: '0.25rem' }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '2px', color: 'var(--color-warning)', fontWeight: 600 }}>
                                                <Star size={12} fill="currentColor" /> {vol.rating}
                                            </span>
                                            <span>• {vol.trips} cleanups</span>
                                        </div>
                                    </div>
                                </div>
                                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: vol.available ? 'var(--color-primary)' : 'var(--color-text-light)' }}>
                                    {vol.available ? 'Available' : 'Busy'}
                                </span>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #E5E7EB', paddingTop: '1rem' }}>
                                <span style={{ fontSize: '0.875rem', color: 'var(--color-text-light)', display: 'flex', gap: '0.25rem', alignItems: 'center' }}>
                                    <MapPin size={14} /> {vol.distance}
                                </span>
                                <button
                                    className="btn btn-primary"
                                    style={{ width: 'auto', padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                                    disabled={!vol.available}
                                    onClick={() => setAssigned(vol)}
                                >
                                    Request Pickup
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
