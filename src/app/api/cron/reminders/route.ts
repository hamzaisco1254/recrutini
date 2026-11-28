import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { sendSessionReminder } from "@/lib/email";
import { addDays, nowInTz } from "@/lib/schedule";

export const dynamic = "force-dynamic";

/**
 * Tomorrow's sessions get a reminder. Wire it in vercel.json to run once a day;
 * a no-show costs a full delivery slot, and one email prevents most of them.
 * Protected by CRON_SECRET so it cannot be triggered from outside.
 */
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  const auth = req.headers.get("authorization");
  if (secret && auth !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  const target = addDays(nowInTz().date, 1);
  const bookings = await prisma.booking.findMany({
    where: { date: target, status: { in: ["PENDING", "CONFIRMED"] } },
    include: { order: true },
  });

  const results = await Promise.allSettled(
    bookings.map((b) =>
      sendSessionReminder(b.order, { date: b.date, time: b.time, meetingUrl: b.meetingUrl }),
    ),
  );

  // Retention for the Assessment Center: results are deleted 12 months after
  // completion, unfinished sittings 30 days after their last answer. The date
  // is written on each row when it is saved; this only enforces it. A failure
  // here must not hide the reminders result, and tomorrow's run retries.
  let purged = 0;
  try {
    const gone = await prisma.assessmentSession.deleteMany({ where: { expiresAt: { lt: new Date() } } });
    purged = gone.count;
  } catch {
    purged = -1;
  }

  return NextResponse.json({
    ok: true,
    purgedAssessments: purged,
    date: target,
    sent: results.filter((r) => r.status === "fulfilled").length,
    total: bookings.length,
  });
}
