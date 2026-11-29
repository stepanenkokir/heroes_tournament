"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { DisputeCardView } from "@/db/queries";
import { getMessages } from "@/i18n/dictionaries";
import { useLocale } from "@/i18n/locale-context";
import { localizeHero } from "@/i18n/present";

interface VotePanelProps {
  card: DisputeCardView;
  isSignedIn: boolean;
}

export function VotePanel({ card, isSignedIn }: VotePanelProps) {
  const locale = useLocale();
  const messages = getMessages(locale);
  const router = useRouter();
  const { dispute, voteSnapshots } = card;
  const heroA = card.heroA ? localizeHero(card.heroA, locale) : null;
  const heroB = card.heroB ? localizeHero(card.heroB, locale) : null;

  const [feedback, setFeedback] = useState<string | null>(null);
  const [submittingHeroId, setSubmittingHeroId] = useState<string | null>(null);

  const canVote = dispute.status === "scheduled" && Boolean(heroA && heroB);

  const handleVoteForHero = async (heroId: string) => {
    setSubmittingHeroId(heroId);
    setFeedback(null);
    try {
      const res = await fetch("/api/votes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          disputeId: dispute.id,
          heroId
        })
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!data.ok) {
        setFeedback(data.error ?? "Ошибка");
      } else {
        setFeedback(messages.voting.savedNotice);
        router.refresh();
      }
    } finally {
      setSubmittingHeroId(null);
    }
  };

  const snapA = voteSnapshots.find((s) => s.heroId === heroA?.id);
  const snapB = voteSnapshots.find((s) => s.heroId === heroB?.id);
  const weightA = snapA?.totalWeight ?? 0;
  const weightB = snapB?.totalWeight ?? 0;
  const totalWeight = weightA + weightB;
  const shareAPercent = totalWeight > 0 ? Math.round((weightA / totalWeight) * 100) : 50;
  const leaderSnap = voteSnapshots.find((s) => s.appliedBonus > 0) ?? null;
  const leaderName =
    leaderSnap?.heroId === heroA?.id
      ? heroA?.name
      : leaderSnap?.heroId === heroB?.id
        ? heroB?.name
        : null;

  return (
    <section className="section-block">
      <div className="group-card">
        <div className="group-card__header">
          <h3 className="group-card__title">
            {canVote ? messages.voting.sectionTitle : messages.voting.crowdShifted}
          </h3>
          <span className="status-pill status-pill--scheduled">
            {canVote
              ? `${card.liveBallotsCount} · ${messages.voting.openWindowBadge}`
              : messages.voting.frozenBadge}
          </span>
        </div>

        <p style={{ color: "var(--ink-soft)", fontSize: "0.88rem", marginBottom: "0.9rem" }}>
          {canVote ? messages.voting.sectionSubtitle : messages.voting.budgetFormula}
        </p>

        {canVote ? (
          isSignedIn ? (
            <div
              style={{
                display: "grid",
                gap: "0.75rem",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))"
              }}
            >
              {heroA ? (
                <button
                  type="button"
                  className="btn-primary"
                  disabled={submittingHeroId !== null}
                  onClick={() => handleVoteForHero(heroA.id)}
                  style={{ padding: "0.75rem 1rem", fontSize: "0.95rem" }}
                >
                  📣 {heroA.name}
                  {weightA > 0 ? ` (${weightA})` : ""}
                </button>
              ) : null}
              {heroB ? (
                <button
                  type="button"
                  className="btn-primary"
                  disabled={submittingHeroId !== null}
                  onClick={() => handleVoteForHero(heroB.id)}
                  style={{ padding: "0.75rem 1rem", fontSize: "0.95rem" }}
                >
                  📣 {heroB.name}
                  {weightB > 0 ? ` (${weightB})` : ""}
                </button>
              ) : null}
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", gap: "0.9rem", flexWrap: "wrap" }}>
              <span style={{ color: "var(--ink-soft)", fontSize: "0.88rem" }}>
                {messages.voting.signInPrompt}
              </span>
              <Link href="/cabinet" className="btn-secondary">
                {messages.nav.cabinet}
              </Link>
            </div>
          )
        ) : null}

        {feedback ? (
          <div style={{ marginTop: "0.65rem", fontSize: "0.84rem", fontWeight: 700, color: "var(--cinnabar)" }}>
            {feedback}
          </div>
        ) : null}

        {totalWeight > 0 ? (
          <div style={{ marginTop: "0.95rem" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: "0.82rem",
                marginBottom: "0.35rem",
                gap: "0.5rem",
                flexWrap: "wrap"
              }}
              className="tabular-nums"
            >
              <span>
                <strong>{heroA?.name}</strong>: {weightA} ({shareAPercent}%)
              </span>
              <span>
                {leaderSnap && leaderName ? (
                  <strong style={{ color: "var(--cinnabar)" }}>
                    {messages.voting.crowdShifted}: {leaderName} · +{leaderSnap.appliedBonus}%
                  </strong>
                ) : (
                  <span style={{ color: "var(--ink-muted)" }}>{messages.voting.noShiftsYet}</span>
                )}
              </span>
              <span>
                <strong>{heroB?.name}</strong>: {weightB} ({100 - shareAPercent}%)
              </span>
            </div>
            <div
              style={{
                height: "10px",
                borderRadius: "999px",
                overflow: "hidden",
                background: "var(--parchment-deep, rgba(0, 0, 0, 0.1))",
                border: "1px solid var(--border-warm)",
                display: "flex"
              }}
            >
              <div
                style={{
                  width: `${shareAPercent}%`,
                  background: "var(--cinnabar)",
                  transition: "width 0.25s ease"
                }}
              />
            </div>
          </div>
        ) : !canVote ? (
          <div style={{ fontSize: "0.83rem", color: "var(--ink-muted)" }}>{messages.voting.noShiftsYet}</div>
        ) : null}
      </div>
    </section>
  );
}
