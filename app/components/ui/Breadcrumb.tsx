"use client";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbProps {
  items: { label: string; href?: string }[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="text-sm text-gray-500 flex items-center space-x-1">
      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <div key={index} className="flex items-center">
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="hover:text-red-700 font-medium"
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={`${
                  isLast
                    ? "text-red-600 font-semibold"
                    : "text-gray-400"
                }`}
              >
                {item.label}
              </span>
            )}
            {!isLast && (
              <ChevronRight size={16} className="mx-2 text-gray-400" />
            )}
          </div>
        );
      })}
    </nav>
  );
}
