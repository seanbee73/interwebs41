import React, { useState, useEffect } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle, Phone, ArrowUpRight, Copy, Calendar } from 'lucide-react';
import { ContactFormData } from '../types';
import { useSiteContent } from '../context/SiteContentContext';

interface ContactSectionProps {
  initialService?: string;
  initialBudget?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialService, initialBudget }) => {
  const { content } = useSiteContent();
  const contactInfo = content.contactInfo || { email: 'interwebs41@gmail.com', phone: '647-894-6964' };

  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    service: initialService || 'Basic Web Design Package (from $1,000)',
    budget: initialBudget || '$1,000 - $2,500',
    message: '',
  });
  const [callWindow, setCallWindow] = useState<string>('Morning (9:00 AM – 12:00 PM)');

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [successInfo, setSuccessInfo] = useState<{ mailtoUrl?: string; recipientEmail?: string } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (initialService || initialBudget) {
      setFormData((prev) => ({
        ...prev,
        ...(initialService ? { service: initialService } : {}),
        ...(initialBudget ? { budget: initialBudget } : {}),
      }));
    }
  }, [initialService, initialBudget]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage('Please complete all required fields (Name, Email, Message).');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    const fullMessage = `Preferred Call Time: ${callWindow}\n\n${formData.message}`;

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, message: fullMessage }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setSuccessInfo({
          mailtoUrl: data.mailtoUrl,
          recipientEmail: data.recipientEmail || contactInfo.email,
        });
      } else {
        throw new Error(data.error || 'Failed to process contact message.');
      }
    } catch (err: any) {
      console.error('Contact submission error:', err);
      const mailSubject = encodeURIComponent(`[InterWebs41 Booking] ${formData.service} - ${formData.name}`);
      const mailBody = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\nPackage: ${formData.service}\nBudget: ${formData.budget}\nPreferred Call Time: ${callWindow}\n\nMessage:\n${formData.message}`
      );
      const fallbackMailto = `mailto:${contactInfo.email}?subject=${mailSubject}&body=${mailBody}`;

      setStatus('success');
      setSuccessInfo({
        mailtoUrl: fallbackMailto,
        recipientEmail: contactInfo.email,
      });
    }
  };

  const handleCopyEmail = (email: string) => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="contact" className="section relative z-10 container-custom">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left Info Column */}
        <div>
          <div className="section-tag">Book a Discovery Call</div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[var(--text)] leading-tight mb-6 text-balance">
            Book your call &amp; launch in <em className="italic text-[var(--accent)] font-serif font-normal">7 days</em>
          </h2>
          <p className="text-base sm:text-lg text-[var(--text-muted)] font-light leading-relaxed mb-8">
            Ready for more booked appointments and phone calls? Start with our Basic Package (from $1,000 CAD) or pick your preferred package and call time.
          </p>

          <div className="space-y-6">
            <div className="glass-card p-6 flex items-start gap-4 rounded-xl border border-[var(--glass-border)]">
              <div className="p-3 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <span className="text-xs font-mono uppercase text-[var(--text-muted)] block mb-1">Contact Email</span>
                <div className="flex items-center gap-3">
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="font-display text-lg font-semibold text-[var(--text)] hover:text-[var(--accent)] transition-colors"
                  >
                    {contactInfo.email}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyEmail(contactInfo.email)}
                    title="Copy Email"
                    className="text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors text-xs flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    {copiedEmail ? <span className="text-[var(--accent)]">Copied!</span> : null}
                  </button>
                </div>
              </div>
            </div>

            <div className="glass-card p-6 flex items-center gap-4 rounded-xl border border-[var(--glass-border)]">
              <div className="p-3 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase text-[var(--text-muted)] block mb-1">Direct Phone</span>
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="font-display text-lg font-semibold text-[var(--text)] hover:text-[var(--accent)] transition-colors"
                >
                  {contactInfo.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Booking / Contact Form Column */}
        <div className="glass-card p-8 sm:p-10 rounded-2xl border border-[var(--glass-border)] bg-[var(--bg-alt)]/60 backdrop-blur-xl">
          {status === 'success' ? (
            <div className="text-center py-8 space-y-6 animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] flex items-center justify-center mx-auto shadow-[0_0_30px_var(--accent-glow)]">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <h3 className="font-display text-3xl font-bold text-[var(--text)]">Call Request Received!</h3>
              <p className="text-sm text-[var(--text-muted)] font-light max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-[var(--text)] font-medium">{formData.name}</strong>. Your booking request for <strong className="text-[var(--accent)] font-medium">{formData.service}</strong> ({callWindow}) has been sent to <strong className="text-[var(--text)]">{successInfo?.recipientEmail}</strong>.
              </p>

              {successInfo?.mailtoUrl && (
                <div className="pt-4 border-t border-[var(--glass-border)] space-y-3">
                  <span className="text-xs font-mono text-[var(--text-dim)] block">
                    Want to also send directly via your personal mail app?
                  </span>
                  <a
                    href={successInfo.mailtoUrl}
                    className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase text-[var(--bg)] bg-[var(--accent)] px-6 py-3 rounded-full hover:shadow-lg transition-all whitespace-nowrap shrink-0"
                  >
                    <span>Open in Email App</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              )}

              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="text-xs text-[var(--text-muted)] hover:text-[var(--text)] underline block mx-auto pt-4 cursor-pointer"
              >
                Send Another Booking Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4 text-[var(--accent)]" />
                <h3 className="font-display font-bold text-xl text-[var(--text)]">Book a Discovery Call</h3>
              </div>

              {status === 'error' && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-mono uppercase text-[var(--text-muted)] block">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Alex Morgan"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--glass-border)] focus:border-[var(--accent)] text-sm outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono uppercase text-[var(--text-muted)] block">Your Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex@company.com"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--glass-border)] focus:border-[var(--accent)] text-sm outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-mono uppercase text-[var(--text-muted)] block">Package Needed</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--glass-border)] focus:border-[var(--accent)] text-sm outline-none transition-colors"
                  >
                    <option value="Basic Web Design Package (from $1,000)">Basic Web Design Package (from $1,000)</option>
                    <option value="Standard Web Design Package (from $2,500)">Standard Web Design Package (from $2,500)</option>
                    <option value="Premium Web Design Package (from $5,000)">Premium Web Design Package (from $5,000)</option>
                    <option value="Full-Service Growth & Maintenance Package (from $299 / month)">Full-Service Growth &amp; Maintenance ($299/mo)</option>
                    {formData.service && ![
                      'Basic Web Design Package (from $1,000)',
                      'Standard Web Design Package (from $2,500)',
                      'Premium Web Design Package (from $5,000)',
                      'Full-Service Growth & Maintenance Package (from $299 / month)'
                    ].includes(formData.service) && (
                      <option value={formData.service}>{formData.service}</option>
                    )}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono uppercase text-[var(--text-muted)] block">Target Budget (CAD)</label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--glass-border)] focus:border-[var(--accent)] text-sm outline-none transition-colors"
                  >
                    <option value="$1,000 - $2,500">$1,000 - $2,500</option>
                    <option value="$2,500 to $5,000">$2,500 to $5,000</option>
                    <option value="$5,000+">$5,000+</option>
                    <option value="$299 / month (Retainer)">$299 / month (Retainer)</option>
                    {formData.budget && ![
                      '$299 / month (Retainer)',
                      '$1,000 - $2,500',
                      '$2,500 to $5,000',
                      '$5,000+'
                    ].includes(formData.budget) && (
                      <option value={formData.budget}>{formData.budget}</option>
                    )}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono uppercase text-[var(--text-muted)] block">Preferred Call Window</label>
                <select
                  name="callWindow"
                  value={callWindow}
                  onChange={(e) => setCallWindow(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--glass-border)] focus:border-[var(--accent)] text-sm outline-none transition-colors"
                >
                  <option value="Morning (9:00 AM – 12:00 PM)">Morning (9:00 AM – 12:00 PM)</option>
                  <option value="Afternoon (12:00 PM – 4:00 PM)">Afternoon (12:00 PM – 4:00 PM)</option>
                  <option value="Evening (4:00 PM – 7:00 PM)">Evening (4:00 PM – 7:00 PM)</option>
                  <option value="Email Reply Only">Email Reply Only</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono uppercase text-[var(--text-muted)] block">Business &amp; Goals *</label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your business (e.g., hair salon, trades, restaurant) and what you want your site to book..."
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg)] border border-[var(--glass-border)] focus:border-[var(--accent)] text-sm outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-4 rounded-xl bg-[var(--accent)] text-[#060606] font-display font-bold text-sm tracking-wider uppercase shadow-lg hover:shadow-[0_0_25px_var(--accent-glow)] transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
              >
                {status === 'submitting' ? (
                  <span>Booking Call...</span>
                ) : (
                  <>
                    <span>Confirm Discovery Call</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
