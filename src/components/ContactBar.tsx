"use client";

import { Github, Mail, Paperclip } from "lucide-react";

const contacts = [
  {
    label: "GitHub",
    href: "https://github.com/shaunakc11",
    icon: Github,
  },
  {
    label: "Mail",
    href: "mailto:hello@shaunakc.com",
    icon: Mail,
  },
  {
    label: "Resume",
    href: "#",
    icon: Paperclip,
  },
];

export const ContactBar = () => {
  return (
    <div className="w-full grid grid-cols-3 gap-0 h-16">
      {contacts.map((contact) => {
        const Icon = contact.icon;
        return (
          <a
            key={contact.label}
            className="w-full h-full"
            target={contact.href.startsWith("mailto") ? undefined : "_blank"}
            rel="noopener noreferrer"
            href={contact.href}
          >
            <div className="w-full h-full flex items-center justify-center md:justify-start md:px-3 gap-2 border-x border-border border-dashed cursor-pointer hover:bg-white/[0.02] transition-all duration-200 group">
              <div className="size-10 rounded-lg border-2 border-border flex justify-center items-center bg-white/[0.02] shrink-0">
                <Icon className="text-lg" size={18} />
              </div>
              <div className="hidden md:flex items-center gap-2">
                <p className="text-sm">{contact.label}</p>
                <svg
                  stroke="currentColor"
                  fill="currentColor"
                  strokeWidth="0"
                  viewBox="0 0 512 512"
                  className="text-neutral-500 -rotate-45 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                  height="1em"
                  width="1em"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="48"
                    d="m268 112 144 144-144 144m124-144H100"
                  ></path>
                </svg>
              </div>
            </div>
          </a>
        );
      })}
    </div>
  );
};
