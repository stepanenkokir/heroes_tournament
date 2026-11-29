import type { DisputeCardView } from "@/db/queries";
import type { Messages } from "@/i18n/messages";
import { fill, type Locale } from "@/i18n/locale";
import { localizeHero, localizeSkill } from "@/i18n/present";

export function buildLessonLine(
  card: DisputeCardView,
  locale: Locale,
  messages: Messages
): string | null {
  const lesson = card.lesson;
  if (!lesson) {
    return null;
  }
  const hero =
    lesson.heroId === card.heroA?.id ? card.heroA : lesson.heroId === card.heroB?.id ? card.heroB : null;
  if (!hero) {
    return null;
  }
  const stat =
    lesson.skill.kind === "dominant" ? messages.common.sharpness : messages.common.firmness;
  return fill(messages.common.lessonLine, {
    name: localizeHero(hero, locale).name,
    skill: localizeSkill(lesson.skill, locale).title,
    stat,
    before: lesson.valueBefore,
    after: lesson.valueAfter
  });
}
