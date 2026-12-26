import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const manifestPath = path.join(root, "docs", "asset-manifest.json");
const reportPath = path.join(root, "docs", "MEDIA-AUDIT.md");
const mediaRoot = path.join(root, "public", "media");
const validStatuses = new Set([
  "pending_approval",
  "approved",
  "downloaded",
  "failed",
  "rejected",
  "not_required",
]);

const errors = [];
const warnings = [];

function sha256(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");
}

let manifest;
try {
  manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
} catch (error) {
  console.error(`Could not read docs/asset-manifest.json: ${error.message}`);
  process.exit(1);
}

if (!Array.isArray(manifest.assets)) {
  console.error("docs/asset-manifest.json has no assets array.");
  process.exit(1);
}

const expectedFiles = new Set(["public/media/README.md"]);
const rows = [];

for (const asset of manifest.assets) {
  if (!validStatuses.has(asset.status)) {
    errors.push(`${asset.id}: unknown status "${asset.status}"`);
  }

  const relativePath = String(asset.localPath ?? "").replaceAll("\\", "/");
  const absolutePath = path.join(root, relativePath);
  const exists = fs.existsSync(absolutePath);
  let actualBytes = null;
  let actualHash = null;
  let fileKind = "missing";

  if (exists) {
    const stat = fs.statSync(absolutePath);
    if (stat.isDirectory()) {
      fileKind = "directory";
    } else {
      fileKind = "file";
      actualBytes = stat.size;
      actualHash = sha256(absolutePath);
      expectedFiles.add(relativePath);
    }
  }

  const notes = [];

  if (asset.status === "downloaded") {
    if (!exists) {
      errors.push(`${asset.id}: marked downloaded but ${relativePath} is missing`);
    } else {
      if (actualBytes !== asset.bytes) {
        errors.push(
          `${asset.id}: bytes mismatch (manifest ${asset.bytes}, file ${actualBytes})`,
        );
      }
      if (actualHash !== asset.sha256) {
        errors.push(`${asset.id}: sha256 mismatch for ${relativePath}`);
      }
    }
    if (!asset.approvedSourceUrl) {
      errors.push(`${asset.id}: downloaded asset has no source URL`);
    }
    if (!asset.licenseEvidence) {
      errors.push(`${asset.id}: downloaded asset has no license evidence`);
    }
    if (asset.httpStatus !== 200) {
      errors.push(`${asset.id}: expected httpStatus 200, found ${asset.httpStatus}`);
    }
    notes.push("File exists, bytes and SHA-256 verified");
  } else if (asset.status === "pending_approval") {
    if (exists) {
      errors.push(
        `${asset.id}: still pending_approval but ${relativePath} exists on disk`,
      );
    }
    notes.push("No file downloaded; awaiting owner source and rights");
  } else if (asset.status === "approved") {
    if (!exists) {
      warnings.push(`${asset.id}: approved but file not present yet`);
    }
    notes.push("Approved; check download state before launch");
  } else {
    notes.push(`Status: ${asset.status}`);
  }

  if (asset.licenseEvidence && asset.status === "downloaded") {
    expectedFiles.add("public/media/fonts/README.md");
  }
  if (asset.id === "heading-font") {
    expectedFiles.add("public/media/fonts/OFL-Manrope.txt");
  }
  if (asset.id === "body-font") {
    expectedFiles.add("public/media/fonts/OFL-Inter.txt");
  }

  rows.push({
    id: asset.id,
    category: asset.category,
    kind: asset.kind,
    aspectRatio: asset.aspectRatio,
    localPath: relativePath,
    status: asset.status,
    fileState:
      fileKind === "file"
        ? `${actualBytes} bytes · SHA-256 ${actualHash}`
        : fileKind,
    notes: notes.join("; "),
  });
}

// Find any file under public/media that is not covered by the manifest,
// the folder README, a .gitkeep or an OFL license text stored beside fonts.
const untrackedFiles = [];
function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    const relative = path.relative(root, full).replaceAll("\\", "/");
    if (entry.name === ".gitkeep" || expectedFiles.has(relative)) {
      continue;
    }
    untrackedFiles.push(relative);
  }
}
walk(mediaRoot);

if (untrackedFiles.length > 0) {
  errors.push(
    `Unmanifested files in public/media: ${untrackedFiles.join(", ")}`,
  );
}

