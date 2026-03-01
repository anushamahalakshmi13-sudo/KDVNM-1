import { useState } from 'react';
import { Award, Zap, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function Gamification() {
    const [credits] = useState(850);
    const [streak] = useState(12);

    const getTier = (c) => {
        if (c >= 1000) return { name: 'Gold', color: '#F59E0B', next: null };
        if (c >= 500) return { name: 'Silver', color: '#9CA3AF', next: 1000 };
        if (c >= 100) return { name: 'Bronze', color: '#B45309', next: 500 };
        return { name: 'Starter', color: 'var(--color-text-light)', next: 100 };
    };

    const tier = getTier(credits);
    const progressToNext = tier.next ? (credits / tier.next) * 100 : 100;

    return (
        <div className="screen-container" style={{ backgroundColor: 'var(--color-bg)', padding: '1rem' }}>
            <header style={{ textAlign: 'center', marginBottom: '2rem', paddingTop: '1rem' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: 'var(--color-surface)', border: `4px solid ${tier.color}`, margin: '0 auto 1rem auto', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-md)' }}>
                    <Award size={40} color={tier.color} />
                </div>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Eco Profile</h1>
                <p style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', padding: '0.25rem 0.75rem', backgroundColor: `${tier.color}20`, color: tier.color, borderRadius: 'var(--radius-full)', fontSize: '0.875rem', fontWeight: 600, marginTop: '0.5rem' }}>
                    {tier.name} Tier
                </p>
            </header>

            {/* Stats Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ padding: '0.5rem', backgroundColor: 'var(--color-primary-light)', borderRadius: '50%' }}>
                        <CheckCircle2 size={24} color="var(--color-primary)" />
                    </div>
                    <span style={{ fontSize: '1.5rem', fontWeight: 700 }}>{credits}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-light)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Credits</span>
                </div>

                <div className="glass-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ padding: '0.5rem', backgroundColor: '#FEF08A', borderRadius: '50%' }}>
                        <Zap size={24} color="var(--color-warning)" />
                    </div>
                    <span style={{ fontSize: '1.5rem', fontWeight: 700 }}>{streak} Days</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-light)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Current Streak</span>
                </div>
            </div>

            {/* Tier Progress */}
            {tier.next && (
                <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                        <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>Progress to {getTier(tier.next).name}</span>
                        <span style={{ fontSize: '0.875rem', color: 'var(--color-text-light)' }}>{credits} / {tier.next}</span>
                    </div>
                    <div style={{ width: '100%', height: '8px', backgroundColor: '#E5E7EB', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ width: `${progressToNext}%`, height: '100%', backgroundColor: tier.color, borderRadius: '4px' }} />
                    </div>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-light)', marginTop: '0.75rem', textAlign: 'center' }}>
                        Earn {tier.next - credits} more credits to level up!
                    </p>
                </div>
            )}

            {/* Available Rewards (Mock) */}
            <div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '1rem' }}>Ways to Earn</h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {[
                        { label: 'Valid Waste Report', points: '+10' },
                        { label: 'Volunteer Cleanup', points: '+50' },
                        { label: 'Daily Streak Bonus', points: '+5' },
                        { label: 'Critical Case Resolved', points: '+20' },
                    ].map((item, i) => (
                        <li key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', backgroundColor: 'white', borderRadius: 'var(--radius-md)', border: '1px solid #E5E7EB' }}>
                            <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{item.label}</span>
                            <span style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-primary)' }}>{item.points}</span>
                        </li>
                    ))}
                </ul>
            </div>

        </div>
    );
}
