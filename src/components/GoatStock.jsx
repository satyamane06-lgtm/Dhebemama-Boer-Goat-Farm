import { useState } from 'react';
import { MessageCircle, Calendar, Weight, Heart, Tag, Star } from 'lucide-react';
import InstagramIcon from './InstagramIcon';
import { goats } from '../data/goats';
import { BUSINESS, getWhatsAppLink } from '../data/config';

export default function GoatStock() {
  const [filter, setFilter] = useState('All');

  const featured = goats.find((g) => g.featured);
  const rest = goats.filter((g) => !g.featured);

  // Split the breeder buck's display name so "HANDSOME" is the main focus
  // while keeping the "(Star Breeder Buck)" designation intact.
  const featuredTitle = featured
    ? (() => {
        const match = featured.name.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
        return match
          ? { main: match[1].trim(), designation: `(${match[2].trim()})` }
          : { main: featured.name, designation: '' };
      })()
    : { main: '', designation: '' };

  const filteredGoats = filter === 'All'
    ? rest
    : rest.filter((g) => g.status === filter);

  return (
    <section id="goats" className="section" aria-label="Our goats stock">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Our Stock</span>
          <h2>Our Pure Boer Goats</h2>
          <p>
            Browse our premium Boer goat stock — featuring our star breeder and available animals.
            Contact us on WhatsApp for pricing and live farm visit.
          </p>
        </div>

        {/* ⭐ FEATURED STAR BREEDER — HANDSOME */}
        {featured && (
          <article className="featured-goat" aria-label="Featured champion breeder buck HANDSOME">
            <div className="featured-goat__media">
              <div
                className="featured-goat__backdrop"
                style={{ backgroundImage: `url("${featured.image}")` }}
                aria-hidden="true"
              />
              <img
                className="featured-goat__photo"
                src={featured.image}
                alt={`${featured.name} — Star Boer Breeder Buck at Dhebemama Goat Farm`}
                loading="lazy"
              />
              <div className="featured-goat__badges">
                <span className="featured-goat__badge featured-goat__badge--star">
                  <Star size={13} fill="currentColor" aria-hidden="true" />
                  <span>Star Breeder</span>
                </span>
                <a
                  href={BUSINESS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="featured-goat__badge featured-goat__badge--ig"
                  aria-label={`View HANDSOME on Instagram ${BUSINESS.instagramHandle}`}
                >
                  <InstagramIcon size={14} />
                  <span>{BUSINESS.instagramHandle}</span>
                </a>
              </div>
            </div>

            <div className="featured-goat__content">
              <p className="featured-goat__eyebrow">🏆 Champion Breeder Buck</p>
              <h3 className="featured-goat__name">{featuredTitle.main}</h3>
              {featuredTitle.designation && (
                <p className="featured-goat__designation">{featuredTitle.designation}</p>
              )}
              <p className="featured-goat__breed">{featured.breed}</p>
              <p className="featured-goat__desc">{featured.description}</p>

              <div className="featured-goat__stats">
                {[
                  { icon: <Calendar size={16} />, label: 'Age', val: featured.age },
                  { icon: <Tag size={16} />, label: 'Gender', val: featured.gender },
                  { icon: <Weight size={16} />, label: 'Weight', val: featured.weight },
                  { icon: <Heart size={16} />, label: 'Health', val: featured.healthStatus },
                ].map(({ icon, label, val }) => (
                  <div key={label} className="featured-goat__stat">
                    <span className="featured-goat__stat-icon" aria-hidden="true">{icon}</span>
                    <span className="featured-goat__stat-text">
                      <span className="featured-goat__stat-label">{label}</span>
                      <strong className="featured-goat__stat-value">{val}</strong>
                    </span>
                  </div>
                ))}
              </div>

              <a
                href={getWhatsAppLink(
                  `Hi! I'm interested in learning about your star breeder buck "HANDSOME". Please share details about his stud services and any kids for sale.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp featured-goat__cta"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>Enquire About HANDSOME on WhatsApp</span>
              </a>
            </div>
          </article>
        )}

        {/* Filter Buttons */}
        <div className="goat-stock__filter" role="group" aria-label="Filter goats by availability">
          {['All', 'Available', 'Sold'].map((status) => (
            <button
              key={status}
              type="button"
              className={`goat-stock__filter-btn ${filter === status ? 'active' : ''}`}
              aria-pressed={filter === status}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Goat Cards Grid */}
        {filteredGoats.length === 0 ? (
          <div className="goat-stock__empty" role="status">
            <p className="goat-stock__empty-title">No goats currently listed as {filter}</p>
            <p className="goat-stock__empty-desc">
              Contact us on WhatsApp for the latest available stock and upcoming sales.
            </p>
            <a
              href={getWhatsAppLink(
                `Hi! I'm interested in ${filter === 'Sold' ? 'recently sold / upcoming Boer goat stock' : 'available Boer goats'}. Please share current stock details.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--whatsapp goat-stock__empty-cta"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>Ask for Current Stock on WhatsApp</span>
            </a>
          </div>
        ) : (
        <div className="grid-3">
          {filteredGoats.map((goat) => (
            <div key={goat.id} className="goat-card">
              <div className="goat-card__image">
                <img
                  src={goat.image}
                  alt={`${goat.breed} ${goat.gender} goat at ${BUSINESS.name} in Maharashtra`}
                  loading="lazy"
                />
                <span
                  className={`goat-card__badge goat-card__badge--${goat.status.toLowerCase()}`}
                >
                  {goat.status}
                </span>
              </div>
              <div className="goat-card__body">
                <div className="goat-card__breed">{goat.breed}</div>
                <h3 className="goat-card__name">{goat.name}</h3>

                <div className="goat-card__health">
                  <Heart size={12} />
                  {goat.healthStatus}
                </div>

                <div className="goat-card__details">
                  <div className="goat-card__detail">
                    <Calendar size={14} />
                    <span>{goat.age}</span>
                  </div>
                  <div className="goat-card__detail">
                    <Tag size={14} />
                    <span>{goat.gender}</span>
                  </div>
                  <div className="goat-card__detail">
                    <Weight size={14} />
                    <span>{goat.weight}</span>
                  </div>
                </div>

                <div className="goat-card__price">{goat.price}</div>

                {goat.status === 'Available' && (
                  <a
                    href={getWhatsAppLink(
                      `Hi! I'm interested in the ${goat.breed} goat "${goat.name}" (${goat.age}, ${goat.weight}). Please share more details.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--whatsapp btn--sm goat-card__cta"
                  >
                    <MessageCircle size={16} />
                    <span>Enquire on WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
        )}
      </div>
    </section>
  );
}
