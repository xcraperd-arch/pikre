export const EVERYDAY_CATEGORIES = [
  "Dates & time",
  "Writing & messages",
  "Planning",
  "Money & shopping",
  "Digital life",
] as const;

export type EverydayCategory = (typeof EVERYDAY_CATEGORIES)[number];

type ToolDefinition = {
  id: string;
  title: string;
  category: EverydayCategory;
  description: string;
  example: string;
};

export const EVERYDAY_TOOLS: ToolDefinition[] = [
  { id: "days-until", title: "Countdown to a date", category: "Dates & time", description: "See how many days are left.", example: "2027-01-30" },
  { id: "days-between", title: "Days between two dates", category: "Dates & time", description: "Count the days between dates.", example: "2027-01-01, 2027-01-08" },
  { id: "add-days", title: "Add days to a date", category: "Dates & time", description: "Find the date after a number of days.", example: "2027-01-01, 30" },
  { id: "subtract-days", title: "Subtract days from a date", category: "Dates & time", description: "Find the date a number of days earlier.", example: "2027-01-01, 14" },
  { id: "weekday", title: "What day is that?", category: "Dates & time", description: "Find the weekday for any date.", example: "2027-01-01" },
  { id: "week-number", title: "Week number finder", category: "Dates & time", description: "Find the calendar week of a date.", example: "2027-01-01" },
  { id: "quarter", title: "Quarter finder", category: "Dates & time", description: "See which business quarter a date falls in.", example: "2027-01-01" },
  { id: "leap-year", title: "Leap year checker", category: "Dates & time", description: "Check whether a year has February 29.", example: "2028" },
  { id: "age", title: "Age calculator", category: "Dates & time", description: "Calculate age from a birthday.", example: "1995-06-15" },
  { id: "birthday-countdown", title: "Birthday countdown", category: "Dates & time", description: "Find days until the next birthday.", example: "1995-06-15" },
  { id: "workdays", title: "Working-day counter", category: "Dates & time", description: "Count weekdays between two dates, excluding the start date.", example: "2027-01-04, 2027-01-15" },
  { id: "duration", title: "Time between two times", category: "Dates & time", description: "Work out the length of a shift or break.", example: "09:15, 17:45" },
  { id: "unix-to-date", title: "Timestamp to date", category: "Dates & time", description: "Turn a Unix timestamp into a readable date.", example: "1797331200" },
  { id: "date-to-unix", title: "Date to timestamp", category: "Dates & time", description: "Turn a date into a Unix timestamp.", example: "2027-01-01" },
  { id: "time-zone", title: "Time in another city", category: "Dates & time", description: "Convert an ISO time to another time zone.", example: "2027-01-15T14:00:00Z, Europe/London" },
  { id: "date-words", title: "Date in words", category: "Dates & time", description: "Make a date easy to read aloud.", example: "2027-01-01" },
  { id: "date-format", title: "Date format helper", category: "Dates & time", description: "See a date in common formats.", example: "2027-01-01" },
  { id: "next-week", title: "Next seven dates", category: "Dates & time", description: "Create a simple list of the next seven dates.", example: "2027-01-01" },
  { id: "friendly-rewrite", title: "Make this friendlier", category: "Writing & messages", description: "Soften a short message without changing its meaning.", example: "Please send the file today." },
  { id: "shorten", title: "Shorten this message", category: "Writing & messages", description: "Turn a longer note into a quick, clear version.", example: "I am writing to let you know that I will be arriving approximately ten minutes late." },
  { id: "professional-email", title: "Polite email starter", category: "Writing & messages", description: "Turn a topic into a ready-to-edit email.", example: "Ask for an update on my application" },
  { id: "out-of-office", title: "Out-of-office reply", category: "Writing & messages", description: "Create a simple away message with your return date.", example: "2027-01-15, 2027-01-22" },
  { id: "thank-you", title: "Thank-you note", category: "Writing & messages", description: "Draft a warm note for someone's help or gift.", example: "helping me move" },
  { id: "apology", title: "Thoughtful apology", category: "Writing & messages", description: "Start a sincere, straightforward apology.", example: "missing our call" },
  { id: "agenda", title: "Quick meeting agenda", category: "Writing & messages", description: "Make a short agenda from a meeting topic.", example: "Plan the community garden launch" },
  { id: "caption", title: "Social caption starter", category: "Writing & messages", description: "Create a cheerful caption you can personalize.", example: "first day at the new studio" },
  { id: "gentle-reminder", title: "Gentle reminder", category: "Writing & messages", description: "Draft a kind, low-pressure follow-up.", example: "the invoice due Friday" },
  { id: "birthday-message", title: "Birthday message", category: "Writing & messages", description: "Create a warm birthday greeting.", example: "my colleague Alex" },
  { id: "follow-up", title: "Follow-up message", category: "Writing & messages", description: "Write a clear follow-up after a conversation.", example: "our chat about the volunteer event" },
  { id: "checklist", title: "Turn a task into a checklist", category: "Planning", description: "Get a practical starter list for a task.", example: "prepare for a weekend trip" },
  { id: "packing-list", title: "Packing list starter", category: "Planning", description: "Make a flexible list from trip length and weather.", example: "4 days, warm weather" },
  { id: "grocery-list", title: "Simple grocery list", category: "Planning", description: "Get a starter shopping list for a meal or occasion.", example: "easy pasta dinner for four" },
  { id: "daily-plan", title: "Plan my day", category: "Planning", description: "Turn your top priority into a simple day plan.", example: "finish the presentation" },
  { id: "event-timeline", title: "Event timeline starter", category: "Planning", description: "Create a simple run-of-show for an event.", example: "birthday dinner at 6 pm" },
  { id: "study-plan", title: "Study session plan", category: "Planning", description: "Break a topic into focused study blocks.", example: "biology exam" },
  { id: "cleaning-plan", title: "Quick cleaning plan", category: "Planning", description: "Make a manageable room-by-room reset.", example: "small apartment" },
  { id: "habit-plan", title: "Start a small habit", category: "Planning", description: "Make a gentle seven-day habit starter plan.", example: "take a short walk" },
  { id: "weekend-plan", title: "Easy weekend plan", category: "Planning", description: "Build a balanced weekend around one idea.", example: "relax and catch up with friends" },
  { id: "meeting-prep", title: "Meeting prep notes", category: "Planning", description: "Get a quick checklist before a meeting.", example: "first project check-in" },
  { id: "tip", title: "Tip calculator", category: "Money & shopping", description: "Split a tip fairly. Enter bill, tip percent, people.", example: "84.50, 18, 2" },
  { id: "split-bill", title: "Split a bill", category: "Money & shopping", description: "Divide a total evenly. Enter total and people.", example: "96, 4" },
  { id: "discount", title: "Sale price finder", category: "Money & shopping", description: "See the price after a discount. Enter price and percent off.", example: "80, 25" },
  { id: "add-tax", title: "Add sales tax", category: "Money & shopping", description: "Estimate a total with tax. Enter price and tax percent.", example: "50, 8.5" },
  { id: "unit-price", title: "Compare unit prices", category: "Money & shopping", description: "Compare cost per unit. Enter price and quantity for each item.", example: "4.50, 6, 6.25, 10" },
  { id: "savings-goal", title: "Savings goal planner", category: "Money & shopping", description: "Estimate monthly savings. Enter goal, saved so far, months.", example: "1200, 300, 6" },
  { id: "price-drop", title: "Price drop checker", category: "Money & shopping", description: "See how much a price changed. Enter old and new price.", example: "120, 89.99" },
  { id: "password-maker", title: "Strong password maker", category: "Digital life", description: "Create a random password on this device.", example: "16" },
  { id: "filename", title: "Clean up a file name", category: "Digital life", description: "Make a file name easier to share.", example: "My Summer Photos FINAL!.jpg" },
  { id: "calendar-invite", title: "Calendar invite text", category: "Digital life", description: "Draft a copy-ready event invitation.", example: "Team lunch, 2026-12-18 12:30" },
  { id: "link-cleaner", title: "Clean a shared link", category: "Digital life", description: "Remove common tracking tags from a link.", example: "https://example.com/?utm_source=mail&id=7" },
];

