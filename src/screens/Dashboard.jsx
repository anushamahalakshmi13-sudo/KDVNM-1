import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { MapPin, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';

const areaData = [
    { name: 'Meenakshi Temple', clean: 85, pending: 15 },
    { name: 'Goripalayam', clean: 60, pending: 40 },
    { name: 'Anna Nagar', clean: 92, pending: 8 },
    { name: 'Kalavasal', clean: 75, pending: 25 },
    { name: 'Tiruparankundram', clean: 68, pending: 32 },
];

const wasteTypes = [
    { name: 'Organic', value: 45 },
    { name: 'Plastic', value: 30 },
    { name: 'E-Waste', value: 10 },
    { name: 'Paper/Cardboard', value: 15 },
];

const PIE_COLORS = ['#059669', '#3B82F6', '#EF4444', '#F59E0B'];

export default function Dashboard() {
    return (
        <div className="screen-container" style={{ backgroundColor: 'var(--color-surface)', paddingBottom: '90px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <MapPin size={28} color="var(--color-primary)" />
                <h1 className="header" style={{ marginBottom: 0, textAlign: 'left', fontSize: '1.75rem' }}>Madurai Cleanliness</h1>
            </div>

            <p style={{ marginBottom: '1.5rem' }}>City-wide analytics and waste collection status.</p>

            {/* KPI Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                <div className="glass-card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', backgroundColor: 'var(--color-primary-light)', borderColor: 'var(--color-primary-light)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <CheckCircle size={20} color="var(--color-primary-dark)" />
                        <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-primary-dark)' }}>76%</span>
                    </div>
                    <span style={{ fontSize: '0.875rem', color: 'var(--color-text)', fontWeight: 500 }}>Overall Cleanliness</span>
                </div>

                <div className="glass-card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', backgroundColor: '#FEF3C7', borderColor: '#FEF3C7' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <AlertTriangle size={20} color="var(--color-warning)" />
                        <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-warning)' }}>312</span>
                    </div>
                    <span style={{ fontSize: '0.875rem', color: 'var(--color-text)', fontWeight: 500 }}>Pending Reports</span>
                </div>
            </div>

            {/* Bar Chart */}
            <div className="glass-card" style={{ padding: '1.5rem 1rem', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.125rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <TrendingUp size={18} color="var(--color-primary)" />
                    Area Wise Status
                </h2>
                <div style={{ height: '300px', width: '100%' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={areaData} margin={{ top: 0, right: 0, left: -20, bottom: 40 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" angle={-45} textAnchor="end" height={60} tick={{ fontSize: 12 }} />
                            <YAxis tick={{ fontSize: 12 }} />
                            <Tooltip cursor={{ fill: 'var(--color-bg)' }} />
                            <Bar dataKey="clean" stackId="a" fill="var(--color-primary)" name="Clean %" />
                            <Bar dataKey="pending" stackId="a" fill="var(--color-danger)" name="Pending %" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Pie Chart */}
            <div className="glass-card" style={{ padding: '1.5rem 1rem' }}>
                <h2 style={{ fontSize: '1.125rem', marginBottom: '1rem' }}>Reported Waste Types</h2>
                <div style={{ height: '250px', width: '100%' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={wasteTypes}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {wasteTypes.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                {/* Legend */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: '1rem' }}>
                    {wasteTypes.map((type, index) => (
                        <div key={type.name} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                            <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: PIE_COLORS[index] }}></div>
                            {type.name}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
