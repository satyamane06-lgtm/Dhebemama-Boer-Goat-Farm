import { useState } from 'react';
import { MessageCircle, Calendar, Weight, Heart, Tag, Star } from 'lucide-react';
import InstagramIcon from './InstagramIcon';
import { goats } from '../data/goats';
import { BUSINESS, getWhatsAppLink } from '../data/config';

export default function GoatStock() {
  const [filter, setFilter] = useState('All');

  const featured = goats.find((g) => g.featured);
  const rest = goats.filter((g) => !g.featured);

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
          <div className="featured-goat">
            <div className="featured-goat__media">
              <img
                src={featured.image}
                alt={`${featured.name} — Star Boer Breeder Buck at Dhebemama Goat Farm`}
                loading="lazy"
              />
              <div className="featured-goat__badges">
                <span className="featured-goat__badge featured-goat__badge--ig">
                  <InstagramIcon size={12} />
                  <span>@dhebe.mama__boer_goat_farm</span>
                </span>
                <span className="featured-goat__badge featured-goat__badge--star">
                  <Star size={12} fill="currentColor" />
                  <span>Star Breeder</span>
                </span>
              </div>
            </div>

            <div className="featured-goat__content">
              <p className="featured-goat__eyebrow">🏆 Champion Breeder Buck</p>
              <h3 className="featured-goat__name">{featured.name}</h3>
              <p className="featured-goat__breed">{featured.breed}</p>
              <p className="featured-goat__desc">{featured.description}</p>

              <div className="featured-goat__stats">
                {[
                  { icon: <Calendar size={14} />, label: 'Age', val: featured.age },
                  { icon: <Tag size={14} />, label: 'Gender', val: featured.gender },
                  { icon: <Weight size={14} />, label: 'Weight', val: featured.weight },
                  { icon: <Heart size={14} />, label: 'Health', val: featured.healthStatus },
                ].map(({ icon, label, val }) => (
                  <div key={label} className="featured-goat__stat">
                    <span className="featured-goat__stat-icon">{icon}</span>
                    <span className="featured-goat__stat-text">
                      <strong>{label}:</strong> {val}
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
                <MessageCircle size={18} />
                <span>Enquire About HANDSOME on WhatsApp</span>
              </a>
            </div>
          </div>
        )}

        {/* Filter Buttons */}
        <div className="goat-stock__filter">
          {['All', 'Available', 'Sold'].map((status) => (
            <button
              key={status}
              className={`goat-stock__filter-btn ${filter === status ? 'active' : ''}`}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Goat Cards Grid */}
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
      </div>
    </section>
  );
}
