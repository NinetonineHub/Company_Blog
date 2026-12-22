import React from "react";
import Link from "next/link";

export interface BreadcrumbItem {
  name: string;
  href: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
  align?: "left" | "center" | "responsive";
  truncateLast?: boolean;
}

const BASE_URL = "https://ninetoninehub.com";

function toAbsoluteUrl(href: string): string {
  if (/^https?:\/\//i.test(href)) return href;
  const normalized = href.startsWith("/") ? href : `/${href}`;
  return `${BASE_URL}${normalized}`;
}

export default function Breadcrumbs({
  items,
  className = "mb-8",
  align = "left",
  truncateLast = false,
}: BreadcrumbsProps) {
  if (!items || items.length === 0) return null;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: toAbsoluteUrl(item.href),
    })),
  };

  const alignClass =
    align === "center"
      ? "justify-center"
      : align === "responsive"
      ? "justify-center lg:justify-start"
      : "justify-start";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <nav aria-label="Breadcrumb" className={className}>
        <ol
          className={`flex items-center gap-2 text-[12px] sm:text-[13px] font-sans text-[#6F6261] flex-wrap ${alignClass}`}
        >
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <React.Fragment key={`${item.href}-${idx}`}>
                {idx > 0 && (
                  <li aria-hidden="true" className="text-[#5B0F18]/40 select-none">
                    /
                  </li>
                )}
                <li>
                  {isLast ? (
                    <span
                      aria-current="page"
                      className={`text-[#5B0F18] font-semibold${
                        truncateLast
                          ? " inline-block align-bottom truncate max-w-[200px] sm:max-w-md"
                          : ""
                      }`}
                    >
                      {item.name}
                    </span>
                  ) : (
                    <Link
                      href={item.href}
                      className="inline-flex items-center rounded-sm hover:text-[#5B0F18] underline-offset-4 hover:underline transition-colors"
                    >
                      {item.name}
                    </Link>
                  )}
                </li>
              </React.Fragment>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