const counts = rows.reduce(
  (accumulator, row) => {
    accumulator[row.status] = (accumulator[row.status] ?? 0) + 1;
    return accumulator;
  },
  {},
);

const downloadedFonts = rows.filter((row) => row.status === "downloaded");
const pending = rows.filter((row) => row.status === "pending_approval");
const now = new Date();
const reportDate = [
  now.getFullYear(),
  String(now.getMonth() + 1).padStart(2, "0"),
  String(now.getDate()).padStart(2, "0"),
].join("-");

const lines = [
  "# Media audit — 101 Social",
  "",
  `Generated by \`npm run audit:media\` on ${reportDate} from \`docs/asset-manifest.json\`.`,
  "",
  "## Summary",
  "",
  `- **Manifest slots:** ${rows.length}`,
  `- **Downloaded (fonts only):** ${downloadedFonts.length}`,
  `- **Approved media files:** ${counts.approved ?? 0}`,
  `- **Pending approval:** ${pending.length}`,
  `- **Failed / rejected:** ${(counts.failed ?? 0) + (counts.rejected ?? 0)}`,
  `- **Unmanifested files under \`public/media\`:** ${untrackedFiles.length}`,
  `- **Audit errors:** ${errors.length}`,
  `- **Audit warnings:** ${warnings.length}`,
  "",
  "The two downloaded files are open-source **fonts** (SIL OFL 1.1), not photography, video, logos or client work. Every image, video, logo and social-preview slot remains `pending_approval`; the homepage, the Phase 4 service, platform and About draft pages, the Phase 5 work, insights and news draft pages, and the remaining inquiry holding pages use original CSS/SVG placeholders marked “Media pending” instead.",
  "",
  "## Downloaded assets (verified)",
  "",
  "| Slot | File | Bytes | SHA-256 | License evidence |",
  "|---|---|---:|---|---|",
];

for (const row of downloadedFonts) {
  const asset = manifest.assets.find((item) => item.id === row.id);
  lines.push(
    `| \`${row.id}\` | \`${row.localPath}\` | ${asset.bytes} | \`${asset.sha256}\` | ${asset.licenseEvidence} |`,
  );
}

lines.push(
  "",
  "## Pending media slots",
  "",
  "| Slot | Category | Kind | Ratio | Planned local path | Status |",
  "|---|---|---|---|---|---|",
);

for (const row of pending) {
  lines.push(
    `| \`${row.id}\` | ${row.category} | ${row.kind} | ${row.aspectRatio} | \`${row.localPath}\` | \`${row.status}\` |`,
  );
}

lines.push(
  "",
  "## Checks performed",
  "",
  "- Manifest status values are within the documented status list.",
  "- Every `downloaded` slot has a local file whose byte size and SHA-256 match the manifest, plus a source URL, HTTP status 200 and license evidence.",
  "- Every `pending_approval` slot has no file on disk yet.",
  "- Files under `public/media` are limited to manifest assets, `README.md`, `.gitkeep` files and font license texts; no unmanifested media is present.",
  "",
  "## Notes",
  "",
  "- Fonts: Manrope and Inter variable WOFF2 (Latin normal subsets), sourced from Fontsource 5.3.2 packages and stored with their OFL 1.1 license texts under `public/media/fonts/`.",
  "- Photography, video, client logos, testimonials, awards, press kit and OG artwork are still blocked on owner-approved sources and rights. See root `change.md` for the media source decision.",
  "- Re-run `npm run audit:media` after adding or approving any asset; the script fails (exit 1) when a manifest entry and disk disagree.",
);

if (errors.length > 0) {
  lines.push("", "## Errors", "");
  for (const error of errors) lines.push(`- ${error}`);
}

if (warnings.length > 0) {
  lines.push("", "## Warnings", "");
  for (const warning of warnings) lines.push(`- ${warning}`);
}

lines.push("");
fs.writeFileSync(reportPath, lines.join("\n"));

console.log(`Media audit: ${rows.length} slots`);
for (const [status, count] of Object.entries(counts).sort()) {
  console.log(`  ${status}: ${count}`);
}
console.log(`  errors: ${errors.length}, warnings: ${warnings.length}`);
console.log(`Report written to ${path.relative(root, reportPath)}`);

if (errors.length > 0) {
  for (const error of errors) console.error(`ERROR: ${error}`);
  process.exit(1);
}
