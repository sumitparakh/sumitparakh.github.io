"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { contributions } from "@content/contributions";
import type { ContributionDay, ContributionYear } from "@content/types";

const MONTH_LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

interface CalendarCell extends Omit<ContributionDay, "level"> {
  level: 0 | 1 | 2 | 3 | 4;
  inYear: boolean;
}

interface CalendarMonth {
  label: string;
  column: number;
}

interface CalendarGrid {
  weeks: CalendarCell[][];
  months: CalendarMonth[];
}

function buildCalendar(data: ContributionYear): CalendarGrid {
  const activeDays = new Map(data.activeDays.map((day) => [day.date, day]));
  const start = new Date(Date.UTC(data.year, 0, 1));
  const end = new Date(Date.UTC(data.year, 11, 31));

  const gridStart = new Date(start);
  gridStart.setUTCDate(gridStart.getUTCDate() - start.getUTCDay());

  const gridEnd = new Date(end);
  gridEnd.setUTCDate(gridEnd.getUTCDate() + (6 - end.getUTCDay()));

  const weeks: CalendarCell[][] = [];
  let week: CalendarCell[] = [];

  for (
    let cursor = new Date(gridStart);
    cursor <= gridEnd;
    cursor.setUTCDate(cursor.getUTCDate() + 1)
  ) {
    const date = cursor.toISOString().slice(0, 10);
    const active = activeDays.get(date);
    week.push({
      date,
      count: active?.count ?? 0,
      level: active?.level ?? 0,
      inYear: cursor.getUTCFullYear() === data.year,
    });
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length > 0) weeks.push(week);

  const months = MONTH_LABELS.map((label, monthIndex) => {
    const first = Date.UTC(data.year, monthIndex, 1);
    const dayOffset = Math.floor((first - gridStart.getTime()) / 86400000);
    return { label, column: Math.floor(dayOffset / 7) };
  });

  return { weeks, months };
}

function formatDay(date: string): string {
  const parsed = new Date(`${date}T00:00:00Z`);
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function ContributionActivity() {
  const years = useMemo(
    () => [...contributions].sort((a, b) => b.year - a.year),
    [],
  );
  const [selectedYear, setSelectedYear] = useState(years[0]?.year ?? 0);
  const activeYear = years.find((item) => item.year === selectedYear) ?? years[0];
  const calendar = useMemo(
    () => (activeYear ? buildCalendar(activeYear) : null),
    [activeYear],
  );

  if (!activeYear || !calendar) return null;

  const firstYear = years[years.length - 1]?.year;
  const lastYear = years[0]?.year;
  const yearRange =
    firstYear && lastYear
      ? firstYear === lastYear
        ? `${lastYear}`
        : `${firstYear} – ${lastYear}`
      : "";

  const summary = `GitHub contributions in ${activeYear.year}: ${activeYear.total} contributions across ${activeYear.activeDays.length} active days.`;

  return (
    <section
      className="contribution-panel"
      aria-labelledby="contribution-total"
    >
      <div className="contribution-panel-head">
        <span className="instrument-title">
          <span className="instrument-status-dot" aria-hidden="true" />
          activity.overview // public GitHub contributions
        </span>
        {yearRange ? <span className="meta">{yearRange}</span> : null}
      </div>

      <div className="contribution-layout">
        <div className="contribution-main">
          <h2
            id="contribution-total"
            className="contribution-total"
            aria-live="polite"
          >
            {activeYear.total} contributions in {activeYear.year}
          </h2>
          <p className="meta contribution-sub">
            {activeYear.activeDays.length} active days · hover a cell for the
            daily count
          </p>

          <div className="contribution-scroll">
            <div
              className="heatmap"
              role="img"
              aria-label={summary}
              style={{ "--weeks": calendar.weeks.length } as CSSProperties}
            >
              <div className="heatmap-months" aria-hidden="true">
                {calendar.months.map((month) => (
                  <span
                    key={month.label}
                    className="heatmap-month"
                    style={{ gridColumnStart: month.column + 1 }}
                  >
                    {month.label}
                  </span>
                ))}
              </div>

              <div className="heatmap-body">
                <div className="heatmap-weekdays" aria-hidden="true">
                  <span style={{ gridRowStart: 2 }}>Mon</span>
                  <span style={{ gridRowStart: 4 }}>Wed</span>
                  <span style={{ gridRowStart: 6 }}>Fri</span>
                </div>

                <div className="heatmap-grid" aria-hidden="true">
                  {calendar.weeks.flatMap((week) =>
                    week.map((day) => (
                      <span
                        key={day.date}
                        className="heatmap-cell"
                        data-level={day.level}
                        data-outside={day.inYear ? undefined : "true"}
                        title={`${day.count} ${day.count === 1 ? "contribution" : "contributions"} on ${formatDay(day.date)}`}
                      />
                    )),
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="contribution-foot">
            <span className="meta">
              Public GitHub contribution calendar, {yearRange}
            </span>
            <div className="heatmap-legend" aria-hidden="true">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((level) => (
                <span
                  key={level}
                  className="heatmap-cell"
                  data-level={level}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>

        <div
          className="contribution-years"
          role="group"
          aria-label="Select contribution year"
        >
          {years.map((year) => (
            <button
              key={year.year}
              type="button"
              className="contribution-year"
              aria-pressed={year.year === activeYear.year}
              onClick={() => setSelectedYear(year.year)}
            >
              {year.year}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
