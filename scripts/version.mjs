import fs from 'node:fs'

const { official, version } = JSON.parse(
  fs.readFileSync(new URL('../version.json', import.meta.url), 'utf8'),
)

// Chrome requires the manifest "version" to be one to four dot-separated
// integers, so the custom version can't be included in it verbatim.
// It is encoded as a fourth segment instead: major * 10000 + minor * 100 + patch.
if (!/^\d+(\.\d+){0,2}$/.test(official)) {
  throw new Error(`Invalid official version "${official}" in version.json`)
}

const versionMatch = /^(\d+)\.(\d+)\.(\d+)$/.exec(version)
if (!versionMatch) {
  throw new Error(`Invalid version "${version}" in version.json, expected "major.minor.patch"`)
}

const versionCode =
  Number(versionMatch[1]) * 10000 + Number(versionMatch[2]) * 100 + Number(versionMatch[3])
if (versionCode > 65535) {
  throw new Error(`Version "${version}" is too large to encode in a manifest version`)
}

/** Chrome-safe version, e.g. "4.99.0.201" */
export const manifestVersion = `${official}.${versionCode}`

/** Human-readable version, e.g. "4.99.0-seamless-v0.2.1" */
export const fullVersion = `${official}-seamless-v${version}`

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
