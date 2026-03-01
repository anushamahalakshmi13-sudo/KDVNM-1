import { useState } from 'react';
import { Layers, AlertTriangle, CheckCircle, Clock, Map, ListFilter } from 'lucide-react';

const mockReports = [
    { id: 'RPC-001', type: 'Hazardous', desc: 'Chemical spill near river', status: 'Pending', severity: 'Critical', time: '10 mins ago', sector: 'Sector 2' },
    { id: 'RPC-002', type: 'Organic', desc: 'Large pile of food waste', status: 'In Progress', severity: 'Medium', time: '2 hours ago', sector: 'Sector 4' },
    { id: 'RPC-003', type: 'Recyclable', desc: 'Plastic bottles accumulation', status: 'Completed', severity: 'Low', time: '5 hours ago', sector: 'Sector 1' },
];

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('list'); // 'list' | 'map'

    return (
        <div className="screen-container" style={{ backgroundColor: 'var(--color-bg)', padding: '1rem' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Admin Portal</h1>
                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-light)' }}>City Overview</p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', backgroundColor: '#E5E7EB', padding: '0.25rem', borderRadius: 'var(--radius-md)' }}>
                    <button
                        onClick={() => setActiveTab('list')}
                        style={{ padding: '0.5rem', border: 'none', borderRadius: 'var(--radius-sm)', backgroundColor: activeTab === 'list' ? 'white' : 'transparent', color: activeTab === 'list' ? 'var(--color-text)' : 'var(--color-text-light)', boxShadow: activeTab === 'list' ? 'var(--shadow-sm)' : 'none', cursor: 'pointer' }}
                    >
                        <Layers size={20} />
                    </button>
                    <button
                        onClick={() => setActiveTab('map')}
                        style={{ padding: '0.5rem', border: 'none', borderRadius: 'var(--radius-sm)', backgroundColor: activeTab === 'map' ? 'white' : 'transparent', color: activeTab === 'map' ? 'var(--color-text)' : 'var(--color-text-light)', boxShadow: activeTab === 'map' ? 'var(--shadow-sm)' : 'none', cursor: 'pointer' }}
                    >
                        <Map size={20} />
                    </button>
                </div>
            </header>

            {/* Stats row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <div className="glass-card" style={{ padding: '1rem', textAlign: 'center', borderTop: '4px solid var(--color-danger)' }}>
                    <AlertTriangle size={20} color="var(--color-danger)" style={{ margin: '0 auto 0.5rem auto' }} />
                    <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>12</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>Critical</p>
                </div>
                <div className="glass-card" style={{ padding: '1rem', textAlign: 'center', borderTop: '4px solid var(--color-warning)' }}>
                    <Clock size={20} color="var(--color-warning)" style={{ margin: '0 auto 0.5rem auto' }} />
                    <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>34</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>Pending</p>
                </div>
                <div className="glass-card" style={{ padding: '1rem', textAlign: 'center', borderTop: '4px solid var(--color-primary)' }}>
                    <CheckCircle size={20} color="var(--color-primary)" style={{ margin: '0 auto 0.5rem auto' }} />
                    <p style={{ fontSize: '1.25rem', fontWeight: 700 }}>128</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>Resolved</p>
                </div>
            </div>

            {activeTab === 'list' ? (
                <div className="animate-fade-in">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <h2 style={{ fontSize: '1.125rem', fontWeight: 600 }}>Recent Reports</h2>
                        <button style={{ background: 'none', border: 'none', display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--color-primary-dark)', fontSize: '0.875rem', cursor: 'pointer' }}>
                            <ListFilter size={16} /> Filter
                        </button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {mockReports.map(report => (
                            <div key={report.id} className="glass-card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div>
                                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-light)', textTransform: 'uppercase' }}>{report.sector}</span>
                                        <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>{report.type}</h3>
                                    </div>
                                    <span style={{
                                        fontSize: '0.75rem', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-full)', fontWeight: 600,
                                        backgroundColor: report.severity === 'Critical' ? '#FEE2E2' : 'var(--color-bg)',
                                        color: report.severity === 'Critical' ? 'var(--color-danger)' : 'var(--color-text)'
                                    }}>
                                        {report.severity}
                                    </span>
                                </div>
                                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-light)' }}>{report.desc}</p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem', borderTop: '1px solid #E5E7EB', paddingTop: '0.75rem' }}>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>{report.id} • {report.time}</span>
                                    <span style={{
                                        fontSize: '0.75rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem',
                                        color: report.status === 'Completed' ? 'var(--color-primary)' : report.status === 'In Progress' ? 'var(--color-accent-blue)' : 'var(--color-warning)'
                                    }}>
                                        {report.status === 'Completed' ? <CheckCircle size={14} /> : report.status === 'In Progress' ? <Clock size={14} /> : <AlertTriangle size={14} />}
                                        {report.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="animate-fade-in" style={{ flex: 1, backgroundColor: '#E5E7EB', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '400px' }}>
                    {/* Mock Map View */}
                    <div style={{ textAlign: 'center', color: 'var(--color-text-light)' }}>
                        <Map size={48} style={{ margin: '0 auto 1rem auto', opacity: 0.5 }} />
                        <p>Live heat map overlay</p>
                        <p style={{ fontSize: '0.75rem' }}>(Map tiles would load here)</p>
                    </div>
                </div>
            )}
        </div>
    );
}
