const WIB_TIME_ZONE = 'Asia/Jakarta'
const WIB_OFFSET_MILLISECONDS = 7 * 60 * 60 * 1000
const DAY_MILLISECONDS = 24 * 60 * 60 * 1000
const MONTHS = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
}
const activityCategoryMatchers = {
  authentication: /^Admin Login$/i,
  'user management': /^Account (Activated|Deactivated)$/i,
  'question management': /^Question (Added|Updated|Deleted)$/i,
  'recommendation management': /^Recommendation (Added|Updated|Deleted)$/i,
  'general overview': /^General Overview Updated$/i,
  'account security': /^Password Changed$/i,
}

function getWibDateParts(date) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: WIB_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date)
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]))

  return {
    year: Number(values.year),
    month: Number(values.month) - 1,
    day: Number(values.day),
  }
}

function toDateOrdinal({ year, month, day }) {
  return Date.UTC(year, month, day) / DAY_MILLISECONDS
}

function getDatePartsFromOrdinal(ordinal) {
  const date = new Date(ordinal * DAY_MILLISECONDS)

  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth(),
    day: date.getUTCDate(),
  }
}

function parseAuditDate(dateText, now) {
  const relativeDate = dateText.match(/^(Today|Yesterday),\s*(\d{1,2}):(\d{2})\s*WIB$/i)
  let dateParts
  let hour
  let minute

  if (relativeDate) {
    const todayOrdinal = toDateOrdinal(getWibDateParts(now))
    const dayOffset = relativeDate[1].toLowerCase() === 'yesterday' ? -1 : 0
    dateParts = getDatePartsFromOrdinal(todayOrdinal + dayOffset)
    hour = Number(relativeDate[2])
    minute = Number(relativeDate[3])
  } else {
    const absoluteDate = dateText.match(
      /^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4}),\s*(\d{1,2}):(\d{2})\s*WIB$/,
    )
    if (!absoluteDate) return null

    const month = MONTHS[absoluteDate[2].toLowerCase()]
    if (month === undefined) return null

    dateParts = {
      year: Number(absoluteDate[3]),
      month,
      day: Number(absoluteDate[1]),
    }
    hour = Number(absoluteDate[4])
    minute = Number(absoluteDate[5])
  }

  const calendarDate = new Date(
    Date.UTC(dateParts.year, dateParts.month, dateParts.day),
  )
  if (
    calendarDate.getUTCFullYear() !== dateParts.year ||
    calendarDate.getUTCMonth() !== dateParts.month ||
    calendarDate.getUTCDate() !== dateParts.day ||
    hour > 23 ||
    minute > 59
  ) {
    return null
  }

  const utcTimestamp =
    Date.UTC(
      dateParts.year,
      dateParts.month,
      dateParts.day,
      hour,
      minute,
    ) - WIB_OFFSET_MILLISECONDS

  return new Date(utcTimestamp)
}

function isWithinDateRange(dateText, dateRange, now) {
  if (dateRange === 'All Time') return true

  const timestamp = parseAuditDate(dateText, now)
  if (!timestamp) return false

  const activityOrdinal = toDateOrdinal(getWibDateParts(timestamp))
  const todayOrdinal = toDateOrdinal(getWibDateParts(now))

  if (dateRange === 'Today') return activityOrdinal === todayOrdinal
  if (dateRange === 'Yesterday') return activityOrdinal === todayOrdinal - 1

  const days = {
    'Last 7 Days': 7,
    'Last 30 Days': 30,
    'Last 90 Days': 90,
  }[dateRange]

  if (!days) return true

  const firstDayOrdinal = todayOrdinal - days + 1
  return activityOrdinal >= firstDayOrdinal && activityOrdinal <= todayOrdinal
}

function matchesActivityCategory(activity, activityFilter) {
  if (activityFilter.toLowerCase() === 'all') return true

  const categoryMatcher = activityCategoryMatchers[activityFilter.toLowerCase()]
  return categoryMatcher ? categoryMatcher.test(activity) : false
}

export function getFilteredAuditActivities(
  activities,
  query,
  activityFilter,
  dateRange = 'All Time',
  now = new Date(),
) {
  const normalizedQuery = query.trim().toLowerCase()

  return activities.filter((activity) => {
    const rowText = [
      activity.administrator,
      'Administrator',
      activity.activity,
      activity.targetId,
      activity.targetName,
      activity.date,
    ]
      .join(' ')
      .toLowerCase()

    const matchesSearch = !normalizedQuery || rowText.includes(normalizedQuery)
    const matchesActivity = matchesActivityCategory(
      activity.activity,
      activityFilter,
    )
    const matchesDate = isWithinDateRange(activity.date, dateRange, now)

    return matchesSearch && matchesActivity && matchesDate
  })
}

export function getPaginatedAuditActivities(activities, page, pageSize) {
  const startIndex = (page - 1) * pageSize

  return activities.slice(startIndex, startIndex + pageSize)
}