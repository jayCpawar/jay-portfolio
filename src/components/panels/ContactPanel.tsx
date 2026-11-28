import {
  Briefcase,
  Check,
  Copy,
  Download,
  ExternalLink,
  Globe,
  Mail,
  Phone,
  Terminal,
} from 'lucide-react'
import { useState } from 'react'
import { useUniverse } from '../../context/useUniverse'
import contactData from '../../data/contact.json'
import type { ContactData, ContactLinkItem } from '../../types/portfolio'
import { triggerHaptic } from '../../utils/haptics'

const contact = contactData as ContactData

const CHANNEL_ICONS: Record<ContactLinkItem['id'], typeof Mail> = {
  email: Mail,
  phone: Phone,
  linkedin: Briefcase,
  github: Terminal,
  portfolio: Globe,
}

export function ContactPanel() {
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const { capabilities } = useUniverse()

  const handleCopy = async (id: string, value: string) => {
    triggerHaptic('copy', capabilities.prefersReducedMotion)
    try {
      await navigator.clipboard.writeText(value)
      setCopiedId(id)
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev))
      }, 1800)
    } catch {
      // Clipboard API may be blocked in insecure contexts
    }
  }

  return (
    <div className="space-y-5">
      {/* Status Banner */}
      <div className="rounded-xl border border-[#55CFFF]/25 bg-[#172438]/65 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#55CFFF] shadow-[0_0_8px_#55CFFF]" />
            <span className="font-mono-hud text-xs tracking-wider text-[#55CFFF] uppercase">
              {contact.availabilityStatus}
            </span>
          </div>
          <span className="font-mono-hud text-[11px] text-[#65758B]">
            {contact.location}
          </span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-[#9AAABD] sm:text-sm">
          {contact.availabilityNote}
        </p>
      </div>

      {/* Communication Channels */}
      <div className="space-y-2.5">
        {contact.channels.map((channel) => {
          const Icon = CHANNEL_ICONS[channel.id]
          const isCopied = copiedId === channel.id
          const hasValidHref = Boolean(
            channel.href && channel.href.trim() !== '',
          )
          const isExternalHttp =
            hasValidHref &&
            (channel.href.startsWith('http://') ||
              channel.href.startsWith('https://'))

          return (
            <div
              key={channel.id}
              className="glass-card flex flex-wrap items-center justify-between gap-3 rounded-xl p-3.5 sm:p-4"
            >
              {/* Clicking the channel info redirects directly when href is configured */}
              {hasValidHref ? (
                <a
                  href={channel.href}
                  target={isExternalHttp ? '_blank' : undefined}
                  rel={isExternalHttp ? 'noopener noreferrer' : undefined}
                  className="group flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#55CFFF]/25 bg-[#0D1420]/80 text-[#55CFFF] transition-colors group-hover:border-[#55CFFF]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-display text-xs font-semibold text-[#F1F5FA] group-hover:text-[#55CFFF]">
                        {channel.label}
                      </span>
                      <ExternalLink className="h-3 w-3 text-[#65758B] transition-colors group-hover:text-[#55CFFF]" />
                    </div>
                    <div className="truncate font-mono-hud text-xs text-[#9AAABD]">
                      {channel.value}
                    </div>
                  </div>
                </a>
              ) : (
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#55CFFF]/25 bg-[#0D1420]/80 text-[#55CFFF]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-display text-xs font-semibold text-[#F1F5FA]">
                        {channel.label}
                      </span>
                      {channel.isPlaceholder && (
                        <span className="rounded border border-[#8B7CFF]/40 bg-[#8B7CFF]/15 px-1.5 py-0.5 font-mono-hud text-[9px] text-[#8B7CFF]">
                          Add URL in JSON
                        </span>
                      )}
                    </div>
                    <div className="truncate font-mono-hud text-xs text-[#9AAABD]">
                      {channel.value}
                    </div>
                    {channel.note && (
                      <div className="mt-0.5 text-[11px] text-[#65758B]">
                        {channel.note}
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="flex shrink-0 items-center gap-2">
                {channel.copyable && (
                  <button
                    type="button"
                    onClick={() => handleCopy(channel.id, channel.value)}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-[#55CFFF]/20 bg-[#0D1420]/80 px-2.5 py-1.5 font-mono-hud text-[11px] text-[#9AAABD] transition-colors hover:border-[#55CFFF]/50 hover:text-[#F1F5FA] cursor-pointer"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#55CFFF]" />
                        <span className="text-[#55CFFF]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                )}

                {hasValidHref && (
                  <a
                    href={channel.href}
                    target={isExternalHttp ? '_blank' : undefined}
                    rel={isExternalHttp ? 'noopener noreferrer' : undefined}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-[#1677C8] px-3 py-1.5 font-display text-xs font-medium text-[#F1F5FA] transition-colors hover:bg-[#1b85de]"
                  >
                    <span>Open</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Resume Terminal Card */}
      <div className="rounded-xl border border-[#1677C8]/40 bg-[#111B2A]/90 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono-hud text-[10px] tracking-widest text-[#55CFFF] uppercase">
                Resume / CV Download
              </span>
              {contact.resume.isPlaceholder && (
                <span className="rounded border border-[#8B7CFF]/40 bg-[#8B7CFF]/15 px-1.5 py-0.5 font-mono-hud text-[9px] text-[#8B7CFF]">
                  Text Version Active
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-[#9AAABD]">
              {contact.resume.note ?? 'Download Jay Pawar’s up-to-date resume.'}
            </p>
          </div>

          <a
            href={contact.resume.fileUrl}
            download={contact.resume.fileName}
            className="glow-accent inline-flex items-center gap-2 rounded-xl bg-[#1677C8] px-4 py-2.5 font-display text-xs font-semibold tracking-wider text-[#F1F5FA] uppercase transition-colors hover:bg-[#1b85de]"
          >
            <Download className="h-4 w-4 text-[#55CFFF]" />
            <span>{contact.resume.label}</span>
          </a>
        </div>
      </div>
    </div>
  )
}