function parseDate(value: string): Date {
  const clean = value.trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(clean);
  if (!match) throw new Error("Use a date in YYYY-MM-DD format.");
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    throw new Error("That date does not exist. Please check it and try again.");
  }
  return date;
}

function dateLabel(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function localDateAtOffset(now: Date, days: number): string {
  return dateLabel(new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate() + days)));
}

export function getEverydayToolExample(id: string, now = new Date()): string {
  const today = localDateAtOffset(now, 0);
  switch (id) {
    case "days-until": return localDateAtOffset(now, 30);
    case "days-between": return `${localDateAtOffset(now, 1)}, ${localDateAtOffset(now, 8)}`;
    case "add-days": return `${today}, 30`;
    case "subtract-days": return `${today}, 14`;
    case "weekday": case "week-number": case "quarter": case "date-to-unix": case "date-words": case "date-format": case "next-week": return today;
    case "workdays": return `${localDateAtOffset(now, 1)}, ${localDateAtOffset(now, 14)}`;
    case "unix-to-date": return String(Math.floor(now.getTime() / 1000));
    case "time-zone": return `${now.toISOString()}, Europe/London`;
    case "out-of-office": return `${localDateAtOffset(now, 14)}, ${localDateAtOffset(now, 21)}`;
    default: return EVERYDAY_TOOLS.find((tool) => tool.id === id)?.example ?? "";
  }
}

