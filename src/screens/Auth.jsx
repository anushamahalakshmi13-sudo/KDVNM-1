import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Phone, Key, Chrome, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import logo from '../assets/logo.png';

export default function Auth() {
    const { t, i18n } = useTranslation();
    const [authMethod, setAuthMethod] = useState(''); // 'email' | 'phone' | ''
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleAuth = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            // Mock auth successful logic
            // Always show the waste types screen (Onboarding) upon sign-in
            navigate('/onboarding');
        }, 1500); // simulate network request
    };

    const toggleLanguage = () => {
        const newLang = i18n.language === 'en' ? 'ta' : 'en';
        i18n.changeLanguage(newLang);
    };

    return (
        <div className="screen-container" style={{ justifyContent: 'center', backgroundColor: 'var(--color-bg)', position: 'relative' }}>
            <button
                onClick={toggleLanguage}
                style={{ position: 'absolute', top: '1rem', right: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'none', border: 'none', color: 'var(--color-primary)', cursor: 'pointer', fontWeight: 600 }}
            >
                <Globe size={20} />
                {i18n.language === 'en' ? 'தமிழ்' : 'English'}
            </button>
            <div className="glass-card animate-fade-in" style={{ textAlign: 'center' }}>
                <div style={{
                    width: '96px',
                    height: '96px',
                    margin: '0 auto 1.5rem auto',
                    borderRadius: 'var(--radius-lg)',
                    overflow: 'hidden',
                    backgroundColor: 'var(--color-bg)'
                }}>
                    <img src={logo} alt="KADAMBAVANAM Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>

                <h1 className="header" style={{ marginBottom: '0.5rem' }}>{t('Welcome to KADAMBAVANAM')}</h1>
                <p style={{ marginBottom: '2rem' }}>{t('Learn and manage waste responsibly.')}</p>

                {!authMethod ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <button
                            className="btn"
                            style={{ backgroundColor: 'white', border: '1px solid #E5E7EB', color: 'var(--color-text)', display: 'flex', gap: '0.75rem' }}
                            onClick={handleAuth}
                        >
                            <Chrome size={20} color="#4285F4" />
                            {t('Sign in with Google')}
                        </button>
                        <button
                            className="btn btn-outline"
                            style={{ display: 'flex', gap: '0.75rem' }}
                            onClick={() => setAuthMethod('phone')}
                        >
                            <Phone size={20} />
                            {t('Sign in with Phone')}
                        </button>
                        <button
                            className="btn btn-outline"
                            style={{ display: 'flex', gap: '0.75rem' }}
                            onClick={() => setAuthMethod('email')}
                        >
                            <Mail size={20} />
                            {t('Sign in with Email')}
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleAuth} className="animate-fade-in">
                        {authMethod === 'email' ? (
                            <>
                                <div style={{ position: 'relative' }}>
                                    <Mail size={18} style={{ position: 'absolute', top: '14px', left: '12px', color: '#9CA3AF' }} />
                                    <input type="email" placeholder={t('Email address')} className="input-field" style={{ paddingLeft: '2.5rem' }} required />
                                </div>
                                <div style={{ position: 'relative' }}>
                                    <Key size={18} style={{ position: 'absolute', top: '14px', left: '12px', color: '#9CA3AF' }} />
                                    <input type="password" placeholder={t('Password')} className="input-field" style={{ paddingLeft: '2.5rem' }} required />
                                </div>
                            </>
                        ) : (
                            <>
                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                    <select className="input-field" style={{ width: '80px', padding: '0.75rem 0.5rem' }}>
                                        <option>+1</option>
                                        <option>+44</option>
                                        <option>+91</option>
                                    </select>
                                    <input type="tel" placeholder={t('Phone Number')} className="input-field" required />
                                </div>
                            </>
                        )}

                        <button type="submit" className="btn btn-primary" disabled={loading} style={{ marginTop: '0.5rem' }}>
                            {loading ? t('Authenticating...') : t('Sign In')}
                        </button>
                        <button
                            type="button"
                            className="btn btn-outline"
                            style={{ marginTop: '1rem', border: 'none', color: '#6B7280' }}
                            onClick={() => setAuthMethod('')}
                        >
                            {t('Back to options')}
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
