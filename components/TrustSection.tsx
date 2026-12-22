import React from "react";
import { trust } from "@/data/trust";
import { slugify } from "@/lib/slugify";

function isValidReviewUrl(url?: string): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || /TODO/i.test(trimmed)) return false;
  return /^https?:\/\/\S+$/i.test(trimmed);
}

export default function TrustSection() {
  const hasValidRating = isValidReviewUrl(trust.googleRating?.url);
  const hasClients = trust.clients.length > 0;
  const hasTestimonials = trust.testimonials.length > 0;
  const hasCredentials = trust.credentials.length > 0;
  const hasTeam = trust.team.length > 0;

  if (!hasValidRating && !hasClients && !hasTestimonials && !hasCredentials && !hasTeam) {
    return null;
  }

  return (
    <section id="trust" className="relative py-24 bg-[#F8F1E7] border-t border-[#5B0F18]/12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10 space-y-12">
        <div className="max-w-3xl">
          <span className="text-[10px] sm:text-[11px] lg:text-[12px] font-sans tracking-widest text-[#5B0F18] uppercase block mb-3 font-medium">
            // TRUST &amp; RECOGNITION
          </span>
          <h2 id="trust-heading" className="text-[34px] sm:text-[42px] lg:text-[52px] font-display font-semibold text-[#24191A] tracking-tight leading-[1.15]">
            Client Trust &amp; Verified Presence
          </h2>
          {hasValidRating && (
            <p className="mt-4 text-[15px] sm:text-[16px] text-[#24191A] font-sans">
              <a
                href={trust.googleRating.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#5B0F18] font-medium underline underline-offset-4 hover:text-[#430B12] transition-colors"
              >
                Rated {trust.googleRating.score} on Google from {trust.googleRating.reviews} reviews
              </a>
            </p>
          )}
        </div>

        {hasClients && (
          <div className="space-y-4">
            <h3 id="trust-clients" className="text-[22px] sm:text-[24px] font-display font-semibold text-[#24191A]">
              Clients
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {trust.clients.map((client) => (
                <div
                  key={client.name}
                  className="p-5 rounded-2xl bg-white border border-[#5B0F18]/12 flex flex-col items-center justify-center text-center gap-3"
                >
                  {client.logo && (
                    <img
                      src={client.logo}
                      alt={client.name}
                      loading="lazy"
                      className="h-12 w-auto object-contain"
                    />
                  )}
                  <span className="text-[14px] font-sans font-medium text-[#24191A]">
                    {client.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {hasTestimonials && (
          <div className="space-y-4">
            <h3 id="trust-testimonials" className="text-[22px] sm:text-[24px] font-display font-semibold text-[#24191A]">
              Client Testimonials
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {trust.testimonials.map((item, idx) => (
                <blockquote
                  key={`${slugify(item.name)}-${idx}`}
                  className="p-6 sm:p-7 rounded-2xl bg-white border border-[#5B0F18]/12 space-y-4"
                >
                  <p className="text-[15px] text-[#24191A] leading-relaxed font-sans">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="text-[13px] font-sans text-[#6F6261]">
                    <span className="font-semibold text-[#5B0F18]">{item.name}</span>
                    {item.role ? `, ${item.role}` : ""}
                    {item.company ? ` — ${item.company}` : ""}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        )}

        {hasCredentials && (
          <div className="space-y-4">
            <h3 id="trust-credentials" className="text-[22px] sm:text-[24px] font-display font-semibold text-[#24191A]">
              Credentials
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {trust.credentials.map((cred) => (
                <div
                  key={cred.name}
                  className="p-6 rounded-2xl bg-white border border-[#5B0F18]/12 space-y-2"
                >
                  <p className="text-[17px] font-display font-semibold text-[#24191A]">
                    {cred.name}
                  </p>
                  {cred.issuer && (
                    <p className="text-[12px] font-sans text-[#5B0F18] uppercase tracking-wider font-medium">
                      {cred.issuer}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {hasTeam && (
          <div className="space-y-4">
            <h3 id="trust-team" className="text-[22px] sm:text-[24px] font-display font-semibold text-[#24191A]">
              Team
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {trust.team.map((member) => (
                <div
                  key={member.name}
                  className="p-6 rounded-2xl bg-white border border-[#5B0F18]/12 space-y-2"
                >
                  <p className="text-[18px] font-display font-semibold text-[#24191A]">
                    {member.name}
                  </p>
                  <p className="text-[12px] font-sans text-[#5B0F18] uppercase tracking-wider font-medium">
                    {member.role}
                  </p>
                  {member.bio && (
                    <p className="text-[14px] font-sans text-[#6F6261] leading-relaxed">
                      {member.bio}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