function splitNumbers(input: string, count: number): number[] {
  const parts = input.split(",").map((part) => Number(part.trim()));
  if (parts.length !== count || parts.some((value) => !Number.isFinite(value))) {
    throw new Error(`Enter ${count} numbers separated by commas.`);
  }
  return parts;
}

function money(value: number): string {
  return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(value);
}

function messageTopic(input: string): string {
  const topic = input.trim();
  if (!topic) throw new Error("Add a few words to get started.");
  return topic;
}

function randomPassword(lengthInput: string): string {
  const requested = Number(lengthInput.trim());
  if (!Number.isInteger(requested) || requested < 8 || requested > 64) {
    throw new Error("Choose a password length from 8 to 64 characters.");
  }
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*+-_";
  const limit = Math.floor(256 / chars.length) * chars.length;
  let password = "";
  while (password.length < requested) {
    const bytes = new Uint8Array((requested - password.length) * 2);
    globalThis.crypto.getRandomValues(bytes);
    for (const byte of bytes) {
      if (byte < limit && password.length < requested) password += chars[byte % chars.length];
    }
  }
  return password;
}

export function runEverydayTool(id: string, rawInput: string, now = new Date()): string {
  const input = rawInput.trim();
  switch (id) {
    case "days-until": {
      const target = parseDate(input);
      const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
      const days = Math.round((target.getTime() - today) / 86_400_000);
      return days < 0 ? `That date was ${Math.abs(days)} day${Math.abs(days) === 1 ? "" : "s"} ago.` : days === 0 ? "That date is today." : `${days} day${days === 1 ? "" : "s"} to go.`;
    }
    case "days-between":
    case "workdays": {
      const [startText, endText] = input.split(",").map((part) => part.trim());
      if (!startText || !endText) throw new Error("Enter two dates separated by a comma.");
      const start = parseDate(startText);
      const end = parseDate(endText);
      const direction = end >= start ? 1 : -1;
      let total = 0;
      for (let cursor = new Date(start.getTime() + direction * 86_400_000); direction === 1 ? cursor <= end : cursor >= end; cursor = new Date(cursor.getTime() + direction * 86_400_000)) {
        if (id === "days-between") total += 1;
        else if (cursor.getUTCDay() !== 0 && cursor.getUTCDay() !== 6) total += 1;
      }
      return id === "workdays" ? `${total} working day${total === 1 ? "" : "s"} (weekends excluded; start date not counted).` : `${total} day${total === 1 ? "" : "s"} between those dates (start date not counted).`;
    }
    case "add-days":
    case "subtract-days": {
      const [dateText, amountText] = input.split(",").map((part) => part.trim());
      if (!dateText || !amountText || !/^\d+$/.test(amountText)) throw new Error("Enter a date and a whole number of days, separated by a comma.");
      const date = parseDate(dateText);
      const amount = Number(amountText) * (id === "add-days" ? 1 : -1);
      date.setUTCDate(date.getUTCDate() + amount);
      return dateLabel(date);
    }
    case "weekday": {
      const date = parseDate(input);
      return new Intl.DateTimeFormat(undefined, { weekday: "long", timeZone: "UTC" }).format(date);
    }
    case "week-number": {
      const date = parseDate(input);
      const thursday = new Date(date);
      thursday.setUTCDate(thursday.getUTCDate() + 4 - (thursday.getUTCDay() || 7));
      const jan4 = new Date(Date.UTC(thursday.getUTCFullYear(), 0, 4));
      const firstMonday = new Date(jan4);
      firstMonday.setUTCDate(jan4.getUTCDate() - ((jan4.getUTCDay() + 6) % 7));
      const week = Math.floor((thursday.getTime() - firstMonday.getTime()) / (7 * 86_400_000)) + 1;
      return `Week ${week} of ${thursday.getUTCFullYear()} (ISO week calendar).`;
    }
    case "quarter": {
      const date = parseDate(input);
      return `Quarter ${Math.floor(date.getUTCMonth() / 3) + 1} of ${date.getUTCFullYear()}.`;
    }
    case "leap-year": {
      const year = Number(input);
      if (!Number.isInteger(year) || year < 1 || year > 9999) throw new Error("Enter a year from 1 to 9999.");
      const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
      return leap ? `${year} is a leap year.` : `${year} is not a leap year.`;
    }
    case "age": {
      const birth = parseDate(input);
      const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
      if (birth > today) throw new Error("Birthday must be today or earlier.");
      let years = today.getUTCFullYear() - birth.getUTCFullYear();
      let months = today.getUTCMonth() - birth.getUTCMonth();
      let days = today.getUTCDate() - birth.getUTCDate();
      if (days < 0) {
        months -= 1;
        const previousMonth = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), 0));
        days += previousMonth.getUTCDate();
      }
      if (months < 0) { years -= 1; months += 12; }
      return `${years} years, ${months} months, and ${days} days old.`;
    }
    case "birthday-countdown": {
      const birth = parseDate(input);
      const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
      let next = new Date(Date.UTC(now.getUTCFullYear(), birth.getUTCMonth(), birth.getUTCDate()));
      if (birth.getUTCMonth() === 1 && birth.getUTCDate() === 29 && next.getUTCDate() !== 29) next.setUTCDate(28);
      if (next < today) {
        next = new Date(Date.UTC(now.getUTCFullYear() + 1, birth.getUTCMonth(), birth.getUTCDate()));
        if (birth.getUTCMonth() === 1 && birth.getUTCDate() === 29 && next.getUTCDate() !== 29) next.setUTCDate(28);
      }
      const days = Math.round((next.getTime() - today.getTime()) / 86_400_000);
      return days === 0 ? "Happy birthday! It is today." : `${days} day${days === 1 ? "" : "s"} until ${dateLabel(next)}.`;
    }
    case "duration": {
      const [from, to] = input.split(",").map((part) => part.trim());
      const parseTime = (part: string | undefined) => {
        const match = part ? /^(\d{1,2}):(\d{2})$/.exec(part) : null;
        if (!match) throw new Error("Enter two times like 09:15, 17:45.");
        const hours = Number(match[1]); const minutes = Number(match[2]);
        if (hours > 23 || minutes > 59) throw new Error("Check the hours and minutes, then try again.");
        return hours * 60 + minutes;
      };
      let minutes = parseTime(to) - parseTime(from);
      if (minutes < 0) minutes += 24 * 60;
      return `${Math.floor(minutes / 60)} hours and ${minutes % 60} minutes.`;
    }
    case "unix-to-date": {
      const timestamp = Number(input);
      if (!Number.isFinite(timestamp)) throw new Error("Enter a Unix timestamp in seconds or milliseconds.");
      const date = new Date(Math.abs(timestamp) >= 100_000_000_000 ? timestamp : timestamp * 1000);
      if (Number.isNaN(date.getTime())) throw new Error("That timestamp is outside the supported date range.");
      return date.toLocaleString();
    }
    case "date-to-unix": return `Seconds: ${Math.floor(parseDate(input).getTime() / 1000)}\nMilliseconds: ${parseDate(input).getTime()}`;
    case "time-zone": {
      const [instant, toZone] = input.split(",").map((part) => part.trim());
      if (!instant || !toZone) throw new Error("Enter a date/time with its time-zone offset and a destination zone, separated by commas.");
      if (!/(Z|[+-]\d{2}:\d{2})$/i.test(instant)) throw new Error("Include a time-zone offset, such as 2026-12-15T09:00-05:00 or 2026-12-15T14:00Z.");
      const parsed = new Date(instant);
      if (Number.isNaN(parsed.getTime())) throw new Error("Use a date/time such as 2026-12-15T09:00-05:00.");
      try {
        const destination = new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short", timeZone: toZone }).format(parsed);
        return `Entered time: ${instant}\nIn ${toZone}: ${destination}`;
      } catch { throw new Error("Check that both time-zone names are valid, for example Europe/Paris."); }
    }
    case "date-words": return new Intl.DateTimeFormat(undefined, { dateStyle: "full", timeZone: "UTC" }).format(parseDate(input));
    case "date-format": {
      const date = parseDate(input);
      return `Year first: ${dateLabel(date)}\nUS style: ${String(date.getUTCMonth() + 1).padStart(2, "0")}/${String(date.getUTCDate()).padStart(2, "0")}/${date.getUTCFullYear()}\nDay first: ${String(date.getUTCDate()).padStart(2, "0")}/${String(date.getUTCMonth() + 1).padStart(2, "0")}/${date.getUTCFullYear()}`;
    }
    case "next-week": {
      const date = parseDate(input);
      return Array.from({ length: 7 }, (_, index) => {
        const next = new Date(date);
        next.setUTCDate(next.getUTCDate() + index + 1);
        return `${dateLabel(next)} — ${new Intl.DateTimeFormat(undefined, { weekday: "long", timeZone: "UTC" }).format(next)}`;
      }).join("\n");
    }
    case "tip": {
      const [bill, percent, people] = splitNumbers(input, 3);
      if (bill < 0 || percent < 0 || people < 1) throw new Error("Use a non-negative bill and tip, and at least one person.");
      return `Tip: ${money(bill * percent / 100)}\nTotal: ${money(bill * (1 + percent / 100))}\nEach person: ${money(bill * (1 + percent / 100) / people)}`;
    }
    case "split-bill": {
      const [total, people] = splitNumbers(input, 2);
      if (total < 0 || people < 1) throw new Error("Use a non-negative total and at least one person.");
      return `${money(total / people)} each for ${people} people.`;
    }
    case "discount": {
      const [price, percent] = splitNumbers(input, 2);
      if (price < 0 || percent < 0 || percent > 100) throw new Error("Use a price and a discount from 0 to 100 percent.");
      return `Sale price: ${money(price * (1 - percent / 100))}\nYou save: ${money(price * percent / 100)}`;
    }
    case "add-tax": {
      const [price, percent] = splitNumbers(input, 2);
      if (price < 0 || percent < 0) throw new Error("Use a non-negative price and tax rate.");
      return `Estimated total: ${money(price * (1 + percent / 100))}\nEstimated tax: ${money(price * percent / 100)}`;
    }
    case "unit-price": {
      const [price1, amount1, price2, amount2] = splitNumbers(input, 4);
      if (price1 < 0 || price2 < 0 || amount1 <= 0 || amount2 <= 0) throw new Error("Use non-negative prices and quantities greater than zero.");
      const unit1 = price1 / amount1; const unit2 = price2 / amount2;
      return `Item 1: ${money(unit1)} per unit\nItem 2: ${money(unit2)} per unit\n${unit1 === unit2 ? "They cost the same per unit." : `Item ${unit1 < unit2 ? "1" : "2"} costs less per unit.`}`;
    }
    case "savings-goal": {
      const [goal, saved, months] = splitNumbers(input, 3);
      if (goal < 0 || saved < 0 || months <= 0) throw new Error("Use non-negative goal and saved amounts, and at least one month.");
      return `Save about ${money(Math.max(0, goal - saved) / months)} each month for ${months} months to reach ${money(goal)}.`;
    }
    case "price-drop": {
      const [oldPrice, newPrice] = splitNumbers(input, 2);
      if (oldPrice < 0 || newPrice < 0) throw new Error("Enter two non-negative prices.");
      const change = oldPrice === 0 ? 0 : (oldPrice - newPrice) / oldPrice * 100;
      return newPrice <= oldPrice ? `It is ${money(oldPrice - newPrice)} less (${change.toFixed(1)}% off).` : `It is ${money(newPrice - oldPrice)} more (${Math.abs(change).toFixed(1)}% higher).`;
    }
    case "password-maker": return randomPassword(input);
    case "filename": {
      const cleaned = input.trim().replace(/\s+/g, "-").replace(/[^\p{L}\p{N}._-]/gu, "").replace(/-+/g, "-").replace(/^-|-$/g, "");
      if (!cleaned) throw new Error("Enter a file name to clean up.");
      return cleaned;
    }
    case "calendar-invite": {
      const [title, date] = input.split(",").map((part) => part.trim());
      if (!title || !date) throw new Error("Enter an event name and date/time separated by a comma.");
      return `You're invited: ${title}\nWhen: ${date}\nWhere: [add a place or video link]\nPlease let me know if you can make it.`;
    }
    case "link-cleaner": {
      try {
        const url = new URL(/^https?:\/\//i.test(input) ? input : `https://${input}`);
        for (const key of [...url.searchParams.keys()]) if (/^(utm_|fbclid|gclid|mc_|ref$|ref_|igshid|si$)/i.test(key)) url.searchParams.delete(key);
        return url.toString();
      } catch { throw new Error("Enter a website link such as example.com."); }
    }
    case "friendly-rewrite": return `Hi! ${messageTopic(input).replace(/[.!?]+$/, "")}, when you get a chance. Thanks so much!`;
    case "shorten": {
      const text = messageTopic(input).replace(/\bI am writing to let you know that\b/gi, "Just a note:").replace(/\bwill be arriving\b/gi, "will be there").replace(/\bapproximately\b/gi, "about");
      return text.length > 180 ? `${text.slice(0, 177).trimEnd()}…` : text;
    }
    case "professional-email": return `Subject: ${messageTopic(input)}\n\nHello,\n\nI hope you're doing well. I'm reaching out to ${input.trim().replace(/[.!?]+$/, "")}. When you have a moment, please let me know.\n\nThank you,\n[Your name]`;
    case "out-of-office": {
      const [startText, endText] = input.split(",").map((part) => part.trim());
      if (!startText || !endText) throw new Error("Enter your away date and return date separated by a comma.");
      return `Thanks for your message. I'm away from ${dateLabel(parseDate(startText))} through ${dateLabel(parseDate(endText))} and will reply when I return. For urgent matters, please contact [name].`;
    }
    case "thank-you": return `Hi,\n\nThank you so much for ${messageTopic(input)}. I really appreciate you thinking of me and taking the time to help. It meant a lot!\n\nThanks again,\n[Your name]`;
    case "apology": return `I'm sorry for ${messageTopic(input)}. I understand it may have caused frustration, and I take responsibility. I'll do my best to make it right.`;
    case "agenda": return `Quick agenda — ${messageTopic(input)}\n1. Welcome and goal (5 min)\n2. Share ideas and updates (10 min)\n3. Agree on next steps (10 min)\n4. Owners and follow-up (5 min)`;
    case "caption": return `A little moment from ${messageTopic(input)} ✨\nGrateful for today. What has been your favorite moment lately?`;
    case "gentle-reminder": return `Hi! Just a friendly reminder about ${messageTopic(input)}. No rush—please let me know if you have any questions. Thanks!`;
    case "birthday-message": return `Happy birthday, ${messageTopic(input)}! 🎉 Wishing you a lovely day filled with good people, happy moments, and something delicious.`;
    case "follow-up": return `Hi! It was great connecting. I'm following up about ${messageTopic(input)}. Whenever you have a chance, I'd love to hear your thoughts. Thanks!`;
    case "checklist": return `Getting ready for: ${messageTopic(input)}\n☐ Pick a date and set a realistic goal\n☐ Gather what you need\n☐ Break the first step into 15 minutes\n☐ Add any important reminders\n☐ Check progress and adjust`;
    case "packing-list": return `Trip: ${messageTopic(input)}\n☐ Clothes and comfortable shoes\n☐ Weather-appropriate outer layer\n☐ Toiletries and daily essentials\n☐ Phone, charger, and ID\n☐ Any medicines you need\n☐ Reusable water bottle\n☐ Check the forecast before leaving`;
    case "grocery-list": return `For: ${messageTopic(input)}\n☐ Main ingredients\n☐ Fresh vegetables or fruit\n☐ A simple side dish\n☐ Pantry basics you may be low on\n☐ Drinks or a small treat`;
    case "daily-plan": return `Today's focus: ${messageTopic(input)}\n1. Start with a 10-minute setup\n2. Work on the main task for 25 minutes\n3. Take a short break\n4. Finish one small follow-up\n5. Leave 10 minutes to wrap up`;
    case "event-timeline": return `Event: ${messageTopic(input)}\n2 hours before — Set up the space\n1 hour before — Welcome early guests\n30 minutes before — Final checks\nStart time — Welcome everyone\nAfter — Share thanks and next steps`;
    case "study-plan": return `Study topic: ${messageTopic(input)}\n0–5 min — Gather notes and choose one goal\n5–25 min — Review a small section\n25–30 min — Take a break\n30–50 min — Practice from memory\n50–55 min — Note what to revisit`;
    case "cleaning-plan": return `Quick reset: ${messageTopic(input)}\n☐ Collect dishes and rubbish (5 min)\n☐ Put loose items in their place (10 min)\n☐ Wipe the most-used surfaces (5 min)\n☐ Sweep or vacuum the main area (10 min)\n☐ Stop when the timer ends—you made progress!`;
    case "habit-plan": return `Your habit: ${messageTopic(input)}\nDay 1 — Try it for 2 minutes\nDay 2 — Repeat at the same time\nDay 3 — Make it easy to start\nDay 4 — Celebrate showing up\nDay 5 — Try a small version\nDay 6 — Notice what helped\nDay 7 — Choose a simple next step`;
    case "weekend-plan": return `Weekend idea: ${messageTopic(input)}\nSaturday morning — One small errand or outing\nSaturday afternoon — Free time\nSaturday evening — Something enjoyable\nSunday morning — Rest or a slow start\nSunday afternoon — 20-minute reset for the week`;
    case "meeting-prep": return `Before: ${messageTopic(input)}\n☐ Decide the one outcome you need\n☐ Bring the relevant notes or links\n☐ Write down your top two questions\n☐ Check the time and meeting link\n☐ Leave space to capture next steps`;
    default: throw new Error("Choose a tool from the list to get started.");
  }
}