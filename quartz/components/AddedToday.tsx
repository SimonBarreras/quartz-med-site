import { execFileSync } from "child_process"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { resolveRelative } from "../util/path"
import { classNames } from "../util/lang"
import style from "./styles/addedToday.scss"
// @ts-ignore
import script from "./scripts/addedToday.inline"

interface Options {
  title: string
  emptyMessage: string
}

const defaultOptions: Options = {
  title: "Added today",
  emptyMessage: "Nothing added in the last 24 hours.",
}

const DAY = 24 * 60 * 60

// Map of content-relative path -> unix time of the commit that added it, for
// files added in the last day. Read once per build rather than once per page.
let cache: { at: number; added: Map<string, number> } | undefined

function recentlyAdded(contentDir: string): Map<string, number> {
  const now = Date.now()
  if (cache && now - cache.at < 60_000) return cache.added

  const added = new Map<string, number>()
  try {
    const out = execFileSync(
      "git",
      [
        "-c",
        "core.quotepath=false",
        "log",
        "--relative",
        "--diff-filter=A",
        `--since=${Math.floor(now / 1000) - DAY - 3600}`,
        "--format=%x01%ct",
        "--name-only",
        "-z",
      ],
      { cwd: contentDir, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
    )
    // Output is newest first: "\x01<time>" then the file names of that commit,
    // all separated by NUL. Keep the newest time for each file.
    let time = 0
    for (let token of out.split("\0")) {
      token = token.replace(/^\n/, "")
      if (token.startsWith("\x01")) {
        time = parseInt(token.slice(1), 10)
      } else if (token !== "" && !added.has(token)) {
        added.set(token, time)
      }
    }
  } catch (err) {
    console.warn(`Warning: could not read git history for "Added today": ${err}`)
  }

  cache = { at: now, added }
  return added
}

export default ((userOpts?: Partial<Options>) => {
  const opts = { ...defaultOptions, ...userOpts }

  const AddedToday: QuartzComponent = ({
    ctx,
    allFiles,
    fileData,
    displayClass,
  }: QuartzComponentProps) => {
    const added = recentlyAdded(ctx.argv.directory)
    const pages = allFiles
      .filter((f) => f.slug !== "index" && added.has(f.relativePath!))
      .map((f) => ({ file: f, time: added.get(f.relativePath!)! }))
      .sort(
        (a, b) =>
          b.time - a.time ||
          (a.file.frontmatter?.title ?? "").localeCompare(b.file.frontmatter?.title ?? ""),
      )

    // The list is fixed at build time; the inline script hides entries that
    // have passed 24 hours by the time someone views the page.
    return (
      <div class={classNames(displayClass, "added-today")}>
        <h3>{opts.title}</h3>
        <ul>
          {pages.map(({ file, time }) => (
            <li data-added={time}>
              <a href={resolveRelative(fileData.slug!, file.slug!)} class="internal">
                {file.frontmatter?.title ?? file.slug}
              </a>
            </li>
          ))}
        </ul>
        <p class="added-today-empty" style={pages.length > 0 ? "display: none" : ""}>
          {opts.emptyMessage}
        </p>
      </div>
    )
  }

  AddedToday.css = style
  AddedToday.afterDOMLoaded = script
  return AddedToday
}) satisfies QuartzComponentConstructor
