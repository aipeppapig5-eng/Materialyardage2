import React, { useState } from 'react';
import {
  ArrowLeft,
  Mail,
  MessageSquare,
  Send,
  CheckCircle2,
  Clock,
  Shield,
  UserCheck,
} from 'lucide-react';

interface ContactPageProps {
  onNavigate?: (calculatorId: string, slug?: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('general');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleLink = (e: React.MouseEvent, tabId: string, slug: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(tabId, slug);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in all required fields.');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      setError('Please provide a valid email address.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setSubmitted(false);
    setError('');
  };

  const mailtoSubject = encodeURIComponent(
    subject.trim()
      ? `[Material Yardage] ${subject.trim()}`
      : `[Material Yardage] ${inquiryType} inquiry`
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${name}\nReply Email: ${email}\nCategory: ${inquiryType}\n\n${message}`
  );

  return (
    <main className="max-w-5xl mx-auto py-8 sm:py-10 px-4 sm:px-6 lg:px-8 space-y-8 text-slate-800">
      {/* Breadcrumb & Page Header */}
      <header className="border-b border-slate-200 pb-6 space-y-3">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500">
          <a
            href="/"
            onClick={(e) => handleLink(e, 'home', '')}
            className="inline-flex items-center gap-1 font-semibold text-emerald-800 hover:text-emerald-950 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Calculators</span>
          </a>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-slate-600">Contact</span>
        </nav>

        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800">
          <MessageSquare className="w-4 h-4" />
          <span>Publisher &amp; Editorial Contact</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
          Contact Material Yardage
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
          Have a question about a calculation formula, want to suggest a new material density preset, report a display issue, or get in touch with the publisher? Reach out directly below.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Form */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6">
          {submitted ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-12 h-12 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-slate-900">Ready to Send via Email</h2>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-slate-900">{name}</strong>. Because Material Yardage runs as a static privacy-first web app without server-side form storage, click below to launch your email client directly to{' '}
                <strong className="text-slate-900 font-mono">okezonne@gmail.com</strong> with your details pre-filled.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={`mailto:okezonne@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`}
                  className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Open Email Client</span>
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                >
                  Reset Form
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg font-medium">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block font-semibold text-slate-700 mb-1.5">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block font-semibold text-slate-700 mb-1.5">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="e.g. sarah@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-category" className="block font-semibold text-slate-700 mb-1.5">
                    Inquiry Category
                  </label>
                  <select
                    id="contact-category"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 bg-white focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 focus:outline-hidden cursor-pointer"
                  >
                    <option value="general">General Question</option>
                    <option value="density">Material Density / Formula Feedback</option>
                    <option value="feature">New Calculator Feature Request</option>
                    <option value="bug">Bug or Display Error Report</option>
                    <option value="privacy">Privacy / GDPR / CCPA Request</option>
                    <option value="ads">Advertising &amp; Partnerships</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block font-semibold text-slate-700 mb-1.5">
                    Subject Line
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="e.g. Decomposed granite compaction factor"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block font-semibold text-slate-700 mb-1.5">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  placeholder="Describe your inquiry, calculation details, or suggestion..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 focus:outline-hidden font-sans"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-emerald-800 text-white rounded-lg font-semibold hover:bg-emerald-900 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Prepare Email Inquiry</span>
              </button>
            </form>
          )}
        </div>

        {/* Sidebar Info & Publisher */}
        <aside className="space-y-4">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3 text-xs">
            <h2 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-emerald-700" />
              <span>Publisher Details</span>
            </h2>
            <div className="space-y-2.5 text-slate-600">
              <div>
                <span className="text-slate-500 block text-[11px]">Published By</span>
                <strong className="text-slate-900 font-semibold">Siva Kumar U (India)</strong>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Direct Email (All Inquiries, Privacy &amp; Editorial)</span>
                <a
                  href="mailto:okezonne@gmail.com"
                  className="text-emerald-800 font-mono font-semibold underline hover:text-emerald-950 break-all"
                >
                  okezonne@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2 text-xs">
            <h2 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-700" />
              <span>Response Turnaround</span>
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Technical feedback, formula questions, and privacy inquiries are typically answered within <strong className="tabular-nums">24 to 48</strong> business hours.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2 text-xs">
            <h2 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-700" />
              <span>Privacy &amp; Policies</span>
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Your contact details are never sold or shared for marketing. See our{' '}
              <a
                href="/privacy-policy"
                onClick={(e) => handleLink(e, 'privacy', 'privacy-policy')}
                className="text-emerald-800 underline font-semibold hover:text-emerald-950"
              >
                Privacy Policy
              </a>
              ,{' '}
              <a
                href="/terms-of-service"
                onClick={(e) => handleLink(e, 'terms', 'terms-of-service')}
                className="text-emerald-800 underline font-semibold hover:text-emerald-950"
              >
                Terms
              </a>
              , and{' '}
              <a
                href="/disclaimer"
                onClick={(e) => handleLink(e, 'disclaimer', 'disclaimer')}
                className="text-emerald-800 underline font-semibold hover:text-emerald-950"
              >
                Disclaimer
              </a>
              .
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
};
