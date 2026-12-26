import { calculateRank } from "../utils/calculateRank.js";
import { escapeXml, formatNumber } from "../utils/formatters.js";
import { renderSvgWrapper } from "../utils/svgHelpers.js";

export function renderCompactCard(stats, theme, options = {}) {
  const { level, title } = calculateRank(stats);
  const metrics = [
    {
      label: "Stars",
      value: formatNumber(stats.totalStars),
      color: theme.warning,
      path: "M8 0l2.4 5 5.6.8-4 4 1 5.6L8 12.8l-5 2.6 1-5.6-4-4L5.6 5Z"
    },
    {
      label: "Commits",
      value: formatNumber(stats.totalCommits),
      color: theme.accent,
      path: "M9 0L2 9h5l-1 7 8-10H9Z"
    },
    {
      label: "Current streak",
      value: `${formatNumber(stats.currentStreak)}d`,
      color: theme.primary,
      path: "M7 0Q8 5 5 7L4 4C-2 14 8 19 13 13Q17 8 7 0Z"
    }
  ];

  const content = `
    <rect x="10" y="11" width="62" height="28" rx="7" fill="${theme.primary}" fill-opacity=".14" />
    <text x="41" y="29" class="text-title" text-anchor="middle" font-size="12">LVL ${level}</text>
    <text x="81" y="29" class="text-body" font-size="11.5">${escapeXml(title)}</text>
    <path d="M208 12v26" stroke="${theme.border}" />
    ${metrics.map(({ label, value, color, path }, index) => `
      <g transform="translate(${218 + index * 60}, 17)">
        <title>${label}: ${escapeXml(value)}</title>
        <path fill="${color}" d="${path}" />
        <text x="20" y="12" class="text-body" font-size="12">${escapeXml(value)}</text>
      </g>
    `).join("")}
  `;

  return renderSvgWrapper({
    width: options.hideWatermark ? 410 : 480,
    height: 50,
    content,
    theme,
    styles: ".card-bg { rx: 10; } .watermark { transform: translate(40px, -3px); }",
    repoUrl: options.repoUrl,
    hideWatermark: options.hideWatermark
  });
}
