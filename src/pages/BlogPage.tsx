import React from 'react';

// ======================== BLOG POST DATA ========================
interface BlogPost {
  id: number;
  image: string;
  tags: string[];
  title: string;
  description: string;
  date: string;
  comments: number;
  isNew: boolean;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1502139214982-d0ad755818d8?w=600&h=400&fit=crop',
    tags: ['Google', 'Trending', 'New'],
    title: "Koudetat à la Maison #1 (L'intégrale)",
    description: "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
    date: '22 April 2021',
    comments: 10,
    isNew: true,
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=600&h=400&fit=crop',
    tags: ['Google', 'Trending', 'New'],
    title: "Koudetat à la Maison #1 (L'intégrale)",
    description: "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
    date: '22 April 2021',
    comments: 10,
    isNew: true,
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=600&h=400&fit=crop',
    tags: ['Google', 'Trending', 'New'],
    title: "Koudetat à la Maison #1 (L'intégrale)",
    description: "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
    date: '22 April 2021',
    comments: 10,
    isNew: true,
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1550684376-efcbd6e3f031?w=600&h=400&fit=crop',
    tags: ['Google', 'Trending', 'New'],
    title: "Koudetat à la Maison #1 (L'intégrale)",
    description: "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
    date: '22 April 2021',
    comments: 10,
    isNew: true,
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop',
    tags: ['Google', 'Trending', 'New'],
    title: "Koudetat à la Maison #1 (L'intégrale)",
    description: "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
    date: '22 April 2021',
    comments: 10,
    isNew: true,
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600&h=400&fit=crop',
    tags: ['Google', 'Trending', 'New'],
    title: "Koudetat à la Maison #1 (L'intégrale)",
    description: "We focus on ergonomics and meeting you where you work. It's only a keystroke away.",
    date: '22 April 2021',
    comments: 10,
    isNew: true,
  },
];

// ======================== ICON COMPONENTS ========================
const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.667 2.667H3.333C2.597 2.667 2 3.264 2 4v9.333c0 .737.597 1.334 1.333 1.334h9.334c.736 0 1.333-.597 1.333-1.334V4c0-.736-.597-1.333-1.333-1.333z" stroke="#23A6F0" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M10.667 1.333v2.667M5.333 1.333v2.667M2 6.667h12" stroke="#23A6F0" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CommentIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 10.667a1.333 1.333 0 01-1.333 1.333H4.667L2 14.667V3.333A1.333 1.333 0 013.333 2h9.334A1.333 1.333 0 0114 3.333v7.334z" stroke="#23A6F0" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="9" height="16" viewBox="0 0 9 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 1l7 7-7 7" stroke="#23A6F0" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// ======================== BLOG CARD ========================
interface BlogCardProps {
  post: BlogPost;
}

const BlogCard = ({ post }: BlogCardProps) => (
  <div className="blog-card">
    {/* Card Image */}
    <div className="card-image-wrapper">
      <img src={post.image} alt={post.title} />
      {post.isNew && <span className="new-badge">NEW</span>}
    </div>

    {/* Card Content */}
    <div className="card-content">
      {/* Tags */}
      <div className="card-tags">
        {post.tags.map((tag, i) => (
          <React.Fragment key={tag + i}>
            <span className="card-tag" style={{ color: i === 0 ? '#8EC2F2' : '#737373' }}>{tag}</span>
            {i < post.tags.length - 1 && <span className="tag-separator">·</span>}
          </React.Fragment>
        ))}
      </div>

      {/* Title & Description */}
      <h2 className="card-title">{post.title}</h2>
      <p className="card-description">{post.description}</p>

      {/* Meta: Date & Comments */}
      <div className="card-meta">
        <div className="meta-item">
          <CalendarIcon />
          <span className="meta-text">{post.date}</span>
        </div>
        <div className="meta-item">
          <CommentIcon />
          <span className="meta-text">{post.comments} comments</span>
        </div>
      </div>

      {/* Learn More Link */}
      <a href="#" className="learn-more" onClick={(e) => e.preventDefault()}>
        Learn More <ChevronRightIcon />
      </a>
    </div>
  </div>
);

// ======================== BLOG PAGE ========================
const BlogPage = () => (
  <div className="w-full font-['Montserrat'] bg-[#FAFAFA]">
    <style>{`
      .blog-page-inner {
        max-width: 1100px;
        margin: 0 auto;
        padding: 48px 24px;
      }
      .blog-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 32px 30px;
      }
      .blog-card {
        background: #fff;
        border-radius: 4px;
        overflow: hidden;
        box-shadow: 0 1px 4px rgba(0,0,0,0.06);
        transition: box-shadow 0.2s ease, transform 0.2s ease;
      }
      .blog-card:hover {
        box-shadow: 0 4px 16px rgba(0,0,0,0.1);
        transform: translateY(-2px);
      }
      .card-image-wrapper {
        position: relative;
        width: 100%;
        padding-top: 62%;
        overflow: hidden;
      }
      .card-image-wrapper img {
        position: absolute;
        top: 0; left: 0;
        width: 100%; height: 100%;
        object-fit: cover;
      }
      .new-badge {
        position: absolute;
        top: 16px; left: 16px;
        background: #E74040;
        color: #fff;
        font-size: 12px;
        font-weight: 700;
        padding: 4px 10px;
        border-radius: 4px;
        letter-spacing: 0.3px;
        z-index: 2;
      }
      .card-content {
        padding: 24px 24px 28px;
      }
      .card-tags {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 10px;
        flex-wrap: wrap;
      }
      .card-tag {
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
      }
      .tag-separator {
        color: #737373;
        font-size: 12px;
      }
      .card-title {
        font-size: 20px;
        font-weight: 600;
        color: #252B42;
        margin-bottom: 10px;
        line-height: 1.4;
      }
      .card-description {
        font-size: 14px;
        color: #737373;
        line-height: 1.6;
        margin-bottom: 16px;
      }
      .card-meta {
        display: flex;
        align-items: center;
        gap: 20px;
        margin-bottom: 14px;
      }
      .meta-item {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .meta-text {
        font-size: 12px;
        color: #737373;
      }
      .learn-more {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
        font-weight: 600;
        color: #252B42;
        text-decoration: none;
        transition: color 0.2s ease;
      }
      .learn-more:hover { color: #23A6F0; }
      @media (max-width: 768px) {
        .blog-page-inner { padding: 24px 20px; }
        .blog-grid {
          grid-template-columns: 1fr;
          gap: 24px;
          max-width: 400px;
          margin: 0 auto;
        }
        .card-title { font-size: 18px; }
        .card-content { padding: 20px 20px 24px; }
      }
    `}</style>

    <div className="blog-page-inner">
      <div className="blog-grid">
        {blogPosts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  </div>
);

export default BlogPage;