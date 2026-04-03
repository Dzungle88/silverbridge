import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import './App.css';

// ==================== UTILITY FUNCTIONS ====================
const getArticles = () => JSON.parse(localStorage.getItem('articles') || '[]');
const saveArticles = (articles) => localStorage.setItem('articles', JSON.stringify(articles));
const getCategories = () => JSON.parse(localStorage.getItem('categories') || '["Khởi nghiệp", "Đầu tư", "Marketing", "Quản lý", "Xu hướng", "Phỏng vấn"]');

// ==================== HEADER COMPONENT ====================
function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <div className="logo-icon">📈</div>
            <span className="logo-text">BizNews</span>
          </Link>
          
          <nav className={`nav ${isMenuOpen ? 'active' : ''}`}>
            <Link to="/" className="nav-link">Trang chủ</Link>
            <Link to="/about" className="nav-link">Giới thiệu</Link>
            <Link to="/resources" className="nav-link">Tài nguyên</Link>
            <Link to="/contact" className="nav-link">Liên hệ</Link>
          </nav>
          
          <div className="header-actions">
            <Link to="/admin" className="btn-admin">Admin</Link>
            <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

// ==================== HERO SECTION ====================
function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg"></div>
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Định Hình Tương Lai
            <span className="gradient-text">Kinh Doanh Của Bạn</span>
          </h1>
          <p className="hero-subtitle">
            Khám phá những insights sâu sắc, câu chuyện thành công và xu hướng kinh doanh mới nhất từ các chuyên gia hàng đầu
          </p>
          <div className="hero-cta">
            <Link to="/resources" className="btn-primary">Khám phá ngay</Link>
            <Link to="/about" className="btn-secondary">Tìm hiểu thêm</Link>
          </div>
        </div>
      </div>
      <div className="hero-scroll">
        <div className="scroll-indicator"></div>
      </div>
    </section>
  );
}

