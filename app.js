function pickRandomEntry(list) {
  if (!Array.isArray(list) || !list.length) return null;
  const index = Math.floor(Math.random() * list.length);
  return list[index];
}
let chimeAudioContext = null;
async function playChime() {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!chimeAudioContext) {
      chimeAudioContext = new AudioCtx();
    }
    if (chimeAudioContext.state === "suspended") {
      await chimeAudioContext.resume();
    }
    const ctx = chimeAudioContext;
    const now = ctx.currentTime;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(660, now);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
    oscillator.start(now);
    oscillator.stop(now + 1.4);
  } catch (error) {}
}
const MARIAN_CONSECRATION_URL = "https://militiaoftheimmaculata.com/act-of-consecration-to-mary/";
const companions = {
  angelus: "https://angelus.live/",
  consecration: "https://consecration.live/",
  psalter: "https://mbaldwinsmith.github.io/kathisma_psalter/",
  scripture: "https://www.empyreum.live/",
  catechesis: "https://mbaldwinsmith.github.io/core/",
  rosary: "https://mbaldwinsmith.github.io/rosary/"
};
const BENEDICTUS_PRAYER_URL = "https://biblia.com/bible/esv/luke/1/68-79";
const MAGNIFICAT_PRAYER_URL = "https://biblia.com/bible/esv/luke/1/46-55";
const ACT_OF_CONTRITION_URL = "https://www.vaticannews.va/en/prayers/act-of-contrition.html";
const BODY_BLESSING_TOOLTIP = "A gentle practice of tracing blessings over your body, inviting Christ's healing and peace.";
const BREATHE_MEDITATION_TOOLTIP = "Sit upright in silence for a few deep breaths.";
const JESUS_PRAYER_TOOLTIP = "(In breath) Lord Jesus Christ, Son of God, (out breath) have mercy on me, a sinner.";
const STILLNESS_PAUSE_TOOLTIP = "Wherever you are, take three slow breaths. Rest in stillness, imagining Christ sitting with you.";
const GRATITUDE_PRAYER_TOOLTIP = "Give thanks to God for one person, event, or challenge from today.";
const ROSARY_DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const ROSARY_MYSTERIES = {
  joyful: {
    chant: companions.rosary + "#s0",
    title: "Joyful Mysteries",
    meditation: "Rejoice in Christ's Incarnation and the quiet yes of Mary.",
    decades: ["The Annunciation", "The Visitation", "The Nativity", "The Presentation", "Finding Jesus in the Temple"]
  },
  sorrowful: {
    chant: companions.rosary + "#s2",
    title: "Sorrowful Mysteries",
    meditation: "Abide with Jesus in His Passion and offer compassion to all who suffer.",
    decades: ["The Agony in the Garden", "The Scourging at the Pillar", "The Crowning with Thorns", "The Carrying of the Cross", "The Crucifixion"]
  },
  glorious: {
    chant: companions.rosary + "#s3",
    title: "Glorious Mysteries",
    meditation: "Celebrate the victory of the Resurrection and the hope of glory.",
    decades: ["The Resurrection", "The Ascension", "The Descent of the Holy Spirit", "The Assumption of Mary", "The Coronation of Mary"]
  },
  luminous: {
    chant: companions.rosary + "#s1",
    title: "Luminous Mysteries",
    meditation: "Contemplate Christ's public ministry shining light for the world.",
    decades: ["The Baptism in the Jordan", "The Wedding at Cana", "The Proclamation of the Kingdom", "The Transfiguration", "The Institution of the Eucharist"]
  }
};
const ROSARY_SCHEDULE = {
  0: "glorious",
  1: "joyful",
  2: "sorrowful",
  3: "glorious",
  4: "luminous",
  5: "sorrowful",
  6: "joyful"
};
const SCRIPTURE_FOCUS_ROTATION = ["Rest in God's steady presence today.", "Welcome the gentle light of Christ.", "Let the Spirit breathe healing within.", "Receive the Father's compassionate mercy.", "Stand firm in God's faithful promises.", "Find hope in the risen Lord.", "Rejoice in grace that renews.", "Draw near with gratitude and trust.", "Open your heart to loving kindness.", "Wait on the Lord with courage.", "Walk in the freedom of forgiveness.", "Savor the peace Jesus gives.", "Lift your voice in thankful praise.", "Lean on God's everlasting arms.", "Embrace the joy of salvation.", "Let God's word steady your steps.", "Remember you are held in love.", "Invite the Spirit to guide you.", "Rest under God's protective wings.", "Let hope anchor your soul.", "Celebrate the light that overcomes darkness.", "Trust the Shepherd to lead you.", "Drink deeply from God's living water.", "Carry Christ's compassion into the day."];
const SCRIPTURE_SEED_REFERENCES = ["Psalm 1:1-3", "Psalm 3:3-6", "Psalm 4:3-8", "Psalm 5:1-3", "Psalm 8:1-4", "Psalm 9:9-11", "Psalm 13:5-6", "Psalm 16:5-11", "Psalm 18:1-3", "Psalm 18:28-36", "Psalm 19:7-10", "Psalm 20:1-5", "Psalm 23:1-6", "Psalm 25:4-10", "Psalm 27:1-6", "Psalm 28:6-9", "Psalm 29:10-11", "Psalm 30:1-5", "Psalm 31:19-24", "Psalm 32:1-7", "Psalm 33:18-22", "Psalm 34:1-10", "Psalm 34:17-22", "Psalm 36:5-9", "Psalm 37:3-7", "Psalm 40:1-5", "Psalm 42:1-5", "Psalm 42:8-11", "Psalm 43:3-5", "Psalm 46:1-7", "Psalm 46:8-11", "Psalm 48:9-14", "Psalm 51:10-13", "Psalm 55:16-22", "Psalm 56:3-4", "Psalm 57:7-11", "Psalm 61:1-4", "Psalm 62:1-8", "Psalm 63:1-8", "Psalm 65:9-13", "Psalm 66:16-20", "Psalm 68:4-10", "Psalm 71:1-8", "Psalm 71:17-21", "Psalm 73:23-28", "Psalm 77:11-15", "Psalm 80:1-3", "Psalm 84:1-7", "Psalm 85:7-13", "Psalm 86:11-13", "Psalm 90:1-2", "Psalm 90:12-17", "Psalm 91:1-6", "Psalm 91:9-16", "Psalm 92:1-5", "Psalm 94:17-19", "Psalm 95:1-7", "Psalm 96:1-6", "Psalm 97:10-12", "Psalm 98:1-3", "Psalm 100:1-5", "Psalm 101:1-3", "Psalm 103:1-5", "Psalm 103:8-14", "Psalm 103:17-22", "Psalm 104:1-4", "Psalm 104:24-30", "Psalm 105:1-5", "Psalm 107:1-9", "Psalm 108:1-6", "Psalm 111:1-5", "Psalm 112:1-9", "Psalm 113:1-9", "Psalm 115:9-15", "Psalm 116:1-9", "Psalm 116:12-19", "Psalm 117:1-2", "Psalm 118:14-24", "Psalm 119:9-16", "Psalm 119:33-40", "Psalm 119:49-56", "Psalm 119:57-64", "Psalm 119:89-96", "Psalm 119:97-105", "Psalm 121:1-8", "Psalm 122:6-9", "Psalm 124:6-8", "Psalm 125:1-5", "Psalm 126:1-6", "Psalm 130:1-8", "Psalm 131:1-3", "Psalm 132:13-18", "Psalm 133:1-3", "Psalm 134:1-3", "Psalm 138:1-8", "Psalm 139:1-10", "Psalm 139:13-18", "Psalm 143:5-12", "Psalm 145:8-13", "Psalm 146:5-10", "Isaiah 9:2-7", "Isaiah 11:1-9", "Isaiah 12:1-6", "Isaiah 25:1-9", "Isaiah 26:3-9", "Isaiah 30:18-21", "Isaiah 32:1-2", "Isaiah 33:17-22", "Isaiah 35:1-10", "Isaiah 40:1-5", "Isaiah 40:9-11", "Isaiah 40:28-31", "Isaiah 41:8-13", "Isaiah 41:17-20", "Isaiah 42:5-9", "Isaiah 43:1-7", "Isaiah 43:16-21", "Isaiah 44:1-5", "Isaiah 44:21-23", "Isaiah 45:22-25", "Isaiah 49:13-16", "Isaiah 51:3-6", "Isaiah 51:11-16", "Isaiah 52:7-10", "Isaiah 54:4-10", "Isaiah 55:1-7", "Isaiah 55:8-13", "Isaiah 57:14-19", "Isaiah 58:6-12", "Isaiah 60:1-5", "Isaiah 60:18-22", "Isaiah 61:1-4", "Isaiah 61:10-11", "Isaiah 62:1-5", "Isaiah 63:7-9", "Isaiah 65:17-19", "Isaiah 65:20-25", "Isaiah 66:12-14", "Isaiah 66:18-23", "Matthew 4:23-25", "Matthew 5:1-12", "Matthew 5:13-16", "Matthew 5:38-48", "Matthew 6:5-13", "Matthew 6:19-24", "Matthew 6:25-34", "Matthew 7:7-11", "Matthew 7:24-29", "Matthew 8:1-4", "Matthew 8:5-13", "Matthew 8:23-27", "Matthew 9:9-13", "Matthew 9:18-26", "Matthew 9:35-38", "Matthew 11:25-30", "Matthew 12:15-21", "Matthew 13:1-9", "Matthew 13:18-23", "Matthew 13:31-33", "Matthew 14:13-21", "Matthew 14:22-33", "Matthew 15:29-31", "Matthew 16:13-20", "Matthew 17:1-9", "Matthew 18:1-5", "Matthew 18:12-20", "Matthew 19:13-15", "Matthew 20:29-34", "Matthew 21:1-9", "Matthew 22:34-40", "Matthew 23:37-39", "Matthew 25:31-40", "Matthew 26:26-29", "Matthew 28:1-10", "Matthew 28:16-20", "Mark 1:14-20", "Mark 1:29-34", "Mark 1:35-39", "Mark 2:1-12", "Mark 2:13-17", "Mark 4:1-9", "Mark 4:26-32", "Mark 4:35-41", "Mark 5:21-34", "Mark 5:35-43", "Mark 6:30-44", "Mark 6:45-52", "Mark 7:31-37", "Mark 8:1-9", "Mark 9:2-8", "Mark 9:33-37", "Mark 10:13-16", "Mark 10:35-45", "Mark 10:46-52", "Mark 12:28-34", "Luke 1:46-55", "Luke 1:68-79", "Luke 2:8-14", "Luke 2:25-32", "Luke 3:21-22", "Luke 4:16-21", "Luke 4:38-44", "Luke 5:1-11", "Luke 5:12-16", "Luke 6:20-26", "Luke 6:27-36", "Luke 6:37-42", "Luke 7:11-17", "Luke 7:36-50", "Luke 8:1-3", "Luke 8:22-25", "Luke 8:40-48", "Luke 9:10-17", "Luke 9:28-36", "Luke 10:1-9", "Luke 10:17-24", "Luke 10:25-37", "Luke 11:9-13", "Luke 12:22-32", "Luke 13:10-17", "Luke 15:1-7", "Luke 15:8-10", "Luke 15:11-24", "Luke 18:1-8", "Luke 19:1-10", "John 1:1-5", "John 1:14-18", "John 2:1-11", "John 3:1-8", "John 3:16-21", "John 4:5-14", "John 4:27-42", "John 5:1-9", "John 6:35-40", "John 6:47-58", "John 7:37-39", "John 8:12-20", "John 8:31-36", "John 9:1-7", "John 10:7-16", "John 10:27-30", "John 11:17-27", "John 11:32-44", "John 12:20-26", "John 13:1-15", "John 13:34-35", "John 14:1-7", "John 14:15-21", "John 14:25-27", "Acts 2:42-47", "Acts 3:1-10", "Acts 4:23-31", "Acts 9:1-9", "Acts 9:10-19", "Acts 10:34-43", "Acts 11:19-24", "Acts 12:5-17", "Acts 16:6-10", "Acts 16:25-34", "Acts 20:32-35", "Acts 27:21-26", "Acts 28:1-10", "Romans 5:1-5", "Romans 5:6-11", "Romans 8:1-4", "Romans 8:14-17", "Romans 8:18-25", "Romans 8:26-30", "Romans 8:31-39", "Romans 12:9-13", "Romans 12:14-21", "Romans 13:11-14", "Romans 15:1-6", "Romans 15:13", "1 Corinthians 1:3-9", "1 Corinthians 2:9-12", "1 Corinthians 3:16-17", "1 Corinthians 13:1-13", "1 Corinthians 15:20-26", "1 Corinthians 15:50-58", "2 Corinthians 1:3-7", "2 Corinthians 3:16-18", "2 Corinthians 4:6-10", "2 Corinthians 4:16-18", "2 Corinthians 5:14-21", "2 Corinthians 6:16-18", "2 Corinthians 12:7-10", "Galatians 2:19-21", "Galatians 5:22-26", "Ephesians 1:3-10", "Ephesians 1:17-23", "Ephesians 2:1-7", "Ephesians 2:13-18", "Ephesians 3:14-21", "Ephesians 4:1-6", "Ephesians 4:31-32", "Ephesians 5:1-2", "Ephesians 6:10-18", "Philippians 1:3-11", "Philippians 1:20-26", "Philippians 2:1-11", "Philippians 2:12-18", "Philippians 3:7-14", "Philippians 4:4-9", "Philippians 4:10-13", "Colossians 1:9-14", "Colossians 1:15-20", "Colossians 2:6-10", "Colossians 3:1-4", "Colossians 3:12-17", "1 Thessalonians 3:9-13", "1 Thessalonians 4:13-18", "1 Thessalonians 5:4-11", "1 Thessalonians 5:12-24", "2 Thessalonians 2:13-17", "2 Thessalonians 3:3-5", "1 Timothy 1:12-17", "1 Timothy 4:12-16", "1 Timothy 6:11-16", "2 Timothy 1:6-14", "2 Timothy 2:1-7", "2 Timothy 3:14-17", "Titus 2:11-14", "Titus 3:4-7", "Philemon 4-7", "Hebrews 2:9-15", "Hebrews 4:14-16", "Hebrews 6:17-20", "Hebrews 10:19-25", "Hebrews 11:1-3", "Hebrews 11:8-16", "Hebrews 11:32-40", "Hebrews 12:1-3", "Hebrews 12:12-15", "Hebrews 13:1-6", "James 1:2-5", "James 1:16-18", "James 3:13-18", "James 5:13-16", "1 Peter 1:3-9", "1 Peter 2:4-10", "1 Peter 3:8-12", "1 Peter 4:8-11", "1 Peter 5:6-11", "2 Peter 1:3-8", "2 Peter 1:16-21", "1 John 1:5-9", "1 John 3:1-3", "1 John 3:16-20", "1 John 4:7-12", "1 John 4:16-19", "1 John 5:1-5", "2 John 5-8", "3 John 2-6", "Jude 20-25", "Revelation 1:12-18", "Revelation 4:1-6", "Revelation 5:8-14", "Revelation 7:9-17", "Revelation 12:10-12", "Revelation 19:1-9", "Revelation 21:1-5", "Revelation 21:22-27", "Revelation 22:1-5", "Revelation 22:16-21"];
function buildBibliaUrl(reference) {
  if (!reference) return null;
  const cleaned = reference.replace(/\s*\(ESV\)\s*$/i, "").trim();
  if (!cleaned) return null;
  const parts = cleaned.split(/\s+/);
  if (parts.length < 2) return null;
  let referencePart = parts.pop();
  const book = parts.join(" ");
  if (!book) return null;
  const colonIndex = referencePart.indexOf(":");
  let chapter = "";
  let verse = "";
  if (colonIndex >= 0) {
    chapter = referencePart.slice(0, colonIndex);
    verse = referencePart.slice(colonIndex + 1);
  } else if (/^\d+$/.test(referencePart)) {
    chapter = referencePart;
  } else {
    chapter = "1";
    verse = referencePart;
  }
  const normalizedBook = book.replace(/[^A-Za-z0-9]/g, "");
  if (!normalizedBook || !chapter) return null;
  const verseSegment = verse.replace(/\s+/g, "");
  const path = `${normalizedBook}${chapter}${verseSegment ? `.${verseSegment}` : ""}`;
  return `https://biblia.com/bible/esv/${path}`;
}
const CATECHISM_READINGS = [{
  slug: "p1s1c1a1",
  section: "Part One · Section One · Chapter One · Article 1",
  title: "The Desire for God",
  summary: "Our longing for truth and happiness is already a response to God's invitation."
}, {
  slug: "p1s1c1a2",
  section: "Part One · Section One · Chapter One · Article 2",
  title: "Ways of Coming to Know God",
  summary: "Creation and the human person point toward the Creator in whom all things hold together."
}, {
  slug: "p1s1c1a3",
  section: "Part One · Section One · Chapter One · Article 3",
  title: "The Knowledge of God According to the Church",
  summary: "Faith and reason together welcome God's self-revelation through history and Scripture."
}, {
  slug: "p1s1c2a1",
  section: "Part One · Section One · Chapter Two · Article 1",
  title: "The Revelation of God",
  summary: "God freely makes Himself known and invites humanity into covenant friendship."
}, {
  slug: "p1s1c2a2",
  section: "Part One · Section One · Chapter Two · Article 2",
  title: "The Transmission of Divine Revelation",
  summary: "Apostolic Tradition and Scripture faithfully hand on the Gospel from age to age."
}, {
  slug: "p1s1c2a3",
  section: "Part One · Section One · Chapter Two · Article 3",
  title: "Sacred Scripture",
  summary: "The inspired Word of God teaches truth for our salvation and nourishes the Church."
}, {
  slug: "p1s1c3a1",
  section: "Part One · Section One · Chapter Three · Article 1",
  title: "I Believe",
  summary: "Faith is a personal adherence to God and a free assent to all He has revealed."
}, {
  slug: "p1s1c3a2",
  section: "Part One · Section One · Chapter Three · Article 2",
  title: "We Believe",
  summary: "The Church, as the Body of Christ, professes a shared faith handed on from the apostles."
}, {
  slug: "p2s1c1a1",
  section: "Part Two · Section One · Chapter One · Article 1",
  title: "The Liturgy – Work of the Holy Trinity",
  summary: "Father, Son, and Spirit draw us into the saving mystery through the Church's worship."
}, {
  slug: "p2s1c1a2",
  section: "Part Two · Section One · Chapter One · Article 2",
  title: "The Paschal Mystery in the Church's Sacraments",
  summary: "Christ's death and resurrection are made present so that grace may bear fruit in us."
}, {
  slug: "p2s1c2a1",
  section: "Part Two · Section One · Chapter Two · Article 1",
  title: "Celebrating the Church's Liturgy",
  summary: "Earthly liturgy joins the heavenly worship as the whole Church participates in Christ's prayer."
}, {
  slug: "p2s1c2a2",
  section: "Part Two · Section One · Chapter Two · Article 2",
  title: "Liturgical Diversity and the Unity of the Mystery",
  summary: "Various rites express the same faith while safeguarding the unity of the sacramental life."
}, {
  slug: "p2s2c1a1",
  section: "Part Two · Section Two · Chapter One · Article 1",
  title: "The Sacrament of Baptism",
  summary: "Through water and the Spirit we are freed from sin and reborn as children of God."
}, {
  slug: "p2s2c1a2",
  section: "Part Two · Section Two · Chapter One · Article 2",
  title: "The Sacrament of Confirmation",
  summary: "The anointing with chrism seals us with the Spirit and strengthens us for mission."
}, {
  slug: "p2s2c1a3",
  section: "Part Two · Section Two · Chapter One · Article 3",
  title: "The Most Holy Eucharist",
  summary: "Christ's Body and Blood nourish the Church and unite us in thanksgiving and communion."
}, {
  slug: "p2s2c2a4",
  section: "Part Two · Section Two · Chapter Two · Article 4",
  title: "The Sacrament of Penance and Reconciliation",
  summary: "In mercy Christ heals our sins and restores us to communion with God and neighbor."
}, {
  slug: "p2s2c2a5",
  section: "Part Two · Section Two · Chapter Two · Article 5",
  title: "The Anointing of the Sick",
  summary: "Christ sustains the suffering with grace, union to His Passion, and hope of healing."
}, {
  slug: "p2s2c3a6",
  section: "Part Two · Section Two · Chapter Three · Article 6",
  title: "The Sacrament of Holy Orders",
  summary: "Through ordination Christ's mission continues in bishops, priests, and deacons."
}, {
  slug: "p2s2c3a7",
  section: "Part Two · Section Two · Chapter Three · Article 7",
  title: "The Sacrament of Matrimony",
  summary: "Marriage images Christ's faithful love and becomes a path of holiness for spouses."
}, {
  slug: "p2s2c4a1",
  section: "Part Two · Section Two · Chapter Four · Article 1",
  title: "Sacramentals",
  summary: "Blessings and sacred signs dispose us to receive grace and sanctify daily life."
}, {
  slug: "p3s1c1a1",
  section: "Part Three · Section One · Chapter One · Article 1",
  title: "Man: The Image of God",
  summary: "Every person shares God's dignity and is called to reflect His love in freedom."
}, {
  slug: "p3s1c1a2",
  section: "Part Three · Section One · Chapter One · Article 2",
  title: "Our Vocation to Beatitude",
  summary: "God invites us into divine happiness through the Beatitudes and life in the Spirit."
}, {
  slug: "p3s1c1a3",
  section: "Part Three · Section One · Chapter One · Article 3",
  title: "Man's Freedom",
  summary: "Freedom flourishes in choosing the good and grows with grace and virtue."
}, {
  slug: "p3s1c1a4",
  section: "Part Three · Section One · Chapter One · Article 4",
  title: "The Moral Act",
  summary: "Human acts are shaped by their object, intention, and circumstances in light of truth."
}, {
  slug: "p3s1c1a5",
  section: "Part Three · Section One · Chapter One · Article 5",
  title: "The Morality of the Passions",
  summary: "Emotions are ordered toward the good when guided by reason and charity."
}, {
  slug: "p3s1c1a6",
  section: "Part Three · Section One · Chapter One · Article 6",
  title: "Moral Conscience",
  summary: "Conscience is the inner sanctuary where we discern God's voice and choose the good."
}, {
  slug: "p3s1c1a7",
  section: "Part Three · Section One · Chapter One · Article 7",
  title: "The Virtues",
  summary: "Theological and moral virtues steady us on the path of holiness and love."
}, {
  slug: "p3s1c1a8",
  section: "Part Three · Section One · Chapter One · Article 8",
  title: "Sin",
  summary: "Sin wounds our communion with God, yet grace offers repentance and new life."
}, {
  slug: "p4s1c1a1",
  section: "Part Four · Section One · Chapter One · Article 1",
  title: "Prayer in the Christian Life",
  summary: "Prayer springs from God's thirst for us and our response of love in faith."
}, {
  slug: "p4s1c2a1",
  section: "Part Four · Section One · Chapter Two · Article 1",
  title: "The Revelation of Prayer",
  summary: "Scripture unveils how God's people learned to pray throughout salvation history."
}, {
  slug: "p4s1c3a1",
  section: "Part Four · Section One · Chapter Three · Article 1",
  title: "Expressions of Prayer",
  summary: "Vocal, meditative, and contemplative prayer draw us into the mystery of God's presence."
}, {
  slug: "p4s1c3a2",
  section: "Part Four · Section One · Chapter Three · Article 2",
  title: "The Battle of Prayer",
  summary: "Perseverance, humility, and trust sustain us amid distractions and spiritual struggle."
}];
const SCRIPTURE_SEED_PLAN = SCRIPTURE_SEED_REFERENCES.map((reference, index) => ({
  reference: `${reference} (ESV)`,
  focus: SCRIPTURE_FOCUS_ROTATION[index % SCRIPTURE_FOCUS_ROTATION.length],
  url: buildBibliaUrl(reference)
}));
function getDayOfYearIndex(dateISO) {
  if (!dateISO) return 0;
  const parts = dateISO.split("-").map(part => Number(part));
  if (parts.length !== 3 || parts.some(part => Number.isNaN(part))) return 0;
  const [year, month, day] = parts;
  const target = Date.UTC(year, month - 1, day);
  const start = Date.UTC(year, 0, 1);
  return Math.floor((target - start) / 86400000);
}
function getRosaryMysteryForDate(dateISO) {
  if (!dateISO) return null;
  const target = new Date(`${dateISO}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  const dayOfWeek = target.getDay();
  const key = ROSARY_SCHEDULE[dayOfWeek];
  if (!key) return null;
  const base = ROSARY_MYSTERIES[key];
  if (!base) return null;
  return {
    ...base,
    dayName: ROSARY_DAY_NAMES[dayOfWeek]
  };
}
function getScriptureSeedSuggestion(dateISO) {
  if (!dateISO) return null;
  const index = getDayOfYearIndex(dateISO);
  if (Number.isNaN(index)) return null;
  return SCRIPTURE_SEED_PLAN[index % SCRIPTURE_SEED_PLAN.length];
}
function getCatechismSuggestion(dateISO) {
  if (!dateISO) return null;
  const index = getDayOfYearIndex(dateISO);
  if (Number.isNaN(index)) return null;
  return CATECHISM_READINGS[index % CATECHISM_READINGS.length];
}
const LECTIO_PROMPTS = ["Read slowly and notice a word or phrase that shimmers.", "Listen for Christ speaking the passage directly to you.", "How does this scripture invite you to act in love today?", "Rest in silence after reading—receive the gift rather than striving."];
const JOURNAL_PROMPTS = ["Where did you sense consolation or desolation today?", "Name a person you want to hold in prayer right now.", "What invitation from God feels most alive this evening?", "What resistance or distraction surfaced, and how might grace meet it?", "Celebrate one small victory of faithfulness from today."];
const EXAMEN_PROMPTS = ["Review the day with gratitude and note any gentle surprises.", "Ask the Spirit to show a moment you wish had gone differently.", "Is there someone to forgive—or to ask forgiveness from?", "Offer tomorrow to God, trusting grace for what you cannot control."];
const PRACTICE_SPOTLIGHTS = [{
  title: "Breath Prayer Reset",
  body: "Pause for four slow breaths. On the inhale pray ‘Jesus, Son of God’; on the exhale ‘have mercy on me.’"
}, {
  title: "Lectio Anchor",
  body: "Try reading the day’s scripture aloud three times, listening for a word that stays with you through the day."
}, {
  title: "Embodied Blessing",
  body: "Place a hand over your heart and bless your body for carrying you. Offer kindness to any tense place."
}, {
  title: "Nightly Surrender",
  body: "Before sleep, picture placing the day into God’s hands. Notice what feels hard to release and breathe out gently."
}, {
  title: "Community Check-In",
  body: "Send a short note to a spiritual friend sharing one gratitude and one need for prayer."
}];
const {
  useCallback,
  useEffect,
  useRef,
  useState
} = React;
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const STORE_KEY = "zc_tracker_v1";
const THEME_KEY = "zc_theme";
const PREFS_KEY = "zc_preferences_v1";
const REMINDER_STATE_KEY = "zc_reminder_state_v1";
const DATE_KEY_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const randomId = () => Math.random().toString(36).slice(2, 10);
const blankDay = date => ({
  date,
  scripture: "",
  notes: "",
  morning: {
    consecration: false,
    angelus: false,
    benedictus: false,
    breathMinutes: 0,
    jesusPrayerCount: 0
  },
  midday: {
    stillness: false,
    bodyBlessing: false,
    angelus: false
  },
  evening: {
    examen: false,
    angelus: false,
    magnificat: false,
    rosaryDecades: 0,
    actOfContrition: false,
    gratitudePrayer: false
  },
  temptations: {
    urgesNoted: 0,
    lapses: 0,
    victories: 0
  },
  weekly: {
    mass: false,
    adoration: false,
    confession: false,
    fasting: false,
    accountability: false,
    sabbath: false,
    service: false,
    direction: false
  },
  mood: "",
  contextTags: [],
  customMetrics: {}
});
const WEEKLY_ANCHORS = [{
  key: "mass",
  label: "Sunday Mass"
}, {
  key: "adoration",
  label: "Eucharistic adoration"
}, {
  key: "confession",
  label: "Confession"
}, {
  key: "fasting",
  label: "Fasting / abstinence"
}, {
  key: "accountability",
  label: "Accountability check-in"
}, {
  key: "sabbath",
  label: "Sabbath rest"
}, {
  key: "service",
  label: "Service / mercy outreach"
}, {
  key: "direction",
  label: "Spiritual direction check-in"
}];
const WEEKLY_ANCHOR_LABELS = WEEKLY_ANCHORS.reduce((acc, anchor) => {
  acc[anchor.key] = anchor.label;
  return acc;
}, {});
const MOOD_OPTIONS = [{
  value: "joyful",
  label: "Joyful",
  emoji: "😊"
}, {
  value: "grateful",
  label: "Grateful",
  emoji: "🙏"
}, {
  value: "peaceful",
  label: "Peaceful",
  emoji: "🕊️"
}, {
  value: "tender",
  label: "Tender",
  emoji: "💗"
}, {
  value: "wrestling",
  label: "Wrestling",
  emoji: "😔"
}, {
  value: "weary",
  label: "Weary",
  emoji: "😴"
}, {
  value: "hopeful",
  label: "Hopeful",
  emoji: "🌅"
}];
const TAG_SUGGESTIONS = ["gratitude", "lament", "discernment", "family", "stillness", "healing", "mercy", "service", "intercession", "rest"];
const DEFAULT_REMINDERS = {
  morning: {
    enabled: false,
    time: "07:00",
    label: "Morning consecration"
  },
  midday: {
    enabled: false,
    time: "12:30",
    label: "Midday stillness"
  },
  evening: {
    enabled: false,
    time: "21:30",
    label: "Evening examen"
  }
};
const DEFAULT_PREFERENCES = {
  onboardingComplete: false,
  showGuidedPrompts: true,
  customMetrics: [],
  reminders: DEFAULT_REMINDERS,
  allowNotifications: false,
  spotlightIndex: 0,
  tomorrowPlan: ""
};
const normalizeDay = (input = {}) => ({
  date: input.date || todayISO(),
  scripture: input.scripture ?? "",
  notes: input.notes ?? "",
  morning: {
    consecration: input.morning?.consecration ?? false,
    angelus: input.morning?.angelus ?? false,
    benedictus: input.morning?.benedictus ?? false,
    breathMinutes: input.morning?.breathMinutes ?? 0,
    jesusPrayerCount: input.morning?.jesusPrayerCount ?? 0
  },
  midday: {
    stillness: input.midday?.stillness ?? false,
    bodyBlessing: input.midday?.bodyBlessing ?? false,
    angelus: input.midday?.angelus ?? false
  },
  evening: {
    examen: input.evening?.examen ?? false,
    angelus: input.evening?.angelus ?? false,
    magnificat: input.evening?.magnificat ?? false,
    rosaryDecades: input.evening?.rosaryDecades ?? 0,
    actOfContrition: input.evening?.actOfContrition ?? false,
    gratitudePrayer: input.evening?.gratitudePrayer ?? false
  },
  temptations: {
    urgesNoted: input.temptations?.urgesNoted ?? 0,
    lapses: input.temptations?.lapses ?? 0,
    victories: input.temptations?.victories ?? 0
  },
  weekly: {
    mass: input.weekly?.mass ?? false,
    adoration: input.weekly?.adoration ?? false,
    confession: input.weekly?.confession ?? false,
    fasting: input.weekly?.fasting ?? false,
    accountability: input.weekly?.accountability ?? false,
    sabbath: input.weekly?.sabbath ?? false,
    service: input.weekly?.service ?? false,
    direction: input.weekly?.direction ?? false
  },
  mood: input.mood ?? "",
  contextTags: Array.isArray(input.contextTags) ? input.contextTags : [],
  customMetrics: input.customMetrics ?? {}
});
function sanitizeReminder(reminder, fallback) {
  const base = fallback || {
    enabled: false,
    time: "00:00",
    label: ""
  };
  if (!reminder || typeof reminder !== "object") {
    return {
      ...base
    };
  }
  return {
    enabled: Boolean(reminder.enabled),
    time: typeof reminder.time === "string" ? reminder.time : base.time,
    label: typeof reminder.label === "string" ? reminder.label : base.label
  };
}
function sanitizeReminders(reminders) {
  return {
    morning: sanitizeReminder(reminders?.morning, DEFAULT_REMINDERS.morning),
    midday: sanitizeReminder(reminders?.midday, DEFAULT_REMINDERS.midday),
    evening: sanitizeReminder(reminders?.evening, DEFAULT_REMINDERS.evening)
  };
}
function loadReminderState() {
  try {
    const raw = localStorage.getItem(REMINDER_STATE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}
function saveReminderState(state) {
  try {
    localStorage.setItem(REMINDER_STATE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Unable to persist reminder state", e);
  }
}
function parseReminderTime(timeStr) {
  if (!timeStr || typeof timeStr !== "string") return null;
  const parts = timeStr.split(":");
  if (parts.length < 2) return null;
  const hours = Number(parts[0]);
  const minutes = Number(parts[1]);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return null;
  const d = new Date();
  d.setHours(hours, minutes, 0, 0);
  return d;
}
function useReminders(reminders, allowNotifications) {
  const [activeReminder, setActiveReminder] = useState(null);
  useEffect(() => {
    if (!reminders) return undefined;
    let mounted = true;
    const checkReminders = async () => {
      const now = new Date();
      const state = loadReminderState();
      const entries = Object.entries(reminders);
      for (const [id, reminder] of entries) {
        if (!reminder?.enabled) continue;
        const scheduled = parseReminderTime(reminder.time);
        if (!scheduled) continue;
        if (now.getTime() < scheduled.getTime()) continue;
        const diff = now.getTime() - scheduled.getTime();
        if (diff > 45 * 60 * 1000) continue;
        const dayKey = todayISO();
        const record = state[id] || {};
        if (record.done === dayKey) continue;
        if (record.snoozedUntil && now.getTime() < record.snoozedUntil) continue;
        if (allowNotifications && typeof Notification !== "undefined") {
          if (Notification.permission === "granted") {
            if (record.notified !== dayKey) {
              try {
                new Notification("Regula", {
                  body: "Prayer reminder"
                });
                saveReminderState({
                  ...state,
                  [id]: {
                    ...record,
                    notified: dayKey
                  }
                });
              } catch {}
            }
          }
        }
        if (mounted) {
          setActiveReminder({
            id,
            ...reminder,
            scheduled
          });
        }
        break;
      }
    };
    checkReminders();
    const interval = window.setInterval(checkReminders, 60 * 1000);
    return () => {
      mounted = false;
      window.clearInterval(interval);
    };
  }, [reminders, allowNotifications]);
  const markReminderDone = useCallback(id => {
    const state = loadReminderState();
    state[id] = {
      ...(state[id] || {}),
      done: todayISO(),
      snoozedUntil: null
    };
    saveReminderState(state);
    setActiveReminder(prev => prev?.id === id ? null : prev);
  }, []);
  const snoozeReminder = useCallback((id, minutes = 10) => {
    const state = loadReminderState();
    const until = Date.now() + minutes * 60 * 1000;
    state[id] = {
      ...(state[id] || {}),
      snoozedUntil: until
    };
    saveReminderState(state);
    setActiveReminder(prev => prev?.id === id ? null : prev);
  }, []);
  const requestNotifications = useCallback(async () => {
    if (typeof Notification === "undefined") return false;
    if (Notification.permission === "granted") return true;
    const permission = await Notification.requestPermission();
    return permission === "granted";
  }, []);
  return {
    activeReminder,
    markReminderDone,
    snoozeReminder,
    requestNotifications
  };
}
const pad = n => String(n).padStart(2, "0");
const ymd = d => [d.getFullYear(), pad(d.getMonth() + 1), pad(d.getDate())].join("-");
const todayISO = () => ymd(new Date());
const local = d => new Date(d + "T12:00:00");
const validDate = d => DATE_KEY_REGEX.test(d) && ymd(local(d)) === d && d >= "1000-01-01";
const shift = (d, n) => {
  const x = local(d);
  x.setDate(x.getDate() + n);
  return ymd(x);
};
const week = d => shift(d, -local(d).getDay());
const fmt = (d, opts = {
  day: "numeric",
  month: "short",
  year: "numeric"
}) => local(d).toLocaleDateString("en-GB", opts);
const periods = ["morning", "midday", "evening"];
const seasonNames = ["Ordinary", "Busy", "Rest", "Retreat", "Penitential", "Festal"];
const frequencies = ["Daily", "Weekly", "Monthly", "Occasional", "Seasonal"];
const practices = {
  morning: {
    consecration: "Morning consecration",
    angelus: "Angelus",
    benedictus: "Benedictus",
    breathMinutes: "Breath meditation (min)",
    jesusPrayerCount: "Jesus Prayer"
  },
  midday: {
    stillness: "Stillness pause",
    angelus: "Angelus",
    bodyBlessing: "Body blessing"
  },
  evening: {
    examen: "Examen",
    angelus: "Angelus",
    magnificat: "Magnificat",
    rosaryDecades: "Rosary decades",
    actOfContrition: "Act of Contrition",
    gratitudePrayer: "Gratitude prayer"
  },
  weekly: WEEKLY_ANCHOR_LABELS,
  temptations: {
    urgesNoted: "Urges noted",
    lapses: "Lapses",
    victories: "Victories"
  }
};
const defaults = {
  ...DEFAULT_PREFERENCES,
  gentle: true,
  sensitive: false,
  hidden: [],
  season: "Ordinary",
  theme: "system",
  compact: false,
  precepts: false,
  chime: false,
  wake: false,
  hideTime: false
};
const hasPractice = d => periods.some(k => Object.values(d[k]).some(Boolean));
const isEntry = d => hasPractice(d) || !!(d.notes.trim() || d.scripture.trim() || d.contextTags.length || d.mood || Object.keys(d.customMetrics).length || Object.values(d.temptations).some(Boolean));
const record = o => o !== null && typeof o === "object" && !Array.isArray(o);
function check(ok, why = "Invalid backup format") {
  if (!ok) throw Error(why);
}
function parseDays(raw) {
  check(record(raw));
  const out = {};
  for (const [date, value] of Object.entries(raw)) {
    check(validDate(date) && record(value) && (!value.date || date === value.date), "Invalid date or record");
    const shape = blankDay(date);
    check(Object.keys(value).some(k => k !== "date" && Object.hasOwn(shape, k)), "Empty record");
    for (const [k, x] of Object.entries(value)) {
      check(Object.hasOwn(shape, k), "Unknown daily field");
      if (k === "contextTags") check(Array.isArray(x) && x.every(t => typeof t === "string"));else if (record(shape[k])) {
        check(record(x));
        for (const [field, n] of Object.entries(x)) {
          if (k === "customMetrics") check(Number.isFinite(n) && !(field in Object.prototype));else check(Object.hasOwn(shape[k], field) && typeof n === typeof shape[k][field] && (typeof n === "boolean" || Number.isFinite(n) && n >= 0));
        }
      } else check(typeof x === "string");
    }
    out[date] = normalizeDay({
      ...value,
      date
    });
  }
  return out;
}
function parsePrefs(raw) {
  check(record(raw));
  const p = {
    ...defaults,
    ...raw
  };
  for (const g of periods) if (p.reminders?.[g]?.time === "") p.reminders[g] = {
    ...DEFAULT_REMINDERS[g],
    enabled: false
  };
  for (const k of Object.keys(defaults)) check(typeof p[k] === typeof defaults[k]);
  check(Array.isArray(p.hidden) && p.hidden.every(x => typeof x === "string") && Array.isArray(p.customMetrics) && seasonNames.includes(p.season) && ["system", "dark", "light"].includes(p.theme));
  check(typeof p.spotlightIndex === "number" && Number.isInteger(p.spotlightIndex) && p.spotlightIndex >= 0);
  check(record(p.reminders));
  for (const r of Object.values(p.reminders)) check(record(r) && typeof r.enabled === "boolean" && /^([01]\d|2[0-3]):[0-5]\d$/.test(r.time) && (!r.label || typeof r.label === "string"));
  const ids = new Set();
  for (const m of p.customMetrics) {
    check(record(m) && typeof m.id === "string" && m.id && !(m.id in Object.prototype) && !ids.has(m.id) && typeof m.name === "string" && (!m.unit || typeof m.unit === "string") && (!m.frequency || frequencies.includes(m.frequency)) && (!m.season || seasonNames.includes(m.season)));
    ids.add(m.id);
  }
  return {
    ...p,
    reminders: sanitizeReminders(p.reminders)
  };
}
function readBackup(raw) {
  check(record(raw));
  const wrapped = Object.hasOwn(raw, "data");
  if (wrapped) check([undefined, 1, 2, 3].includes(raw.version), "Unsupported version");
  const data = parseDays(wrapped ? raw.data : raw);
  check(Object.keys(data).length || wrapped && raw.preferences, "No records");
  return {
    data,
    prefs: wrapped && raw.preferences ? parsePrefs(raw.preferences) : null
  };
}
function download(value, ext = "json") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ext === "json" ? JSON.stringify(value) : value], {
    type: ext === "csv" ? "text/csv" : ext === "txt" ? "text/plain" : "application/json"
  }));
  a.download = "regula-" + todayISO() + "." + ext;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
function csv(data, metrics) {
  const groups = Object.keys(practices);
  const rows = [["Date", "Notes", "Scripture", "Mood", "Tags", ...groups.flatMap(g => Object.keys(practices[g]).map(k => g + "." + k)), ...metrics.map(m => m.name)]];
  for (const d of Object.values(data).sort((a, b) => a.date.localeCompare(b.date))) rows.push([d.date, d.notes, d.scripture, d.mood, d.contextTags.join(", "), ...groups.flatMap(g => Object.keys(practices[g]).map(k => d[g][k])), ...metrics.map(m => d.customMetrics[m.id] ?? "")]);
  return rows.map(row => row.map(v => '"' + (typeof v === "string" && /^\s*[=+@-]/.test(v) ? "'" : "") + String(v).replaceAll('"', '""') + '"').join(",")).join("\r\n");
}
function initial() {
  let raw, settings;
  try {
    raw = localStorage.getItem(STORE_KEY);
    settings = localStorage.getItem(PREFS_KEY);
    const parsed = JSON.parse(settings ?? "{}");
    check(record(parsed));
    const theme = localStorage.getItem(THEME_KEY) || "system";
    return {
      raw,
      settings,
      data: parseDays(JSON.parse(raw ?? "{}")),
      prefs: parsePrefs({
        theme,
        ...parsed
      })
    };
  } catch {
    return {
      failed: true,
      raw,
      settings
    };
  }
}
function useStore(start) {
  const [state, set] = useState(start);
  const [error, warn] = useState("");
  useEffect(() => {
    function stale(event) {
      if ([null, STORE_KEY, PREFS_KEY].includes(event.key)) warn("Storage changed in another tab. Reload to see the latest version. Export any edits you need to keep first.");
    }
    window.addEventListener("storage", stale);
    return () => window.removeEventListener("storage", stale);
  }, []);
  const previous = useRef(start);
  const saved = useRef([start.raw, start.settings]);
  const backup = () => download({
    version: 3,
    exportedAt: new Date().toISOString(),
    data: state.data,
    preferences: state.prefs
  });
  function commit(data, prefs) {
    const keys = [STORE_KEY, PREFS_KEY];
    const next = [!error && data === state.data ? saved.current[0] : JSON.stringify(data), !error && prefs === state.prefs ? saved.current[1] : JSON.stringify(prefs)];
    previous.current = state;
    set({
      data,
      prefs
    });
    try {
      check(keys.every((k, i) => localStorage.getItem(k) === saved.current[i]));
      let wrote = false;
      try {
        if (next[0] !== saved.current[0]) {
          localStorage.setItem(keys[0], next[0]);
          wrote = true;
        }
        if (next[1] !== saved.current[1]) localStorage.setItem(keys[1], next[1]);
      } catch (e) {
        if (wrote) {
          if (saved.current[0] === null) localStorage.removeItem(keys[0]);else localStorage.setItem(keys[0], saved.current[0]);
        }
        throw e;
      }
      saved.current = next;
      warn("");
      return true;
    } catch {
      warn("Changes are only in this tab. Storage may be full or another tab has changed Regula. Download a rescue copy before reloading.");
    }
  }
  useEffect(() => {
    if (!error) return;
    function stop(e) {
      e.preventDefault();
      e.returnValue = true;
    }
    window.addEventListener("beforeunload", stop);
    return () => window.removeEventListener("beforeunload", stop);
  }, [error]);
  return {
    ...state,
    error,
    backup,
    commit,
    change: patch => commit(state.data, {
      ...state.prefs,
      ...patch
    }),
    write: data => commit(data, state.prefs),
    undo: () => commit(previous.current.data, previous.current.prefs),
    canUndo: state !== start
  };
}
const TIMER_KEY = "regula_session";
const secondsAt = (s, now) => Math.floor(Math.max(0, s.elapsed + (s.start ? now - s.start : 0)) / 1000);
function usePrayer(prefs) {
  const [session, setSession] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem(TIMER_KEY));
    } catch {
      return null;
    }
  });
  const [now, tick] = useState(Date.now);
  const [awake, setAwake] = useState(false);
  const [failed, fail] = useState(false);
  const running = !!session?.start;
  const seconds = session ? secondsAt(session, now) : 0;
  const ended = !!session?.target && seconds >= session.target;
  function save(s) {
    tick(Date.now());
    setSession(s);
    try {
      if (s) sessionStorage.setItem(TIMER_KEY, JSON.stringify(s));else sessionStorage.removeItem(TIMER_KEY);
      fail(false);
    } catch {
      fail(true);
    }
  }
  useEffect(() => {
    if (!running) return;
    const update = () => tick(Date.now());
    const id = setInterval(update, 500);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", update);
    };
  }, [running]);
  useEffect(() => {
    if (!running || !prefs.wake) return;
    let disposed = false,
      lock;
    async function request() {
      if (document.hidden) return;
      try {
        const result = await navigator.wakeLock.request("screen");
        if (disposed) {
          result.release();
          return;
        }
        lock = result;
        setAwake(true);
        result.addEventListener("release", () => {
          if (!disposed) setAwake(false);
        });
      } catch {
        setAwake(false);
      }
    }
    request();
    document.addEventListener("visibilitychange", request);
    return () => {
      disposed = true;
      lock?.release();
      setAwake(false);
      document.removeEventListener("visibilitychange", request);
    };
  }, [running, prefs.wake]);
  useEffect(() => {
    if (ended && running) {
      save({
        ...session,
        start: 0,
        elapsed: session.target * 1000
      });
      if (prefs.chime) playChime();
    }
  }, [ended, running]);
  return {
    session,
    running,
    ended,
    seconds,
    awake,
    failed,
    save
  };
}
function Companion({
  href,
  children
}) {
  return React.createElement("a", {
    className: "companion",
    href: href,
    target: "_blank",
    rel: "noopener noreferrer"
  }, children, React.createElement("span", {
    "aria-hidden": "true"
  }, " \u2197\uFE0E"), React.createElement("span", {
    className: "visuallyHidden"
  }, " (opens in a new tab)"));
}
function Prayer({
  ctx,
  timer
}) {
  const {
    date,
    prefs: p,
    change,
    day,
    field,
    data,
    write
  } = ctx;
  const {
    session: s,
    running,
    ended,
    seconds,
    awake,
    save
  } = timer;
  const [minutes, setMinutes] = useState(0);
  const [note, setNote] = useState("");
  const [focus, focusOn] = useState(!!s);
  const [guide, setGuide] = useState(0);
  const [silent, setSilent] = useState(!!s?.silent);
  const mystery = getRosaryMysteryForDate(date);
  const seed = getScriptureSeedSuggestion(date);
  const cat = getCatechismSuggestion(date);
  const spot = PRACTICE_SPOTLIGHTS[p.spotlightIndex % PRACTICE_SPOTLIGHTS.length];
  const remaining = s?.target ? Math.max(0, s.target - seconds) : seconds;
  const elapsed = s?.target ? Math.min(seconds, s.target) : seconds;
  const logging = Math.floor(elapsed / 60);
  const heading = useRef();
  function start() {
    if (p.chime) playChime();
    setNote("");
    save({
      date,
      start: Date.now(),
      elapsed: 0,
      target: 60 * minutes,
      silent
    });
    focusOn(true);
    heading.current?.focus();
  }
  function finish(log) {
    if (log) {
      const d = data[s.date] || blankDay(s.date);
      write({
        ...data,
        [s.date]: {
          ...d,
          morning: {
            ...d.morning,
            breathMinutes: d.morning.breathMinutes + logging
          }
        }
      });
    }
    if (p.chime && !ended) playChime();
    save(null);
    focusOn(false);
    setNote(log ? "Added " + logging + " min to " + fmt(s.date) + "." : "Session closed without recording.");
    heading.current?.focus();
  }
  const tips = [JESUS_PRAYER_TOOLTIP, BREATHE_MEDITATION_TOOLTIP, STILLNESS_PAUSE_TOOLTIP, BODY_BLESSING_TOOLTIP, GRATITUDE_PRAYER_TOOLTIP];
  return React.createElement("div", {
    className: "columns"
  }, React.createElement("section", {
    className: "panel timer " + (s && focus ? "still" : "")
  }, React.createElement("h2", {
    tabIndex: "-1",
    ref: heading
  }, "Quiet prayer"), React.createElement("p", {
    role: "status"
  }, s ? (ended ? "Time complete" : running ? "In prayer" : "Paused") + " · " + fmt(s.date) : note), !s ? React.createElement(React.Fragment, null, React.createElement("p", null, "Rest in silence with Christ."), React.createElement("label", null, "Duration", React.createElement("select", {
    value: minutes,
    onChange: e => setMinutes(+e.target.value)
  }, React.createElement("option", {
    value: "0"
  }, "Open ended"), [1, 3, 5, 10, 15, 20, 30, 45, 60].map(n => React.createElement("option", {
    key: n,
    value: n
  }, n, " minutes")))), React.createElement(Toggle, {
    label: "Pray without a record",
    value: silent,
    set: setSilent
  }), React.createElement(Toggle, {
    label: "Opening and closing chimes",
    value: p.chime,
    set: chime => change({
      chime
    })
  }), React.createElement(Toggle, {
    label: "Keep screen awake",
    value: p.wake,
    set: wake => change({
      wake
    })
  })) : null, React.createElement(Toggle, {
    label: "Hide clock",
    value: p.hideTime,
    set: hideTime => change({
      hideTime
    })
  }), !s ? React.createElement("button", {
    className: "primary wide",
    onClick: start
  }, "Begin prayer") : React.createElement(React.Fragment, null, React.createElement("div", {
    className: "clock",
    "aria-live": "off"
  }, p.hideTime ? React.createElement("img", {
    src: "assets/mark.svg",
    alt: ""
  }) : pad(Math.floor(remaining / 60)) + ":" + pad(remaining % 60)), timer.failed && React.createElement("p", {
    role: "alert"
  }, "Session will be lost on reload."), p.wake && running && React.createElement("small", null, awake ? "Screen awake" : "Screen may lock"), React.createElement("div", {
    className: "actions"
  }, !ended && React.createElement("button", {
    className: "primary",
    onClick: () => save(running ? {
      ...s,
      elapsed: s.elapsed + Date.now() - s.start,
      start: 0
    } : {
      ...s,
      start: Date.now()
    })
  }, running ? "Pause" : "Resume"), React.createElement("button", {
    onClick: () => finish(false)
  }, s.silent ? "Finish" : "Finish without logging"), !s.silent && logging > 0 && React.createElement("button", {
    className: "primary",
    onClick: () => finish(true)
  }, "Log ", logging, " min & finish"), React.createElement("button", {
    onClick: () => focusOn(!focus)
  }, focus ? "Show prayer aids" : "Quiet view")), !s.silent && !logging && React.createElement("small", null, "Logging is available after one full minute."))), (!s || !focus) && React.createElement(React.Fragment, null, React.createElement("section", {
    className: "panel"
  }, React.createElement("h2", null, "Prayer aids"), React.createElement("p", null, tips[guide]), React.createElement("button", {
    onClick: () => setGuide((guide + 1) % tips.length)
  }, "Next prayer aid"), React.createElement(Counter, {
    label: "Jesus Prayer",
    value: day.morning.jesusPrayerCount,
    set: v => field("morning", "jesusPrayerCount", v)
  }), React.createElement("h2", null, mystery.title), React.createElement("p", null, mystery.meditation), React.createElement("ol", null, mystery.decades.map(x => React.createElement("li", {
    key: x
  }, x))), React.createElement(Companion, {
    href: mystery.chant
  }, "Chanted Rosary \xB7 ", mystery.title), React.createElement(Counter, {
    label: "Rosary decades",
    value: day.evening.rosaryDecades,
    set: v => field("evening", "rosaryDecades", v)
  })), React.createElement("section", {
    className: "panel"
  }, React.createElement("h2", null, "Scripture seed"), React.createElement("a", {
    href: seed.url,
    target: "_blank",
    rel: "noreferrer"
  }, seed.reference, " \u2197\uFE0E"), React.createElement("p", null, "Reflection \xB7 ", seed.focus), React.createElement("details", null, React.createElement("summary", null, "Lectio divina"), LECTIO_PROMPTS.map(x => React.createElement("p", {
    key: x
  }, x))), React.createElement(Companion, {
    href: companions.scripture
  }, "Explore Scripture in Empyreum"), React.createElement(Companion, {
    href: companions.psalter
  }, "Pray the Kathisma Psalter"), React.createElement("h3", null, "Catechism \xB7 editorial reflection"), React.createElement("strong", null, cat.title), React.createElement("p", null, cat.summary), React.createElement(Companion, {
    href: companions.catechesis
  }, "Explore the faith with CORE"), React.createElement("small", null, "Personal reading suggestions. External readings require a connection.")), React.createElement("section", {
    className: "panel"
  }, React.createElement("h2", null, spot.title), React.createElement("p", null, spot.body), React.createElement("button", {
    onClick: () => change({
      spotlightIndex: (p.spotlightIndex + 1) % PRACTICE_SPOTLIGHTS.length
    })
  }, "Another practice"), React.createElement("h3", null, "Prayer links"), Object.entries({
    Angelus: companions.angelus,
    "Consecration · 33-day preparation": companions.consecration,
    "Act of Marian consecration": MARIAN_CONSECRATION_URL,
    Benedictus: BENEDICTUS_PRAYER_URL,
    Magnificat: MAGNIFICAT_PRAYER_URL,
    "Act of Contrition": ACT_OF_CONTRITION_URL
  }).map(([name, url]) => React.createElement(Companion, {
    key: name,
    href: url
  }, name)))));
}
const precepts = [{
  name: "Attention",
  question: "Where was I truly present today?"
}, {
  name: "Non-attachment",
  question: "What was I willing to release?"
}, {
  name: "Discipline",
  question: "What small act of faithfulness did I undertake?"
}, {
  name: "Humility",
  question: "Where did I allow myself to receive?"
}, {
  name: "Hospitality",
  question: "Whom did I make room for?"
}, {
  name: "Joy",
  question: "Where did I encounter unexpected delight?"
}, {
  name: "Love",
  question: "How did I give myself for another?"
}];
function visibleEntry(d, p) {
  return isEntry(p.sensitive ? d : {
    ...d,
    temptations: {}
  });
}
function Journal({
  ctx
}) {
  const {
    data,
    date,
    day,
    patch,
    prefs: p,
    field,
    pick
  } = ctx;
  const [query, search] = useState("");
  const [limit, more] = useState(8);
  const [tag, setTag] = useState("");
  const [prompt, next] = useState(0);
  const [anniversary, only] = useState(false);
  const tags = day.contextTags;
  const precept = precepts[local(date).getDay()];
  function toggle(t) {
    if (t) patch({
      contextTags: tags.includes(t) ? tags.filter(x => x !== t) : [...tags, t]
    });
  }
  const matches = Object.values(data).filter(d => visibleEntry(d, p) && (!anniversary || d.date.slice(5) === date.slice(5)) && [d.date, d.notes, d.scripture, d.mood, ...d.contextTags].join(" ").toLowerCase().includes(query.trim().toLowerCase())).sort((a, b) => b.date.localeCompare(a.date));
  return React.createElement("div", {
    className: "columns"
  }, React.createElement("section", {
    className: "panel"
  }, React.createElement("h2", null, "Reflection"), p.precepts && (!p.showGuidedPrompts || prompt === 0) && React.createElement("div", {
    "aria-live": "polite"
  }, React.createElement("p", {
    className: "eyebrow"
  }, "Via Felicitatis \xB7 ", precept.name), React.createElement("p", {
    className: "reading"
  }, precept.question)), p.showGuidedPrompts && React.createElement(React.Fragment, null, p.precepts && prompt === 0 ? null : React.createElement("p", {
    className: "reading"
  }, JOURNAL_PROMPTS[p.precepts ? prompt - 1 : prompt]), React.createElement("button", {
    onClick: () => next((prompt + 1) % (JOURNAL_PROMPTS.length + Number(p.precepts)))
  }, "Another prompt"), React.createElement("details", null, React.createElement("summary", null, "Examen"), EXAMEN_PROMPTS.map(t => React.createElement("p", {
    key: t
  }, t)))), React.createElement("label", null, "Journal entry", React.createElement("textarea", {
    rows: "6",
    value: day.notes,
    onChange: e => patch({
      notes: e.target.value
    })
  })), React.createElement("label", null, "Scripture notes", React.createElement("textarea", {
    rows: "2",
    value: day.scripture,
    onChange: e => patch({
      scripture: e.target.value
    })
  })), React.createElement("small", null, ctx.error ? "Unsaved. Use Rescue JSON above." : "Autosaved in this browser, unencrypted. Anyone with access to this profile may read it."), React.createElement("label", null, "Mood", React.createElement("select", {
    value: day.mood,
    onChange: e => patch({
      mood: e.target.value
    })
  }, React.createElement("option", {
    value: ""
  }, "Unrecorded"), MOOD_OPTIONS.map(m => React.createElement("option", {
    key: m.value,
    value: m.value
  }, m.label)))), React.createElement("h3", null, "Tags"), React.createElement("div", {
    className: "actions"
  }, [...new Set([...tags, ...TAG_SUGGESTIONS])].map(t => React.createElement("button", {
    key: t,
    "aria-pressed": tags.includes(t),
    onClick: () => toggle(t)
  }, t))), React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      if (!tags.includes(tag.trim())) toggle(tag.trim());
      setTag("");
    }
  }, React.createElement("label", null, "New tag", React.createElement("input", {
    value: tag,
    onChange: e => setTag(e.target.value)
  })), React.createElement("button", null, "Add tag")), React.createElement("details", null, React.createElement("summary", null, "Prepare for spiritual direction"), React.createElement("p", null, "Save a private text copy of this date\u2019s journal and Scripture notes only. The file is unencrypted."), React.createElement("button", {
    disabled: !day.notes && !day.scripture,
    onClick: () => download([fmt(date), day.notes, day.scripture].join("\n\n"), "txt")
  }, "Save selected notes")), p.sensitive && React.createElement("details", null, React.createElement("summary", null, "Temptation tracker"), Object.entries(practices.temptations).map(([k, name]) => React.createElement(Counter, {
    key: k,
    label: name,
    value: day.temptations[k],
    set: n => field("temptations", k, n)
  })))), React.createElement("section", {
    className: "panel"
  }, React.createElement("h2", null, "Earlier entries"), React.createElement("label", null, "Search dates, words, tags or moods", React.createElement("input", {
    type: "search",
    value: query,
    onChange: e => {
      search(e.target.value);
      more(8);
    }
  })), React.createElement(Toggle, {
    label: "On this day across years",
    value: anniversary,
    set: only
  }), React.createElement("p", {
    role: "status"
  }, matches.length, " ", matches.length === 1 ? "entry" : "entries"), matches.slice(0, limit).map(d => React.createElement("button", {
    className: "entry",
    key: d.date,
    onClick: () => pick(d.date, "Journal")
  }, React.createElement("strong", null, fmt(d.date), " \xB7 ", d.date === date ? "Selected" : "Open"), React.createElement("span", null, (d.notes || d.scripture || d.mood || d.contextTags.join(", ") || "Practice record").slice(0, 100)))), matches.length > limit && React.createElement("button", {
    onClick: () => more(limit + 12)
  }, "Show more")));
}
function Calendar({
  ctx
}) {
  const {
    date,
    data,
    pick,
    prefs
  } = ctx;
  const [month, set] = useState(date.slice(0, 7) + "-01");
  useEffect(() => set(date.slice(0, 7) + "-01"), [date]);
  const offset = local(month).getDay(),
    end = local(month);
  end.setMonth(end.getMonth() + 1);
  end.setDate(0);
  return React.createElement("section", {
    className: "panel"
  }, React.createElement("div", {
    className: "between"
  }, React.createElement("button", {
    "aria-label": "Previous month",
    disabled: month === "1000-01-01",
    onClick: () => set(shift(month, -1).slice(0, 7) + "-01")
  }, "\u2039"), React.createElement("h2", {
    "aria-live": "polite"
  }, fmt(month, {
    month: "long",
    year: "numeric"
  })), React.createElement("button", {
    "aria-label": "Next month",
    disabled: month === "9999-12-01",
    onClick: () => set(shift(ymd(end), 1))
  }, "\u203A")), React.createElement("div", {
    className: "calendar"
  }, Array.from("SMTWTFS").map((l, i) => React.createElement("span", {
    key: i
  }, l)), Array.from({
    length: end.getDate()
  }, (_, i) => {
    const d = shift(month, i),
      logged = data[d] && visibleEntry(data[d], prefs);
    return React.createElement("button", {
      key: d,
      style: i ? {} : {
        gridColumnStart: offset + 1
      },
      "aria-label": fmt(d) + (logged ? ", entry" : ", unrecorded"),
      "aria-pressed": d === date,
      className: logged ? "dot" : "",
      onClick: () => pick(d, "Today")
    }, i + 1);
  })), React.createElement("small", null, "Dots mark daily entries. Choose a date to open its practices. Weekly anchors are shown separately."));
}
function Trends({
  ctx
}) {
  const {
    date,
    data,
    prefs: p
  } = ctx;
  const [metric, select] = useState("morning.breathMinutes");
  const [weekly, set] = useState(false);
  const options = [...periods, "customMetrics"].flatMap(g => Object.entries(g === "customMetrics" ? Object.fromEntries(p.customMetrics.map(m => [m.id, m.name + (m.unit ? " (" + m.unit + ")" : "")])) : practices[g]).map(([k, label]) => ({
    id: g + "." + k,
    label: (g === "customMetrics" ? "Personal" : g) + " · " + label,
    get: d => d[g][k]
  })));
  const active = options.find(m => m.id === metric) || options[0];
  const records = Object.values(data);
  const total = records.reduce((n, d) => n + Number(active.get(d) || 0), 0);
  const points = Array.from({
    length: 7
  }, (_, i) => {
    const start = shift(weekly ? week(date) : date, (i - 6) * (weekly ? 7 : 1));
    const values = Array.from({
      length: weekly ? 7 : 1
    }, (_, j) => data[shift(start, j)]).filter(d => d && hasPracticeOrMetric(d, active));
    return {
      start,
      value: values.length ? values.reduce((sum, d) => sum + Number(active.get(d)), 0) : null
    };
  });
  function hasPracticeOrMetric(d, m) {
    return m.get(d) !== undefined && m.get(d) !== false && m.get(d) !== 0 || m.id.startsWith("customMetrics.") && m.get(d) === 0;
  }
  const max = Math.max(1, ...points.map(x => Math.abs(x.value)));
  const mood = MOOD_OPTIONS.map(m => [m.label, records.filter(d => d.mood === m.value).length]).filter(x => x[1]);
  const tagCounts = new Map();
  for (const d of records) for (const t of d.contextTags) tagCounts.set(t, (tagCounts.get(t) || 0) + 1);
  const anchors = WEEKLY_ANCHORS.map(a => [a.label, new Set(records.filter(d => d.weekly[a.key]).map(d => week(d.date))).size]).filter(x => x[1]);
  return React.createElement("section", {
    className: "panel"
  }, React.createElement("h2", null, "Practice history"), React.createElement("label", null, "Practice", React.createElement("select", {
    value: active.id,
    onChange: e => select(e.target.value)
  }, options.map(m => React.createElement("option", {
    value: m.id,
    key: m.id
  }, m.label)))), React.createElement(Toggle, {
    label: "Group by week from Sunday",
    value: weekly,
    set: set
  }), React.createElement("p", null, "Seven ", weekly ? "weeks" : "days", " through the selected", " ", weekly ? "week" : "day", ". A dash means unrecorded."), points.map(x => React.createElement("div", {
    className: "bar",
    key: x.start
  }, React.createElement("span", null, fmt(x.start, {
    day: "numeric",
    month: "short"
  })), React.createElement("i", {
    style: {
      width: 100 * Math.abs(x.value) / max + "%"
    }
  }), React.createElement("strong", null, x.value === null ? "—" : +x.value.toFixed(3)))), React.createElement("p", null, "All dates \xB7 ", +total.toFixed(3), " recorded"), [[anchors, "Weekly anchors · distinct weeks"], [mood, "Moods · all dates"], [[...tagCounts].sort((a, b) => b[1] - a[1]).slice(0, 10), "Frequent tags"]].map(([list, title]) => list.length ? React.createElement("details", {
    key: title
  }, React.createElement("summary", null, title), list.map(([label, n]) => React.createElement("p", {
    key: label
  }, label, " \xB7 ", n))) : null));
}
function Rhythms({
  ctx
}) {
  return React.createElement("div", {
    className: "columns"
  }, React.createElement(Calendar, {
    ctx: ctx
  }), ctx.prefs.gentle ? React.createElement("section", {
    className: "panel"
  }, React.createElement("h2", null, "Gentle mode"), React.createElement("p", null, "Comparisons are hidden. Your entries are still here."), React.createElement("button", {
    onClick: () => ctx.change({
      gentle: false
    })
  }, "Show practice history")) : React.createElement(Trends, {
    ctx: ctx
  }));
}
function Backup({
  ctx
}) {
  const {
    prefs,
    data,
    backup,
    commit,
    error
  } = ctx;
  const [file, preview] = useState(null),
    [message, say] = useState("");
  const [replace, overwrite] = useState(false),
    [settings, restore] = useState(false);
  async function load(e) {
    const f = e.target.files[0];
    e.target.value = "";
    preview(null);
    say("");
    overwrite(false);
    restore(false);
    if (!f) return;
    try {
      check(f.size <= 32 * 1024 * 1024);
      const contents = readBackup(JSON.parse(await f.text()));
      preview(contents);
    } catch {
      say("Cannot read this Regula backup. Check its format, dates, fields and size (32 MB maximum). Nothing imported.");
    }
  }
  const conflicts = file ? Object.keys(file.data).filter(d => data[d]) : [];
  function apply() {
    const incoming = {
      ...file.data
    };
    if (!replace) for (const d of conflicts) delete incoming[d];
    const count = Object.keys(incoming).length;
    const persisted = commit({
      ...data,
      ...incoming
    }, settings ? file.prefs : prefs);
    say(!persisted ? "Import is only in memory. Download a rescue copy before reloading." : count + " dates imported. Undo is available until the next edit.");
    preview(null);
  }
  function clear() {
    if (!confirm("Remove all Regula records, settings and the current prayer session from this browser? Save a private JSON backup first.")) return;
    if (prompt("Type ERASE to confirm permanent removal.") !== "ERASE") return;
    try {
      for (const k of [STORE_KEY, PREFS_KEY, THEME_KEY, REMINDER_STATE_KEY]) localStorage.removeItem(k);
      sessionStorage.removeItem(TIMER_KEY);
      location.reload();
    } catch {
      say("Removal incomplete. Check browser storage.");
    }
  }
  return React.createElement("section", {
    className: "panel",
    id: "backup"
  }, React.createElement("h2", null, "Privacy & backups"), React.createElement("p", null, "Records stay in this browser. They are unencrypted and accessible to anyone using this profile and to scripts sharing this site origin. Clearing browser data can erase them."), React.createElement("p", null, "Keep downloads private. Both include sensitive entries even when hidden. JSON restores records and settings. CSV is a spreadsheet copy only."), React.createElement("div", {
    className: "actions"
  }, React.createElement("button", {
    className: "primary",
    onClick: backup
  }, "Export JSON"), React.createElement("button", {
    onClick: () => download(csv(data, prefs.customMetrics), "csv")
  }, "Export CSV")), React.createElement("label", null, "Import JSON", React.createElement("input", {
    type: "file",
    accept: ".json,application/json",
    onChange: load
  })), file && React.createElement("div", null, React.createElement("h3", null, "Review import"), React.createElement("p", null, Object.keys(file.data).length, " dates \xB7 ", conflicts.length, " already here."), conflicts.length > 0 && React.createElement(React.Fragment, null, React.createElement("details", null, React.createElement("summary", null, "Matching dates"), conflicts.join(", ")), React.createElement(Toggle, {
    label: "Replace entire matching days, including notes",
    value: replace,
    set: overwrite
  })), file.prefs && React.createElement(Toggle, {
    label: "Restore settings and personal practice names (replaces current list)",
    value: settings,
    set: restore
  }), React.createElement("p", null, "Export a copy first. Keep existing days by leaving replacement off. Custom records need their matching practice names to appear."), React.createElement("div", {
    className: "actions"
  }, React.createElement("button", {
    onClick: () => preview(null)
  }, "Cancel"), React.createElement("button", {
    className: "primary",
    disabled: !!error,
    onClick: apply
  }, "Confirm import"))), React.createElement("p", {
    role: "status"
  }, message), React.createElement("details", null, React.createElement("summary", null, "Remove local data"), React.createElement("p", null, "This removes Regula records on this origin. Backups and other open tabs may retain copies."), React.createElement("button", {
    onClick: clear
  }, "Erase Regula data")));
}
function Personal({
  ctx
}) {
  const {
    prefs: p,
    change
  } = ctx;
  const [name, set] = useState(""),
    [unit, units] = useState(""),
    [freq, frequency] = useState("Daily");
  const [season, choose] = useState(p.season);
  function add(e) {
    e.preventDefault();
    if (!name.trim()) return;
    change({
      customMetrics: [...p.customMetrics, {
        name: name.trim(),
        id: randomId(),
        unit: unit.trim(),
        frequency: freq,
        season
      }]
    });
    set("");
    units("");
  }
  return React.createElement("section", {
    className: "panel"
  }, React.createElement("h2", null, "Personal practices"), React.createElement("p", null, "Weekly and monthly practices stay visible until you log them. Occasional practices stay folded. Pausing or archiving keeps past records."), p.customMetrics.map(m => {
    const edit = patch => change({
      customMetrics: p.customMetrics.map(x => x.id === m.id ? {
        ...x,
        ...patch
      } : x)
    });
    return React.createElement("details", {
      key: m.id
    }, React.createElement("summary", null, m.name, " \xB7", " ", m.archived ? "Archived" : m.paused ? "Paused" : m.frequency || "Daily"), React.createElement("label", null, "Name", React.createElement("input", {
      value: m.name,
      onChange: e => edit({
        name: e.target.value
      })
    })), React.createElement("label", null, "Unit", React.createElement("input", {
      value: m.unit || "",
      onChange: e => edit({
        unit: e.target.value
      })
    })), React.createElement(Select, {
      label: "Schedule",
      list: frequencies,
      value: m.frequency || "Daily",
      set: frequency => edit({
        frequency,
        season: m.season || p.season
      })
    }), m.frequency === "Seasonal" && React.createElement(Select, {
      label: "Show during",
      list: seasonNames,
      value: m.season || p.season,
      set: season => edit({
        season
      })
    }), React.createElement(Toggle, {
      label: "Pause",
      value: !!m.paused,
      set: paused => edit({
        paused
      })
    }), React.createElement(Toggle, {
      label: "Archive",
      value: !!m.archived,
      set: archived => edit({
        archived
      })
    }));
  }), React.createElement("form", {
    onSubmit: add
  }, React.createElement("label", null, "Practice or resolution", React.createElement("input", {
    required: true,
    maxLength: 80,
    value: name,
    onChange: e => set(e.target.value)
  })), React.createElement("label", null, "Unit (optional)", React.createElement("input", {
    maxLength: 30,
    value: unit,
    onChange: e => units(e.target.value)
  })), React.createElement(Select, {
    label: "Frequency",
    list: frequencies,
    value: freq,
    set: frequency
  }), freq === "Seasonal" && React.createElement(Select, {
    label: "Show during",
    list: seasonNames,
    value: season,
    set: choose
  }), React.createElement("button", {
    className: "primary"
  }, "Add practice")));
}
function Rule({
  ctx,
  reminders
}) {
  const {
    prefs: p,
    change
  } = ctx;
  const [notice, say] = useState("");
  return React.createElement("div", {
    className: "columns"
  }, React.createElement("section", {
    className: "panel"
  }, React.createElement("h2", null, "My rule of life"), React.createElement("p", null, "Choose what helps you today. You can change any of these choices without losing past entries."), React.createElement(Select, {
    label: "Season of life",
    list: seasonNames,
    value: p.season,
    set: season => change({
      season
    })
  }), React.createElement("p", null, "Seasons bring your matching personal practices into view."), React.createElement(Select, {
    label: "Appearance",
    list: ["system", "light", "dark"],
    value: p.theme,
    set: theme => change({
      theme
    })
  }), React.createElement(Toggle, {
    label: "Gentle mode \xB7 hide comparisons",
    value: p.gentle,
    set: gentle => change({
      gentle
    })
  }), React.createElement(Toggle, {
    label: "Lighter day \xB7 show one practice",
    value: p.compact,
    set: compact => change({
      compact
    })
  }), React.createElement(Toggle, {
    label: "Guided journal prompts",
    value: p.showGuidedPrompts,
    set: showGuidedPrompts => change({
      showGuidedPrompts
    })
  }), React.createElement(Toggle, {
    label: "Via Felicitatis \xB7 daily precept and reflection",
    value: p.precepts,
    set: precepts => change({
      precepts
    })
  }), React.createElement(Toggle, {
    label: "Temptation tracker in Journal",
    value: p.sensitive,
    set: sensitive => change({
      sensitive
    })
  }), React.createElement("h3", null, "Visible practices"), [...periods, "weekly"].map(g => React.createElement("details", {
    key: g
  }, React.createElement("summary", null, cap(g)), Object.entries(practices[g]).map(([k, label]) => {
    const id = g + "." + k;
    return React.createElement(Toggle, {
      key: k,
      label: label,
      value: !p.hidden.includes(id),
      set: v => change({
        hidden: v ? p.hidden.filter(x => x !== id) : [...p.hidden, id]
      })
    });
  })))), React.createElement(Backup, {
    ctx: ctx
  }), React.createElement(Personal, {
    ctx: ctx
  }), React.createElement("section", {
    className: "panel"
  }, React.createElement("h2", null, "Reminders"), React.createElement("p", null, "Local reminders work while Regula is open and active. They may be delayed in the background."), periods.map(g => {
    const r = p.reminders[g],
      edit = x => change({
        reminders: {
          ...p.reminders,
          [g]: {
            ...r,
            ...x
          }
        }
      });
    return React.createElement("div", {
      key: g
    }, React.createElement(Toggle, {
      label: r.label || cap(g),
      value: r.enabled,
      set: enabled => edit({
        enabled
      })
    }), r.enabled && React.createElement("label", null, cap(g), " time", React.createElement("input", {
      type: "time",
      required: true,
      value: r.time,
      onChange: e => e.target.value && edit({
        time: e.target.value
      })
    })));
  }), React.createElement("button", {
    onClick: async () => {
      if (p.allowNotifications) {
        change({
          allowNotifications: false
        });
        say("");
        return;
      }
      try {
        if (await reminders.requestNotifications()) {
          change({
            allowNotifications: true
          });
          say("");
          return;
        }
      } catch {}
      say("Browser alerts unavailable. In-app reminders still work.");
    }
  }, p.allowNotifications ? "Disable" : "Enable", " device alerts"), React.createElement("p", {
    role: "status"
  }, notice), React.createElement("label", null, "Plan for tomorrow", React.createElement("textarea", {
    value: p.tomorrowPlan,
    onChange: e => change({
      tomorrowPlan: e.target.value
    })
  }))));
}
const cap = s => s[0].toUpperCase() + s.slice(1);
const paths = {
  Today: "M3 20h18M5 15a7 7 0 0 1 14 0M2 15h20M12 2v2M3 6l2 2M21 6l-2 2",
  Pray: "M5 21V10Q5 5 12 2Q19 5 19 10V21ZM12 8v9M9 11h6",
  Journal: "M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21",
  Rhythms: "M3 6h18v15H3ZM7 3v5M17 3v5M3 11h18M8 16h1M14 16h1",
  Rule: "M3 6h6M13 6h8M3 12h11M18 12h3M3 18h3M10 18h11M9 4v4h4V4ZM14 10v4h4v-4ZM6 16v4h4v-4Z"
};
function Icon({
  name
}) {
  return React.createElement("svg", {
    width: "23",
    height: "23",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.65",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, React.createElement("path", {
    d: paths[name]
  }));
}
function Toggle({
  label,
  value,
  set
}) {
  return React.createElement("label", {
    className: "toggle"
  }, React.createElement("span", null, label), React.createElement("input", {
    type: "checkbox",
    checked: value,
    onChange: e => set(e.target.checked)
  }));
}
function Select({
  label,
  value,
  set,
  list
}) {
  return React.createElement("label", null, label, React.createElement("select", {
    value: value,
    onChange: e => set(e.target.value)
  }, list.map(x => React.createElement("option", {
    key: x,
    value: x
  }, cap(x)))));
}
function Counter({
  label,
  value,
  set
}) {
  return React.createElement("div", {
    className: "counter"
  }, React.createElement("span", null, label), React.createElement("div", null, React.createElement("button", {
    disabled: !value,
    "aria-label": "Decrease " + label,
    onClick: () => set(Math.max(0, value - 1))
  }, "\u2212"), React.createElement("input", {
    type: "number",
    inputMode: "numeric",
    "aria-label": label,
    min: "0",
    max: "9999999",
    value: value,
    onFocus: e => e.target.select(),
    onChange: e => set(clamp(Math.floor(+e.target.value), 0, 9999999))
  }), React.createElement("button", {
    "aria-label": "Increase " + label,
    disabled: value >= 9999999,
    onClick: () => set(value + 1)
  }, "+")));
}
const subtitles = ["Awakening in Christ", "Re-centring on Christ", "Resting in Christ"];
function Today({
  ctx,
  period,
  setPeriod
}) {
  const {
    day,
    date,
    field,
    write,
    prefs: p,
    change,
    data,
    pick
  } = ctx;
  const start = week(date);
  const end = shift(start, 6);
  const weekly = Object.values(data).filter(d => d.date >= start && d.date <= end);
  function toggleWeekly(k, v) {
    if (v) return field("weekly", k, true);
    const next = {
      ...data
    };
    for (const d of weekly) if (d.weekly[k]) next[d.date] = {
      ...d,
      weekly: {
        ...d.weekly,
        [k]: false
      }
    };
    write(next);
  }
  const visible = g => Object.entries(practices[g]).filter(([k]) => !p.hidden.includes(g + "." + k));
  const rows = visible(period);
  const metrics = p.customMetrics.filter(m => !m.archived && !m.paused && (m.frequency !== "Seasonal" || m.season === p.season));
  const seed = getScriptureSeedSuggestion(date);
  return React.createElement("div", {
    className: "columns home"
  }, React.createElement("div", {
    className: "stack"
  }, React.createElement("section", {
    className: "panel daily"
  }, React.createElement("div", {
    className: "segments"
  }, periods.map(g => React.createElement("button", {
    key: g,
    "aria-pressed": period === g,
    onClick: () => setPeriod(g)
  }, cap(g)))), React.createElement("div", {
    className: "between periodHeading"
  }, React.createElement("h2", null, subtitles[periods.indexOf(period)]), React.createElement("button", {
    onClick: () => change({
      compact: !p.compact
    })
  }, p.compact ? "Show full day" : "Lighter day")), !rows.length && React.createElement("p", null, "All practices paused here.", " ", React.createElement("button", {
    onClick: () => pick(date, "Rule")
  }, "Edit rule")), rows.slice(0, p.compact ? 1 : undefined).map(([key, label]) => {
    const Component = typeof day[period][key] === "boolean" ? Toggle : Counter;
    return React.createElement(Component, {
      key: key,
      label: label,
      value: day[period][key],
      set: v => field(period, key, v)
    });
  }), React.createElement("div", {
    className: "actions"
  }, React.createElement("button", {
    className: "primary",
    onClick: () => pick(date, "Pray")
  }, React.createElement(Icon, {
    name: "Pray"
  }), " Begin prayer"), React.createElement("small", null, "Tracking is optional.")), !p.compact && React.createElement("div", {
    className: "companions"
  }, rows.some(([k]) => k === "consecration") && React.createElement(Companion, {
    href: companions.consecration
  }, "33-day Consecration"), rows.some(([k]) => k === "angelus") && React.createElement(Companion, {
    href: companions.angelus
  }, "Pray the Angelus"), rows.some(([k]) => k === "rosaryDecades") && React.createElement(Companion, {
    href: getRosaryMysteryForDate(date).chant
  }, "Chanted Rosary"))), !p.compact && metrics.length > 0 && React.createElement("section", {
    className: "panel"
  }, React.createElement("h2", null, "Personal practices"), metrics.map(m => {
    const folded = m.frequency === "Occasional" || (m.frequency === "Weekly" ? weekly : m.frequency === "Monthly" ? Object.values(data).filter(d => d.date.slice(0, 7) === date.slice(0, 7)) : []).some(d => d.customMetrics[m.id] > 0);
    const row = React.createElement("label", {
      key: m.id
    }, m.name, " ", m.unit && "(" + m.unit + ")", React.createElement("input", {
      type: "number",
      step: "any",
      value: day.customMetrics[m.id] ?? "",
      onChange: e => {
        const copy = {
          ...day.customMetrics
        };
        if (e.target.value === "") delete copy[m.id];else copy[m.id] = Number(e.target.value);
        ctx.patch({
          customMetrics: copy
        });
      }
    }));
    return folded ? React.createElement("details", {
      key: m.id
    }, React.createElement("summary", null, m.name, " \xB7 ", m.frequency), row) : row;
  }))), React.createElement("div", {
    className: "stack"
  }, React.createElement("section", {
    className: "panel seed"
  }, React.createElement("div", {
    className: "eyebrow"
  }, "Scripture seed"), React.createElement("h2", null, seed.reference), React.createElement("p", {
    className: "reading"
  }, "Reflection \xB7 ", seed.focus), !p.compact && React.createElement(Companion, {
    href: companions.scripture
  }, "Explore Scripture in Empyreum"), React.createElement("button", {
    onClick: () => pick(date, "Journal")
  }, React.createElement(Icon, {
    name: "Journal"
  }), " Write a reflection")), !p.compact && visible("weekly").length > 0 && React.createElement("section", {
    className: "panel"
  }, React.createElement("details", null, React.createElement("summary", null, "Weekly anchors"), React.createElement("p", null, fmt(start), " \u2013 ", fmt(shift(start, 6)), " \xB7 one record per week"), visible("weekly").map(([k, label]) => React.createElement(Toggle, {
    key: k,
    label: label,
    value: weekly.some(d => d.weekly[k]),
    set: v => toggleWeekly(k, v)
  })))), React.createElement("small", null, "Choose what fits today. Tracking and reminders are optional. Personalise them in Rule.")));
}
function DatePicker({
  date,
  pick
}) {
  return React.createElement("div", {
    className: "datebar"
  }, React.createElement("button", {
    "aria-label": "Previous day",
    disabled: date === "1000-01-01",
    onClick: () => pick(shift(date, -1))
  }, "\u2039"), React.createElement("input", {
    type: "date",
    min: "1000-01-01",
    max: "9999-12-31",
    "aria-label": "Selected date",
    value: date,
    onChange: e => validDate(e.target.value) && pick(e.target.value)
  }), React.createElement("button", {
    "aria-label": "Next day",
    disabled: date === "9999-12-31",
    onClick: () => pick(shift(date, 1))
  }, "\u203A"), React.createElement("button", {
    onClick: () => pick(todayISO())
  }, "Today"));
}
function currentPeriod() {
  const h = new Date().getHours();
  return h < 4 || h >= 17 ? "evening" : h < 12 ? "morning" : "midday";
}
function App({
  start
}) {
  const store = useStore(start);
  const {
    data,
    prefs: p,
    write,
    undo,
    backup,
    error
  } = store;
  const [page, go] = useState("Today"),
    [date, setDate] = useState(todayISO),
    [period, setPeriod] = useState(currentPeriod);
  const [now, refresh] = useState(todayISO);
  const heading = useRef();
  const timer = usePrayer(p);
  const reminders = useReminders(p.reminders, p.allowNotifications);
  const active = reminders.activeReminder;
  useEffect(() => {
    const update = () => refresh(todayISO());
    function reveal(e) {
      if (e.target.tagName !== "TEXTAREA") return;
      const box = e.target.getBoundingClientRect();
      if (box.top < 80 || box.bottom > window.innerHeight - 94) e.target.scrollIntoView({
        block: "center"
      });
    }
    document.addEventListener("focusin", reveal);
    const id = setInterval(update, 30000);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(id);
      document.removeEventListener("focusin", reveal);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = p.theme;
  }, [p.theme]);
  function pick(d, where) {
    setDate(d);
    if (where) {
      go(where);
      window.scrollTo(0, 0);
      requestAnimationFrame(() => heading.current?.focus({
        preventScroll: true
      }));
    }
  }
  const day = data[date] || blankDay(date);
  function patch(x) {
    write({
      ...data,
      [date]: {
        ...day,
        ...x
      }
    });
  }
  const ctx = {
    ...store,
    date,
    day,
    pick,
    patch,
    field: (g, k, v) => patch({
      [g]: {
        ...day[g],
        [k]: v
      }
    })
  };
  const title = page === "Today" ? fmt(date, {
    weekday: "long",
    month: "long",
    day: "numeric"
  }) : page;
  return React.createElement(React.Fragment, null, React.createElement("a", {
    href: "#main",
    className: "skip"
  }, "Skip to content"), React.createElement("header", null, React.createElement("div", {
    className: "brand"
  }, React.createElement("img", {
    alt: "",
    src: "assets/mark.svg"
  }), "Regula"), React.createElement("nav", {
    "aria-label": "Main"
  }, Object.keys(paths).map(name => React.createElement("button", {
    key: name,
    "aria-current": name === page ? "page" : undefined,
    onClick: () => pick(date, name)
  }, React.createElement(Icon, {
    name: name
  }), name === "Today" && date !== now ? "Daily" : name, name === "Pray" && timer.session && React.createElement("span", {
    className: "onair",
    "aria-hidden": "true"
  })))), React.createElement("div", {
    className: "save"
  }, React.createElement("small", {
    role: "status"
  }, error ? "Unsaved" : store.canUndo ? "Saved locally" : "On device"), React.createElement("button", {
    disabled: !store.canUndo,
    onClick: undo
  }, "Undo"))), React.createElement("main", {
    id: "main",
    tabIndex: "-1"
  }, error && React.createElement("div", {
    className: "notice failure",
    role: "alert"
  }, error, " ", React.createElement("button", {
    onClick: backup
  }, "Rescue JSON")), active && p.reminders[active.id].enabled && !timer.running && React.createElement("aside", {
    className: "notice"
  }, active.label, " ", React.createElement("button", {
    onClick: () => reminders.snoozeReminder(active.id)
  }, "Snooze 10 min"), " ", React.createElement("button", {
    onClick: () => reminders.markReminderDone(active.id)
  }, "Dismiss")), React.createElement("div", {
    className: "hero"
  }, React.createElement("div", {
    className: "eyebrow"
  }, "My rule · " + p.season), React.createElement("h1", {
    tabIndex: "-1",
    ref: heading
  }, title)), page !== "Rule" && React.createElement("div", {
    className: "dateLine"
  }, React.createElement(DatePicker, {
    date: date,
    pick: pick
  }), date !== now && React.createElement("strong", {
    role: "status"
  }, "Editing ", fmt(date), " \xB7", " ", React.createElement("button", {
    onClick: () => pick(now)
  }, "Return to today")), timer.session && page !== "Pray" && React.createElement("button", {
    onClick: () => pick(timer.session.date, "Pray")
  }, "Return to prayer")), page === "Today" ? React.createElement(Today, {
    ctx,
    period,
    setPeriod
  }) : page === "Pray" ? React.createElement(Prayer, {
    ctx,
    timer
  }) : page === "Journal" ? React.createElement(Journal, {
    key: date,
    ctx: ctx
  }) : page === "Rule" ? React.createElement(Rule, {
    ctx,
    reminders
  }) : React.createElement(Rhythms, {
    ctx: ctx
  }), React.createElement("footer", null, "Regula ", React.createElement("span", null, "\u2727"), " The Cloister Edition")));
}
const start = initial();
ReactDOM.createRoot(document.getElementById("root")).render(start.failed ? React.createElement("main", null, React.createElement("h1", null, "Storage unavailable"), React.createElement("p", null, "Regula could not read your local records. No changes were made. Save any available raw data privately before trying another browser or restoring a backup."), React.createElement("button", {
  onClick: () => download(start)
}, "Download raw recovery copy")) : React.createElement(App, {
  start: start
}));
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => console.warn("Offline installation unavailable"));
