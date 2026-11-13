import fs from 'node:fs'

const { official, internal } = JSON.parse(
  fs.readFileSync(new URL('../version.json', import.meta.url), 'utf8'),
)

// Chrome requires the manifest "version" to be one to four dot-separated
// integers, so the internal version can't be included in it verbatim.
// It is encoded as a fourth segment instead: major * 1000 + minor.
if (!/^\d+(\.\d+){0,2}$/.test(official)) {
  throw new Error(`Invalid official version "${official}" in version.json`)
}

const internalMatch = /^(\d+)\.(\d+)$/.exec(internal)
if (!internalMatch) {
  throw new Error(`Invalid internal version "${internal}" in version.json, expected "major.minor"`)
}

const internalCode = Number(internalMatch[1]) * 1000 + Number(internalMatch[2])
if (internalCode > 65535) {
  throw new Error(`Internal version "${internal}" is too large to encode in a manifest version`)
}

/** Chrome-safe version, e.g. "4.99.0.0" */
export const manifestVersion = `${official}.${internalCode}`

/** Human-readable version, e.g. "4.99.0-seamless-v0.0" */
export const fullVersion = `${official}-seamless-v${internal}`

/**
 * Add the current version to a manifest, using version_name for the
 * human-readable version as Chrome only allows numbers in version.
 * @param {any} manifest
 */
export function applyVersion(manifest) {
  if (manifest.version != official) {
    throw new Error(
      `Version mismatch: manifest version "${manifest.version}" does not match version.json official version "${official}"`,
    )
  }
  manifest.version = manifestVersion
  manifest.version_name = fullVersion
  return manifest
}
