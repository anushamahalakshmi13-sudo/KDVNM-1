import { useState, useRef } from 'react';
import { Heart, MessageCircle, MapPin, Share2, AlertCircle, Plus, X, Image as ImageIcon } from 'lucide-react';

const mockPosts = [
    {
        id: 1,
        user: 'EcoWarrior',
        time: '2 hours ago',
        location: 'Central Park West',
        type: 'Plastic Waste',
        severity: 'Medium',
        likes: 24,
        comments: 5,
        status: 'In Progress',
        image: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    },
    {
        id: 2,
        user: 'GreenCitizen',
        time: '5 hours ago',
        location: 'Downtown Riverside',
        type: 'Hazardous',
        severity: 'High',
        likes: 89,
        comments: 12,
        status: 'Pending',
        image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
    }
];

export default function PublicFeed() {
    const [posts, setPosts] = useState(mockPosts);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // New post state
    const [newPostDesc, setNewPostDesc] = useState('');
    const [newPostType, setNewPostType] = useState('General Waste');
    const [newPostImage, setNewPostImage] = useState(null);
    const fileInputRef = useRef(null);

    const toggleLike = (id) => {
        setPosts(posts.map(post => {
            if (post.id === id) {
                return { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 };
            }
            return post;
        }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setNewPostImage(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCreatePost = (e) => {
        e.preventDefault();

        // Ensure there's at least some content
        if (!newPostDesc && !newPostImage) {
            alert("Please add an image or description to your post!");
            return;
        }

        const newPost = {
            id: Date.now(),
            user: 'You', // In a real app, this comes from Auth
            time: 'Just now',
            location: 'Current Location', // In a real app, from GPS
            type: newPostType,
            severity: 'Medium',
            likes: 0,
            comments: 0,
            status: 'Pending',
            liked: false,
            // Fallback image if none attached
            image: newPostImage || 'https://images.unsplash.com/photo-1582408921715-18e7806365c1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
            description: newPostDesc
        };

        // Add to top of the feed
        setPosts([newPost, ...posts]);

        // Reset and close modal
        setNewPostDesc('');
        setNewPostType('General Waste');
        setNewPostImage(null);
        setIsModalOpen(false);
    };

    return (
        <div className="screen-container" style={{ backgroundColor: 'var(--color-bg)', padding: '0', overflowY: 'auto', position: 'relative' }}>
            <header style={{ position: 'sticky', top: 0, backgroundColor: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(8px)', padding: '1rem 1.5rem', zIndex: 10, borderBottom: '1px solid #E5E7EB', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>Community Feed</h1>
                <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', width: 'auto', fontSize: '0.875rem' }}>Sort: Recent</button>
            </header>

            <div style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingBottom: '90px' }}>
                {posts.map(post => (
                    <article key={post.id} className="glass-card animate-fade-in" style={{ padding: 0, overflow: 'hidden' }}>
                        {/* Header */}
                        <div style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--color-primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--color-primary-dark)' }}>
                                    {post.user.charAt(0)}
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '0.875rem', fontWeight: 600, margin: 0 }}>{post.user}</h3>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-light)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                        <MapPin size={12} /> {post.location}
                                    </p>
                                </div>
                            </div>
                            <span style={{
                                fontSize: '0.75rem', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-full)', fontWeight: 600,
                                backgroundColor: post.status === 'Pending' ? '#FEF3C7' : '#E0F2FE',
                                color: post.status === 'Pending' ? 'var(--color-warning)' : 'var(--color-accent-blue)'
                            }}>
                                {post.status}
                            </span>
                        </div>

                        {/* Optional Text Content */}
                        {post.description && (
                            <div style={{ padding: '0 1rem 1rem 1rem', fontSize: '0.875rem', color: 'var(--color-text)' }}>
                                {post.description}
                            </div>
                        )}

                        {/* Image */}
                        <div style={{ width: '100%', height: '250px', backgroundColor: '#E5E7EB', position: 'relative' }}>
                            <img src={post.image} alt={post.type} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <div style={{ position: 'absolute', top: '10px', right: '10px', backgroundColor: 'rgba(0,0,0,0.6)', color: 'white', padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-sm)', fontSize: '0.75rem', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                <AlertCircle size={14} color={post.severity === 'High' ? '#FCA5A5' : '#FCD34D'} />
                                {post.type}
                            </div>
                        </div>

                        {/* Actions & Meta */}
                        <div style={{ padding: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <button onClick={() => toggleLike(post.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem', color: post.liked ? 'var(--color-danger)' : 'var(--color-text)' }}>
                                        <Heart size={24} fill={post.liked ? 'var(--color-danger)' : 'none'} color={post.liked ? 'var(--color-danger)' : 'currentColor'} />
                                        <span style={{ fontWeight: 600 }}>{post.likes}</span>
                                    </button>
                                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--color-text)' }}>
                                        <MessageCircle size={24} />
                                        <span style={{ fontWeight: 600 }}>{post.comments}</span>
                                    </button>
                                </div>
                                <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text)' }}>
                                    <Share2 size={24} />
                                </button>
                            </div>
                            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>Reported {post.time}</p>
                        </div>
                    </article>
                ))}
            </div>

            {/* Glowing Floating Action Button */}
            <button
                onClick={() => setIsModalOpen(true)}
                className="btn btn-primary"
                style={{
                    position: 'fixed',
                    bottom: '90px',
                    right: '20px',
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 0,
                    boxShadow: '0 10px 25px -5px var(--color-primary), 0 8px 10px -6px var(--color-primary)',
                    zIndex: 50,
                    animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                    border: '3px solid white'
                }}
            >
                <Plus size={32} color="white" strokeWidth={2.5} />
            </button>

            {/* Create Post Modal Overlay */}
            {isModalOpen && (
                <div className="animate-fade-in" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
                    <div className="glass-card" style={{ width: '100%', maxWidth: '500px', backgroundColor: 'white', display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '90vh', overflowY: 'auto' }}>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h2 style={{ fontSize: '1.25rem', margin: 0 }}>Create a Post</h2>
                            <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-light)' }}>
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleCreatePost} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {/* Text Input */}
                            <textarea
                                className="input-field"
                                placeholder="What eco-friendly action did you take today?"
                                rows="3"
                                value={newPostDesc}
                                onChange={(e) => setNewPostDesc(e.target.value)}
                                style={{ resize: 'none' }}
                                autoFocus
                            ></textarea>

                            {/* Image Attachment area */}
                            <div style={{ border: '1px dashed #D1D5DB', borderRadius: 'var(--radius-md)', padding: '1rem', textAlign: 'center', position: 'relative' }}>
                                {newPostImage ? (
                                    <>
                                        <img src={newPostImage} alt="Preview" style={{ width: '100%', maxHeight: '150px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} />
                                        <button
                                            type="button"
                                            onClick={() => setNewPostImage(null)}
                                            style={{ position: 'absolute', top: '5px', right: '5px', background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', padding: '0.25rem', cursor: 'pointer' }}
                                        >
                                            <X size={16} />
                                        </button>
                                    </>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => fileInputRef.current?.click()}
                                        style={{ background: 'none', border: 'none', color: 'var(--color-primary)', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', cursor: 'pointer' }}
                                    >
                                        <ImageIcon size={32} style={{ marginBottom: '0.5rem' }} />
                                        <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Attach a Photo</span>
                                    </button>
                                )}
                                <input
                                    type="file"
                                    accept="image/*"
                                    ref={fileInputRef}
                                    onChange={handleImageChange}
                                    style={{ display: 'none' }}
                                />
                            </div>

                            {/* Tag selector */}
                            <div>
                                <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--color-text-light)', marginBottom: '0.25rem' }}>Tag Category</label>
                                <select
                                    className="input-field"
                                    value={newPostType}
                                    onChange={(e) => setNewPostType(e.target.value)}
                                >
                                    <option>General Waste</option>
                                    <option>Plastic Waste</option>
                                    <option>Organic/Compost</option>
                                    <option>E-Waste</option>
                                    <option>Community Cleanup</option>
                                </select>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                                <button type="button" className="btn btn-outline" style={{ flex: 1 }} onClick={() => setIsModalOpen(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
                                    Post to Feed
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes pulse {
                    0%, 100% { opacity: 1; transform: scale(1); }
                    50% { opacity: .85; transform: scale(1.05); }
                }
            `}</style>
        </div>
    );
}
