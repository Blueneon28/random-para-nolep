/** English equivalents and definitions for every term in lib/istilah.ts. */
export type EnTerm = {
  /** English word to display. Falls back to the key when already English. */
  label?: string;
  /** Optional everyday gloss shown after the slash. */
  plain?: string;
  /** One-sentence beginner-friendly meaning in English. */
  means: string;
};

export const enTerms: Record<string, EnTerm> = {
  instruksi: { label: "instruction", means: "One step a computer runs, such as turning the volume up one level." },
  bit: { means: "A single signal whose value can only be 0 or 1." },
  cpu: { label: "CPU", plain: "processor", means: "The part of a computer that runs instructions and processes data." },
  ram: { label: "RAM", plain: "working memory", means: "Temporary space for data currently in use; it clears when power goes off." },
  dram: { label: "DRAM", means: "The type of RAM in most phones. Each cell stores one bit as an electrical charge that has to be refreshed." },
  input: { means: "Anything coming into a computer from outside, like a screen tap or sound into a mic." },
  hardware: { means: "The physical parts of a computer you can touch, like the screen, battery, and speaker." },
  output: { means: "Anything a computer sends back out, like sound from a speaker or a picture on screen." },
  biner: { label: "binary", means: "A way to write numbers using only the digits 0 and 1." },
  byte: { means: "Eight bits read together as one group." },
  "utf-8": { label: "UTF-8", means: "A rule for writing each letter and emoji number as one to four bytes." },
  piksel: { label: "pixel", means: "One tiny square in a digital picture. Each pixel holds one color." },
  gpu: { label: "GPU", plain: "graphics processor", means: "The part of a phone that calculates many pixels at the same time." },
  sampel: { label: "sample", means: "The height of a sound wave recorded at one instant." },
  kanal: { label: "channel", means: "One audio track in a recording. A two-channel recording has left and right tracks." },
  kompresi: { label: "compression", means: "A way to write the same data using fewer bytes." },
  cache: { means: "A tiny, fast space right next to the CPU for copies of recently read RAM data." },
  proses: { label: "process", means: "An app currently running on your phone. It uses RAM and can keep running even off-screen." },
  inti: { label: "core", means: "Part of a CPU that handles one process at a time. One CPU can have multiple cores." },
  penjadwalan: { label: "scheduling", means: "How the operating system takes turns assigning CPU cores to ready processes." },
  program: { means: "Instructions lined up in order, which the computer runs one by one from the top." },
  loop: { means: "A part of a program that runs the same instructions multiple times." },
  paket: { label: "packet", means: "A chunk of data sent across a network, complete with details like its destination address." },
  ip: { label: "IP", plain: "network address", means: "A sequence of numbers pointing to one device on a network, like 192.168.1.8. It can change when you switch networks." },
  router: { means: "A device that forwards packets to another network. Your home Wi-Fi box is usually a router too." },
  isp: { label: "ISP", plain: "internet provider", means: "The company connecting your home or phone to other networks, usually paid monthly or via a data plan." },
  boot: { means: "The steps from turning a phone on until the operating system is running and ready to use." },
  mbps: { label: "Mbps", plain: "megabits per second", means: "Millions of bits that can pass each second. One megabyte is eight megabits." },
  bandwidth: { plain: "line capacity", means: "How much data can travel through a connection each second." },
  http: { label: "HTTP", means: "The rules for sending requests and replies on the web." },
  https: { label: "HTTPS", means: "HTTP whose contents are scrambled in transit, and whose server name is verified first." },
  sertifikat: { label: "certificate", means: "Proof that a server really holds its site's name, not proof that the owner is trustworthy." },
  get: { label: "GET", means: "An HTTP command to ask a server for data, such as a photo at an address." },
  post: { label: "POST", means: "A word in a request meaning send: placing something onto a server." },
  cookie: { means: "A small note a website stores in one browser so that the site remembers something." },
  sesi: { label: "session", means: "The stretch of time a site considers you signed in, from sign-in until the token expires or is cleared." },
  javascript: { label: "JavaScript", means: "A language for writing programs that the browser runs inside a web page." },
  klien: { label: "client", means: "A program that asks a server for a service, like a browser asking for a web page." },
  server: { means: "A program that answers requests from other apps, or the computer running that program." },
  request: { means: "The message your phone sends to a server when you open something." },
  response: { means: "What the server sends back, such as the web page itself." },
  hosting: { means: "A place on a server where your page lives so anyone can open it anytime." },
  upload: { means: "Sending a file from your phone or laptop up to a server." },
  queue: { means: "A line of requests waiting their turn to be answered." },
  latency: { plain: "wait time", means: "How long it takes from sending a request until the response arrives." },
  load: { means: "How many requests a server has to handle at the same time." },
  scaling: { means: "Adjusting the number of servers to match the load." },
  refresh: { means: "Loading the same page all over again. Each time, a fresh request is sent." },
  variabel: { label: "variable", means: "A name for one value a program remembers. Its contents can be changed." },
  repo: { means: "A folder whose change history is tracked by Git." },
  commit: { means: "One snapshot of a repo saved into history, complete with an ID and a message." },
  staging: { means: "The holding area for changes you picked to go into the next commit." },
  branch: { means: "A name pointing to one line of commits. New commits go onto the active branch." },
  merge: { means: "Bringing commits from another branch into the branch you're currently on." },
  konflik: { label: "conflict", means: "What happens when two branches edit the same part and Git waits for you to choose what to keep." },
  tipe: { label: "type", means: "The kind of a value, like a number or text. Type decides what you can do with that value." },
  boolean: { means: "A type with only two possible values: true or false." },
  percabangan: { label: "branching", means: "The part of a program that picks which steps run depending on a condition." },
  tracing: { means: "Stepping through a program line by line while noting each variable's value." },
  fungsi: { label: "function", means: "A group of steps saved under one name, which runs whenever that name is called." },
  parameter: { means: "The name inside the parentheses when a function is defined, ready to receive a value." },
  argumen: { label: "argument", means: "The actual value passed into a function when you call it." },
  scope: { means: "The region of a program where a name is known and reachable." },
  iterasi: { label: "iteration", means: "One full pass through the body of a loop from start to finish." },
  kompleksitas: { label: "complexity", means: "How the number of steps an algorithm takes grows as the data gets bigger." },
  algoritma: { label: "algorithm", means: "A clear sequence of steps to solve a problem, like finding the highest price." },
  array: { means: "Multiple values stored in order under a single name." },
  indeks: { label: "index", means: "The position number of one item in an array. The very first item has index 0." },
  objek: { label: "object", means: "A bundle of values describing one thing, where each value is accessed by name." },
  properti: { label: "property", means: "One name-and-value pair inside an object, such as age and 3." },
  referensi: { label: "reference", means: "A pointer to one array or object in memory. Multiple names can hold a reference to the same spot." },
  stack: { means: "The pile of unfinished function calls. The one on top is running right now." },
  heap: { means: "The area of memory where arrays and objects live. Their contents stay as long as the program can still reach them." },
  github: { label: "GitHub", means: "A website for hosting repos so other people can pull and push commits." },
  review: { means: "Checking someone else's changes and giving feedback before they are merged." },
  tag: { means: "Opening and closing markers that tell the browser what a piece of content is, like a heading." },
  browser: { means: "The app that reads code and draws a web page, like Chrome or Safari." },
  html: { label: "HTML", plain: "page content language", means: "The language for writing page content: headings, sentences, photos, and links." },
  file: { means: "A single photo, text, or piece of code saved under a name. Its ending tells its type, like .png for a photo." },
  folder: { means: "A container that groups files together. It can hold other folders too." },
  css: { label: "CSS", plain: "page styling language", means: "The language for controlling how a page looks: spacing, sizes, colors, and layout." },
  px: { plain: "pixels", means: "A tiny dot on screen used as a unit of size. Bigger numbers mean more space." },
  flex: { means: "A layout mode where a container arranges its items side by side." },
  domain: { plain: "web name", means: "An easy-to-remember name for a server, like kopi-raka.example." },
  dns: { label: "DNS", plain: "address book", means: "The system that looks up a server's number from its domain name." },
};

/** Formats an English term label, preserving uppercase start when the source word was capitalized. */
export function enTermLabel(key: string, word: string): string {
  const custom = enTerms[key]?.label;
  const base = custom ?? word;
  if (!custom) return word;
  // Preserve acronyms (CPU, RAM, HTML, CSS, DNS, HTTP, HTTPS, IP, ISP, GPU, GET, POST, UTF-8, Mbps, GitHub, JavaScript)
  if (/[A-Z]/.test(custom)) return custom;
  if (word[0] && word[0] === word[0].toUpperCase() && word[0] !== word[0].toLowerCase()) {
    return custom[0]!.toUpperCase() + custom.slice(1);
  }
  return base;
}
