'use client'
import React, { useState } from 'react';
import { Plus, Trash2, Users, FileText, Settings, Bell, Search, Filter, Eye } from 'lucide-react';

const ClubDashboard = () => {
  const [activeTab, setActiveTab] = useState('posts');
  const [showAddPost, setShowAddPost] = useState(false);
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: 'Weekly Training Schedule Updated',
      content: 'New training sessions have been added for this week. Please check the updated schedule.',
      date: '2025-01-15',
      author: 'Coach Smith',
      views: 45,
      type: 'announcement'
    },
    {
      id: 2,
      title: 'Match Results: Victory Against Central Poly',
      content: 'Great performance by the team! We won 3-1 against Central Polytechnic.',
      date: '2025-01-12',
      author: 'Team Captain',
      views: 78,
      type: 'news'
    }
  ]);

  const [members] = useState([
    {
      id: 1,
      name: 'John Mukamuri',
      email: 'john.mukamuri@student.byopoly.co.zw',
      role: 'Captain',
      joinDate: '2024-08-15',
      status: 'active'
    },
    {
      id: 2,
      name: 'Sarah Chigumira',
      email: 'sarah.chigumira@student.byopoly.co.zw',
      role: 'Secretary',
      joinDate: '2024-08-20',
      status: 'active'
    },
    {
      id: 3,
      name: 'Mike Moyo',
      email: 'mike.moyo@student.byopoly.co.zw',
      role: 'Member',
      joinDate: '2024-09-10',
      status: 'inactive'
    }
  ]);

  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    type: 'announcement'
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const handleAddPost = () => {
    if (newPost.title && newPost.content) {
      const post = {
        id: posts.length + 1,
        ...newPost,
        date: new Date().toISOString().split('T')[0],
        author: 'Admin',
        views: 0
      };
      setPosts([post, ...posts]);
      setNewPost({ title: '', content: '', type: 'announcement' });
      setShowAddPost(false);
    }
  };

  const handleDeletePost = (id) => {
    setPosts(posts.filter(post => post.id !== id));
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || post.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#f5f6fa', 
      fontFamily: 'system-ui, -apple-system, sans-serif' 
    }}>
      {/* Header */}
      <header style={{
        backgroundColor: '#2c3e50',
        color: 'white',
        padding: '1rem 2rem',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          <h1 style={{ margin: 0, fontSize: '1.5rem' }}>Football Club Dashboard</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Bell size={20} style={{ cursor: 'pointer' }} />
            <Settings size={20} style={{ cursor: 'pointer' }} />
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: '#34495e',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1rem',
              fontWeight: 'bold'
            }}>
              SM
            </div>
          </div>
        </div>
      </header>

      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '2rem',
        display: 'flex',
        gap: '2rem'
      }}>
        {/* Sidebar */}
        <nav style={{
          width: '250px',
          backgroundColor: 'white',
          borderRadius: '10px',
          padding: '1.5rem',
          height: 'fit-content',
          boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
        }}>
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ margin: '0 0 1rem 0', color: '#2c3e50' }}>Navigation</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {[
                { id: 'posts', label: 'Posts', icon: FileText },
                { id: 'members', label: 'Members', icon: Users }
              ].map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.75rem 1rem',
                      border: 'none',
                      borderRadius: '8px',
                      backgroundColor: activeTab === tab.id ? '#3498db' : 'transparent',
                      color: activeTab === tab.id ? 'white' : '#2c3e50',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      fontSize: '0.9rem'
                    }}
                  >
                    <Icon size={16} />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stats */}
          <div style={{
            backgroundColor: '#ecf0f1',
            borderRadius: '8px',
            padding: '1rem'
          }}>
            <h4 style={{ margin: '0 0 1rem 0', color: '#2c3e50' }}>Club Stats</h4>
            <div style={{ fontSize: '0.9rem', color: '#7f8c8d' }}>
              <div style={{ marginBottom: '0.5rem' }}>Total Posts: {posts.length}</div>
              <div style={{ marginBottom: '0.5rem' }}>Active Members: {members.filter(m => m.status === 'active').length}</div>
              <div>Total Members: {members.length}</div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main style={{ flex: 1 }}>
          {/* Search and Filter Bar */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '10px',
            padding: '1.5rem',
            marginBottom: '2rem',
            boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
            display: 'flex',
            gap: '1rem',
            alignItems: 'center'
          }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={16} style={{ 
                position: 'absolute', 
                left: '12px', 
                top: '50%', 
                transform: 'translateY(-50%)', 
                color: '#7f8c8d' 
              }} />
              <input
                type="text"
                placeholder={`Search ${activeTab}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem 0.75rem 0.75rem 2.5rem',
                  border: '1px solid #ddd',
                  borderRadius: '8px',
                  fontSize: '0.9rem'
                }}
              />
            </div>
            
            {activeTab === 'posts' && (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Filter size={16} style={{ color: '#7f8c8d' }} />
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    style={{
                      padding: '0.75rem',
                      border: '1px solid #ddd',
                      borderRadius: '8px',
                      fontSize: '0.9rem'
                    }}
                  >
                    <option value="all">All Types</option>
                    <option value="announcement">Announcements</option>
                    <option value="news">News</option>
                    <option value="event">Events</option>
                  </select>
                </div>
                <button
                  onClick={() => setShowAddPost(true)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1rem',
                    backgroundColor: '#27ae60',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    fontWeight: '500'
                  }}
                >
                  <Plus size={16} />
                  Add Post
                </button>
              </>
            )}
          </div>

          {/* Posts Tab */}
          {activeTab === 'posts' && (
            <div>
              {/* Add Post Modal */}
              {showAddPost && (
                <div style={{
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  backgroundColor: 'rgba(0,0,0,0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 1000
                }}>
                  <div style={{
                    backgroundColor: 'white',
                    borderRadius: '10px',
                    padding: '2rem',
                    width: '90%',
                    maxWidth: '500px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
                  }}>
                    <h3 style={{ margin: '0 0 1.5rem 0', color: '#2c3e50' }}>Add New Post</h3>
                    
                    <div style={{ marginBottom: '1rem' }}>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                        Post Type
                      </label>
                      <select
                        value={newPost.type}
                        onChange={(e) => setNewPost({...newPost, type: e.target.value})}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '1px solid #ddd',
                          borderRadius: '8px',
                          fontSize: '0.9rem'
                        }}
                      >
                        <option value="announcement">Announcement</option>
                        <option value="news">News</option>
                        <option value="event">Event</option>
                      </select>
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                        Title
                      </label>
                      <input
                        type="text"
                        value={newPost.title}
                        onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '1px solid #ddd',
                          borderRadius: '8px',
                          fontSize: '0.9rem'
                        }}
                        placeholder="Enter post title..."
                      />
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>
                        Content
                      </label>
                      <textarea
                        value={newPost.content}
                        onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                        rows={4}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          border: '1px solid #ddd',
                          borderRadius: '8px',
                          fontSize: '0.9rem',
                          resize: 'vertical'
                        }}
                        placeholder="Write your post content..."
                      />
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                      <button
                        onClick={() => setShowAddPost(false)}
                        style={{
                          padding: '0.75rem 1.5rem',
                          border: '1px solid #ddd',
                          borderRadius: '8px',
                          backgroundColor: 'white',
                          color: '#666',
                          cursor: 'pointer'
                        }}
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleAddPost}
                        style={{
                          padding: '0.75rem 1.5rem',
                          border: 'none',
                          borderRadius: '8px',
                          backgroundColor: '#27ae60',
                          color: 'white',
                          cursor: 'pointer',
                          fontWeight: '500'
                        }}
                      >
                        Add Post
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Posts List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {filteredPosts.map(post => (
                  <div key={post.id} style={{
                    backgroundColor: 'white',
                    borderRadius: '10px',
                    padding: '1.5rem',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                    border: '1px solid #f0f0f0'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                          <span style={{
                            fontSize: '0.75rem',
                            padding: '0.25rem 0.5rem',
                            backgroundColor: post.type === 'announcement' ? '#3498db' : post.type === 'news' ? '#27ae60' : '#e74c3c',
                            color: 'white',
                            borderRadius: '12px',
                            textTransform: 'uppercase',
                            fontWeight: '500'
                          }}>
                            {post.type}
                          </span>
                          <span style={{ fontSize: '0.8rem', color: '#7f8c8d' }}>
                            {post.date} by {post.author}
                          </span>
                        </div>
                        <h3 style={{ margin: '0 0 0.5rem 0', color: '#2c3e50' }}>{post.title}</h3>
                        <p style={{ margin: 0, color: '#666', lineHeight: '1.5' }}>{post.content}</p>
                      </div>
                      <button
                        onClick={() => handleDeletePost(post.id)}
                        style={{
                          padding: '0.5rem',
                          border: 'none',
                          borderRadius: '6px',
                          backgroundColor: '#e74c3c',
                          color: 'white',
                          cursor: 'pointer',
                          marginLeft: '1rem'
                        }}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: '#7f8c8d' }}>
                      <Eye size={14} />
                      {post.views} views
                    </div>
                  </div>
                ))}
                {filteredPosts.length === 0 && (
                  <div style={{
                    backgroundColor: 'white',
                    borderRadius: '10px',
                    padding: '3rem',
                    textAlign: 'center',
                    color: '#7f8c8d'
                  }}>
                    No posts found matching your search criteria.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Members Tab */}
          {activeTab === 'members' && (
            <div style={{
              backgroundColor: 'white',
              borderRadius: '10px',
              overflow: 'hidden',
              boxShadow: '0 2px 10px rgba(0,0,0,0.05)'
            }}>
              <div style={{
                padding: '1.5rem',
                borderBottom: '1px solid #f0f0f0',
                backgroundColor: '#f8f9fa'
              }}>
                <h3 style={{ margin: 0, color: '#2c3e50' }}>Club Members</h3>
              </div>
              
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f8f9fa' }}>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#2c3e50' }}>Name</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#2c3e50' }}>Email</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#2c3e50' }}>Role</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#2c3e50' }}>Join Date</th>
                      <th style={{ padding: '1rem', textAlign: 'left', fontWeight: '600', color: '#2c3e50' }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredMembers.map(member => (
                      <tr key={member.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                        <td style={{ padding: '1rem', color: '#2c3e50' }}>{member.name}</td>
                        <td style={{ padding: '1rem', color: '#666' }}>{member.email}</td>
                        <td style={{ padding: '1rem' }}>
                          <span style={{
                            padding: '0.25rem 0.5rem',
                            borderRadius: '12px',
                            fontSize: '0.75rem',
                            fontWeight: '500',
                            backgroundColor: member.role === 'Captain' ? '#e74c3c' : member.role === 'Secretary' ? '#3498db' : '#95a5a6',
                            color: 'white'
                          }}>
                            {member.role}
                          </span>
                        </td>
                        <td style={{ padding: '1rem', color: '#666' }}>{member.joinDate}</td>
                        <td style={{ padding: '1rem' }}>
                          <span style={{
                            padding: '0.25rem 0.5rem',
                            borderRadius: '12px',
                            fontSize: '0.75rem',
                            fontWeight: '500',
                            backgroundColor: member.status === 'active' ? '#27ae60' : '#95a5a6',
                            color: 'white'
                          }}>
                            {member.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {filteredMembers.length === 0 && (
                <div style={{
                  padding: '3rem',
                  textAlign: 'center',
                  color: '#7f8c8d'
                }}>
                  No members found matching your search criteria.
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ClubDashboard;