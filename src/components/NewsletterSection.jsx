import { useState } from 'react';

export default function NewsletterSection({ onSubscribe }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    onSubscribe(email.trim());
    setEmail('');
  };

  return (
    <section className="max-w-[1440px] mx-auto px-page-mobile md:px-page-tablet lg:px-page-desktop py-gutter-xl md:py-section-sm lg:py-section-lg border-t border-outline-variant">
      <div className="max-w-md lg:max-w-2xl mx-auto text-center flex flex-col items-center gap-gutter-sm md:gap-gutter-md">
        <p className="hidden lg:block font-label text-label-md text-on-surface-variant uppercase tracking-widest">
          Private Dispatch
        </p>

        <h2 className="font-display text-display-md-mobile md:text-headline-lg lg:text-display-md text-on-surface">
          <span className="lg:hidden">Join the Journal</span>
          <span className="hidden lg:inline">Join the THREAD &amp; TONE Journal</span>
        </h2>

        <p className="font-body text-body-sm lg:text-body-md text-on-surface-variant text-pretty">
          Receive early access to seasonal lookbooks, limited capsule drops, and private trunk shows.
        </p>

        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md flex flex-col md:flex-row items-stretch gap-gutter-sm pt-gutter-xs lg:pt-gutter-sm"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="flex-1 bg-surface-container-lowest text-on-surface border border-outline px-gutter-md py-gutter-sm rounded-sm font-body text-body-md placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary"
          />
          <button
            type="submit"
            className="bg-primary text-on-primary px-gutter-lg py-gutter-sm rounded-sm uppercase tracking-wider hover:bg-on-surface-variant transition-colors duration-state-change"
          >
            <span className="font-label text-label-md lg:text-label-lg">
              {subscribed ? 'Subscribed' : 'Subscribe'}
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}
