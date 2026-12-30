import Instagram from './InstagramIcon';
import { ExternalLink, Play } from 'lucide-react';
import { BUSINESS } from '../data/config';

export default function InstagramSection() {
  const instagramPosts = [
    {
      id: 1,
      type: 'post',
      title: '😎 HANDSOME — Our Star Boer Breeder Buck',
      url: BUSINESS.instagram,
      img: `${import.meta.env.BASE_URL}images/handsome-boer-real.jpg`,
      likes: '2.4K+',
    },
    {
      id: 2,
      type: 'reel',
      title: 'Heavy Weight Breeding Male Buck',
      url: BUSINESS.instagram,
      img: `${import.meta.env.BASE_URL}images/goat-boer.jpg`,
      likes: '5.1K+',
    },
    {
      id: 3,
      type: 'reel',
      title: 'Purebred Boer Female Doe Stock',
      url: BUSINESS.instagram,
      img: `${import.meta.env.BASE_URL}images/goat-boer-doe.jpg`,
      likes: '3.8K+',
    },
    {
      id: 4,
      type: 'reel',
      title: 'Healthy Boer Goat Kids Group Update',
      url: BUSINESS.instagram,
      img: `${import.meta.env.BASE_URL}images/goat-boer-kids.jpg`,
      likes: '4.2K+',
    },
  ];

  return (
    <section className="instagram" aria-label="Follow us on Instagram">
      <div className="container">
        <div className="instagram__header" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div className="instagram__icon" style={{ margin: '0 auto 1rem', display: 'inline-flex', padding: '1rem', background: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)', borderRadius: '50%', color: '#fff' }}>
            <Instagram size={36} />
          </div>
          <h2 className="instagram__title">
            Follow <span className="instagram__handle">{BUSINESS.instagramHandle}</span> on Instagram
          </h2>
          <p className="instagram__subtitle">
            Watch daily farm videos, Boer goat stock updates, breeding tips, and live video tours directly from our Instagram feed of <strong>21,000+ followers</strong>!
          </p>
          <div className="instagram__stats">
            <span className="instagram__stat-pill">
              📸 290+ Photos & Reels
            </span>
            <span className="instagram__stat-pill">
              👥 21.1K+ Followers
            </span>
            <span className="instagram__stat-pill">
              🐐 100% Pure Boer Breed
            </span>
          </div>
        </div>

        {/* Instagram Post Cards Grid */}
        <div className="instagram__grid">
          {instagramPosts.map((post) => (
            <a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="instagram-card"
            >
              <div className={`instagram-card__media${post.id === 1 ? ' instagram-card__media--full' : ''}`}>
                <img
                  src={post.img}
                  alt={post.title}
                  loading="lazy"
                />
                <div className="instagram-card__tag">
                  {post.type === 'reel' ? <Play size={12} fill="#fff" /> : <Instagram size={12} />}
                  {post.type.toUpperCase()}
                </div>
              </div>
              <div className="instagram-card__body">
                <h4 className="instagram-card__title">{post.title}</h4>
                <div className="instagram-card__meta">
                  <span>❤️ {post.likes} Likes</span>
                  <span className="instagram-card__link">
                    View Post <ExternalLink size={12} />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <a
            href={BUSINESS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="instagram__btn"
          >
            <Instagram size={20} aria-hidden="true" />
            <span className="instagram__btn-text">
              Visit Official Instagram Profile{' '}
              <span className="instagram__btn-handle">({BUSINESS.instagramHandle})</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