// ==================== WHY CHOOSE SECTION ====================
function WhyChoose() {
  const features = [
    {
      icon: '🎯',
      title: 'Nội dung chất lượng',
      desc: 'Được sàng lọc kỹ lưỡng từ các nguồn uy tín và chuyên gia hàng đầu'
    },
    {
      icon: '🚀',
      title: 'Cập nhật liên tục',
      desc: 'Tin tức mới nhất về startup, đầu tư và xu hướng kinh doanh'
    },
    {
      icon: '💡',
      title: 'Insights sâu sắc',
      desc: 'Phân tích chuyên sâu giúp bạn đưa ra quyết định đúng đắn'
    },
    {
      icon: '🎓',
      title: 'Học hỏi thực tế',
      desc: 'Câu chuyện từ những người đã trải qua và thành công'
    }
  ];
  
  return (
    <section className="why-choose">
      <div className="container">
        <h2 className="section-title">Tại sao chọn BizNews</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card" data-aos="fade-up" data-aos-delay={index * 100}>
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== FEATURED ARTICLES ====================
function FeaturedArticles() {
  const [articles, setArticles] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const categories = getCategories();
  
  useEffect(() => {
    const allArticles = getArticles().filter(a => a.published);
    setArticles(allArticles.slice(0, 6));
  }, []);
  
  const filteredArticles = selectedCategory === 'all' 
    ? articles 
    : articles.filter(a => a.category === selectedCategory);
  
  return (
    <section className="featured-articles">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Bài viết nổi bật</h2>
          <div className="category-filter">
            <button 
              className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              Tất cả
            </button>
            {categories.map(cat => (
              <button 
                key={cat}
                className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        
        <div className="articles-grid">
          {filteredArticles.length === 0 ? (
            <div className="no-articles">
              <p>Chưa có bài viết nào. Vào trang <Link to="/admin">Admin</Link> để thêm bài viết.</p>
            </div>
          ) : (
            filteredArticles.map((article) => (
              <Link to={`/article/${article.id}`} key={article.id} className="article-card">
                {article.image && (
                  <div className="article-image">
                    <img src={article.image} alt={article.title} />
                    <span className="article-category">{article.category}</span>
                  </div>
                )}
                <div className="article-content">
                  <h3>{article.title}</h3>
                  <p className="article-excerpt">{article.excerpt}</p>
                  <div className="article-meta">
                    <span className="meta-author">👤 {article.author}</span>
                    <span className="meta-date">📅 {new Date(article.createdAt).toLocaleDateString('vi-VN')}</span>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
        
        {filteredArticles.length > 0 && (
          <div className="view-all">
            <Link to="/resources" className="btn-primary">Xem tất cả bài viết</Link>
          </div>
        )}
      </div>
    </section>
  );
}

// ==================== TESTIMONIALS ====================
function Testimonials() {
  const testimonials = [
    {
      quote: "BizNews đã giúp tôi nắm bắt được xu hướng thị trường và đưa ra quyết định đầu tư đúng đắn. Nội dung chất lượng, cập nhật nhanh chóng!",
      author: "Nguyễn Văn A",
      role: "CEO, Startup Tech"
    },
    {
      quote: "Những insights về marketing và phát triển kinh doanh ở đây vô cùng giá trị. Tôi đã áp dụng nhiều chiến lược và thấy kết quả rõ rệt.",
      author: "Trần Thị B",
      role: "Marketing Director"
    },
    {
      quote: "Là một founder mới, tôi học được rất nhiều từ các câu chuyện thành công và thất bại được chia sẻ. Đây là nguồn cảm hứng không thể thiếu!",
      author: "Lê Minh C",
      role: "Founder, E-commerce"
    }
  ];
  
  return (
    <section className="testimonials">
      <div className="container">
        <h2 className="section-title">Độc giả nói gì về chúng tôi</h2>
        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <div key={index} className="testimonial-card">
              <div className="quote-icon">❝</div>
              <p className="testimonial-quote">{item.quote}</p>
              <div className="testimonial-author">
                <strong>{item.author}</strong>
                <span>{item.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ==================== FOOTER ====================
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-col">
            <div className="footer-logo">
              <div className="logo-icon">📈</div>
              <span>BizNews</span>
            </div>
            <p>Nền tảng tin tức kinh doanh hàng đầu dành cho các nhà khởi nghiệp và doanh nhân Việt Nam.</p>
          </div>
          
          <div className="footer-col">
            <h4>Khám phá</h4>
            <Link to="/">Trang chủ</Link>
            <Link to="/resources">Bài viết</Link>
            <Link to="/about">Giới thiệu</Link>
          </div>
          
          <div className="footer-col">
            <h4>Kết nối</h4>
            <a href="mailto:contact@biznews.vn">contact@biznews.vn</a>
            <a href="tel:+84123456789">+84 123 456 789</a>
          </div>
          
          <div className="footer-col">
            <h4>Theo dõi</h4>
            <div className="social-links">
              <a href="#" className="social-link">Facebook</a>
              <a href="#" className="social-link">LinkedIn</a>
              <a href="#" className="social-link">Twitter</a>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© 2026 BizNews. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

// ==================== HOME PAGE ====================
function HomePage() {
  return (
    <div className="home-page">
      <Hero />
      <WhyChoose />
      <FeaturedArticles />
      <Testimonials />
    </div>
  );
}

// ==================== ARTICLE DETAIL PAGE ====================
function ArticleDetail() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  
  useEffect(() => {
    const articles = getArticles();
    const found = articles.find(a => a.id === id);
    setArticle(found);
  }, [id]);
  
  if (!article) {
    return (
      <div className="container" style={{padding: '100px 20px', textAlign: 'center'}}>
        <h2>Bài viết không tồn tại</h2>
        <Link to="/" className="btn-primary" style={{marginTop: '20px'}}>Về trang chủ</Link>
      </div>
    );
  }
  
  return (
    <div className="article-detail">
      <div className="article-detail-hero" style={{backgroundImage: article.image ? `url(${article.image})` : 'none'}}>
        <div className="article-detail-overlay"></div>
        <div className="container">
          <div className="article-detail-header">
            <span className="detail-category">{article.category}</span>
            <h1>{article.title}</h1>
            <div className="detail-meta">
              <span>👤 {article.author}</span>
              <span>📅 {new Date(article.createdAt).toLocaleDateString('vi-VN')}</span>
              <span>⏱️ {article.readTime || '5'} phút đọc</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="container">
        <div className="article-detail-content">
          <div className="article-body" dangerouslySetInnerHTML={{__html: article.content}} />
          
          <div className="article-share">
            <h3>Chia sẻ bài viết</h3>
            <div className="share-buttons">
              <button className="share-btn">Facebook</button>
              <button className="share-btn">LinkedIn</button>
              <button className="share-btn">Twitter</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== RESOURCES PAGE ====================
function ResourcesPage() {
  const [articles, setArticles] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const categories = getCategories();
  
  useEffect(() => {
    const allArticles = getArticles().filter(a => a.published);
    setArticles(allArticles);
  }, []);
  
  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  
  return (
    <div className="resources-page">
      <div className="resources-header">
        <div className="container">
          <h1>Tài nguyên & Bài viết</h1>
          <p>Khám phá kho tàng kiến thức về kinh doanh và khởi nghiệp</p>
        </div>
      </div>
      
      <div className="container">
        <div className="resources-controls">
          <input 
            type="text" 
            placeholder="🔍 Tìm kiếm bài viết..." 
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          
          <div className="category-filter">
            <button 
              className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              Tất cả
            </button>
            {categories.map(cat => (
              <button 
                key={cat}
                className={`filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        
        <div className="articles-grid">
          {filteredArticles.length === 0 ? (
            <div className="no-articles">
              <p>Không tìm thấy bài viết nào phù hợp.</p>
            </div>
          ) : (
            filteredArticles.map((article) => (
              <Link to={`/article/${article.id}`} key={article.id} className="article-card">
                {article.image && (
                  <div className="article-image">
                    <img src={article.image} alt={article.title} />
                    <span className="article-category">{article.category}</span>
                  </div>
                )}
                <div className="article-content">
                  <h3>{article.title}</h3>
                  <p className="article-excerpt">{article.excerpt}</p>
                  <div className="article-meta">
                    <span className="meta-author">👤 {article.author}</span>
                    <span className="meta-date">📅 {new Date(article.createdAt).toLocaleDateString('vi-VN')}</span>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// ==================== ADMIN PAGE ====================
function AdminPage() {
  const [articles, setArticles] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentArticle, setCurrentArticle] = useState(null);
  const navigate = useNavigate();
  
  useEffect(() => {
    setArticles(getArticles());
  }, []);
  
  const handleDelete = (id) => {
    if (window.confirm('Bạn có chắc muốn xóa bài viết này?')) {
      const updated = articles.filter(a => a.id !== id);
      saveArticles(updated);
      setArticles(updated);
    }
  };
  
  const handleEdit = (article) => {
    setCurrentArticle(article);
    setIsEditing(true);
  };
  
  const handleNew = () => {
    setCurrentArticle({
      id: Date.now().toString(),
      title: '',
      excerpt: '',
      content: '',
      category: 'Khởi nghiệp',
      author: '',
      image: '',
      published: false,
      createdAt: new Date().toISOString()
    });
    setIsEditing(true);
  };
  
  return (
    <div className="admin-page">
      <div className="container">
        <div className="admin-header">
          <h1>Quản lý Bài viết</h1>
          <button className="btn-primary" onClick={handleNew}>+ Thêm bài viết mới</button>
        </div>
        
        {!isEditing ? (
          <div className="admin-list">
            {articles.length === 0 ? (
              <p className="no-articles">Chưa có bài viết nào. Hãy tạo bài viết đầu tiên!</p>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Tiêu đề</th>
                    <th>Danh mục</th>
                    <th>Tác giả</th>
                    <th>Ngày tạo</th>
                    <th>Trạng thái</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {articles.map(article => (
                    <tr key={article.id}>
                      <td>{article.title}</td>
                      <td>{article.category}</td>
                      <td>{article.author}</td>
                      <td>{new Date(article.createdAt).toLocaleDateString('vi-VN')}</td>
                      <td>
                        <span className={`status ${article.published ? 'published' : 'draft'}`}>
                          {article.published ? 'Đã xuất bản' : 'Nháp'}
                        </span>
                      </td>
                      <td className="actions">
                        <button onClick={() => handleEdit(article)} className="btn-edit">Sửa</button>
                        <button onClick={() => handleDelete(article.id)} className="btn-delete">Xóa</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        ) : (
          <ArticleEditor 
            article={currentArticle} 
            onSave={(savedArticle) => {
              const existing = articles.find(a => a.id === savedArticle.id);
              let updated;
              if (existing) {
                updated = articles.map(a => a.id === savedArticle.id ? savedArticle : a);
              } else {
                updated = [...articles, savedArticle];
              }
              saveArticles(updated);
              setArticles(updated);
              setIsEditing(false);
              setCurrentArticle(null);
            }}
            onCancel={() => {
              setIsEditing(false);
              setCurrentArticle(null);
            }}
          />
        )}
      </div>
    </div>
  );
}

// ==================== ARTICLE EDITOR ====================
function ArticleEditor({ article, onSave, onCancel }) {
  const [formData, setFormData] = useState(article);
  const categories = getCategories();
  
  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.excerpt || !formData.content) {
      alert('Vui lòng điền đầy đủ thông tin!');
      return;
    }
    onSave(formData);
  };
  
  return (
    <div className="article-editor">
      <h2>{article.title ? 'Chỉnh sửa bài viết' : 'Tạo bài viết mới'}</h2>
      
      <form onSubmit={handleSubmit} className="editor-form">
        <div className="form-group">
          <label>Tiêu đề *</label>
          <input 
            type="text" 
            value={formData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="Nhập tiêu đề bài viết..."
          />
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Danh mục *</label>
            <select 
              value={formData.category}
              onChange={(e) => handleChange('category', e.target.value)}
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label>Tác giả *</label>
            <input 
              type="text" 
              value={formData.author}
              onChange={(e) => handleChange('author', e.target.value)}
              placeholder="Tên tác giả..."
            />
          </div>
        </div>
        
        <div className="form-group">
          <label>URL Hình ảnh</label>
          <input 
            type="text" 
            value={formData.image}
            onChange={(e) => handleChange('image', e.target.value)}
            placeholder="https://example.com/image.jpg"
          />
          {formData.image && (
            <div className="image-preview">
              <img src={formData.image} alt="Preview" />
            </div>
          )}
        </div>
        
        <div className="form-group">
          <label>Mô tả ngắn *</label>
          <textarea 
            value={formData.excerpt}
            onChange={(e) => handleChange('excerpt', e.target.value)}
            placeholder="Mô tả ngắn gọn về bài viết (hiển thị trên card)..."
            rows="3"
          />
        </div>
        
        <div className="form-group">
          <label>Nội dung *</label>
          <textarea 
            value={formData.content}
            onChange={(e) => handleChange('content', e.target.value)}
            placeholder="Nội dung bài viết (hỗ trợ HTML)..."
            rows="15"
            className="content-editor"
          />
        </div>
        
        <div className="form-group">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={formData.published}
              onChange={(e) => handleChange('published', e.target.checked)}
            />
            <span>Xuất bản bài viết</span>
          </label>
        </div>
        
        <div className="form-actions">
          <button type="button" onClick={onCancel} className="btn-secondary">Hủy</button>
          <button type="submit" className="btn-primary">Lưu bài viết</button>
        </div>
      </form>
    </div>
  );
}

// ==================== ABOUT PAGE ====================
function AboutPage() {
  return (
    <div className="about-page">
      <div className="about-header">
        <div className="container">
          <h1>Về BizNews</h1>
        </div>
      </div>
      
      <div className="container">
        <div className="about-content">
          <section className="about-section">
            <h2>Câu chuyện của chúng tôi</h2>
            <p>BizNews được thành lập với sứ mệnh mang đến những insights giá trị nhất về kinh doanh, khởi nghiệp và đầu tư cho cộng đồng doanh nhân Việt Nam.</p>
          </section>
          
          <section className="about-section">
            <h2>Sứ mệnh</h2>
            <p>Chúng tôi tin rằng kiến thức là chìa khóa để mở ra những cơ hội mới. Mỗi ngày, chúng tôi cập nhật những xu hướng mới nhất, phân tích chuyên sâu và câu chuyện thành công từ các doanh nhân hàng đầu.</p>
          </section>
        </div>
      </div>
    </div>
  );
}

// ==================== CONTACT PAGE ====================
function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất có thể.');
    setFormData({ name: '', email: '', message: '' });
  };
  
  return (
    <div className="contact-page">
      <div className="contact-header">
        <div className="container">
          <h1>Liên hệ với chúng tôi</h1>
        </div>
      </div>
      
      <div className="container">
        <div className="contact-content">
          <div className="contact-info">
            <h2>Thông tin liên hệ</h2>
            <div className="info-item">
              <strong>📧 Email:</strong>
              <span>contact@biznews.vn</span>
            </div>
            <div className="info-item">
              <strong>📞 Điện thoại:</strong>
              <span>+84 123 456 789</span>
            </div>
            <div className="info-item">
              <strong>📍 Địa chỉ:</strong>
              <span>Hà Nội, Việt Nam</span>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="contact-form">
            <h2>Gửi tin nhắn</h2>
            <div className="form-group">
              <input 
                type="text" 
                placeholder="Họ tên *"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <input 
                type="email" 
                placeholder="Email *"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <textarea 
                placeholder="Nội dung tin nhắn *"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                rows="6"
                required
              />
            </div>
            <button type="submit" className="btn-primary">Gửi tin nhắn</button>
          </form>
        </div>
      </div>
    </div>
  );
}

// ==================== MAIN APP ====================
function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/article/:id" element={<ArticleDetail />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
