import React, { useState } from 'react';
import { 
  Star, 
  MessageSquare, 
  ThumbsUp, 
  Flag, 
  CheckCircle, 
  Trash2, 
  Filter,
  User,
  ShoppingBag,
  Stethoscope,
  MoreVertical,
  Search,
  AlertCircle
} from 'lucide-react';

export const AdminReviews = () => {
  const [filterType, setFilterType] = useState('all');

  const reviews = [
    {
      id: 'REV-001',
      author: 'Ahmad Mustafa',
      subject: 'Dr. Sarah Ahmed',
      type: 'doctor',
      rating: 5,
      comment: 'Excellent surgery, very professional and painless extraction. Highly recommended.',
      date: '2026-04-22',
      status: 'published'
    },
    {
      id: 'REV-002',
      author: 'Laila Hassan',
      subject: 'Composite Resin Kit',
      type: 'product',
      rating: 4,
      comment: 'Good quality material, but the packaging was slightly damaged upon arrival.',
      date: '2026-04-21',
      status: 'pending'
    },
    {
      id: 'REV-003',
      author: 'Zaid Al-Ali',
      subject: 'Dr. John Smith',
      type: 'doctor',
      rating: 2,
      comment: 'The appointment was delayed by 45 minutes without any prior notice.',
      date: '2026-04-20',
      status: 'flagged'
    }
  ];

  const renderStars = (rating) => (
    <div className="d-flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star 
          key={s} 
          size={14} 
          fill={s <= rating ? 'var(--color-warning)' : 'transparent'} 
          className={s <= rating ? 'text-warning' : 'text-muted'} 
        />
      ))}
    </div>
  );

  return (
    <div className="w-full">
      <div className="d-flex justify-between align-center mb-8">
        <div>
          <h1 className="mb-1">Feedback Moderation</h1>
          <p className="text-muted">Monitor and audit platform-wide ratings and testimonials</p>
        </div>
        <div className="d-flex gap-4">
          <div className="stat-pill glass-morphism p-3 px-6 rounded-2xl border d-flex align-center gap-3">
            <MessageSquare className="text-primary" size={20} />
            <div>
              <div className="font-bold">4.8/5.0</div>
              <div className="text-muted small uppercase font-bold" style={{ fontSize: '0.65rem' }}>Global Rating</div>
            </div>
          </div>
        </div>
      </div>

      <div className="admin-container bg-white rounded-2xl border shadow-sm overflow-hidden">
        <div className="p-4 border-bottom d-flex justify-between align-center">
          <div className="d-flex gap-2">
            {['all', 'doctor', 'product', 'pending', 'flagged'].map(t => (
              <button 
                key={t}
                onClick={() => setFilterType(t)}
                className={`px-4 py-1.5 rounded-lg text-sm font-semibold capitalize transition-all ${filterType === t ? 'bg-primary text-white' : 'hover-bg-light text-muted'}`}
                style={{ 
                  backgroundColor: filterType === t ? 'var(--color-primary)' : 'transparent',
                  color: filterType === t ? 'white' : 'inherit'
                }}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="d-flex align-center px-3 bg-background rounded-lg border" style={{ width: '250px', height: '36px' }}>
            <Search size={16} className="text-muted mr-2" />
            <input type="text" placeholder="Search comments..." className="small border-none bg-transparent w-full" />
          </div>
        </div>

        <table className="admin-table">
          <thead>
            <tr>
              <th style={{ width: '200px' }}>Reviewer</th>
              <th style={{ width: '200px' }}>Subject</th>
              <th>Rating & Comment</th>
              <th>Status</th>
              <th className="text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map(rev => (
              <tr key={rev.id} className="hover-bg-light">
                <td>
                  <div className="d-flex align-center gap-2">
                    <User size={14} className="text-muted" />
                    <div>
                      <div className="font-bold text-sm">{rev.author}</div>
                      <div className="text-muted x-small">{rev.date}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="d-flex align-center gap-2">
                    {rev.type === 'doctor' ? <Stethoscope size={14} className="text-primary" /> : <ShoppingBag size={14} className="text-info" />}
                    <span className="font-semibold text-sm">{rev.subject}</span>
                  </div>
                </td>
                <td>
                  <div className="mb-1">{renderStars(rev.rating)}</div>
                  <p className="m-0 text-dark" style={{ fontSize: '0.85rem', lineHeight: '1.4' }}>"{rev.comment}"</p>
                </td>
                <td>
                  <span className={`badge ${rev.status === 'published' ? 'badge-success' : rev.status === 'flagged' ? 'badge-error' : 'badge-info'}`}>
                    {rev.status}
                  </span>
                </td>
                <td className="text-right">
                  <div className="d-flex justify-end gap-2">
                    <button className="btn-icon-sm text-success"><CheckCircle size={18} /></button>
                    <button className="btn-icon-sm text-error"><Flag size={18} /></button>
                    <button className="btn-icon-sm text-muted"><MoreVertical size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .x-small { font-size: 0.65rem; font-weight: 700; text-transform: uppercase; }
        .btn-icon-sm { padding: 4px; border-radius: 8px; transition: all 0.2s; background: transparent; border: none; cursor: pointer; }
        .btn-icon-sm:hover { background: var(--color-background); }
      `}} />
    </div>
  );
};
