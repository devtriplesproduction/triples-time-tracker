export type ClientOS = 'windows' | 'mac'

const RELEASES_BASE_URL =
  'https://github.com/devtriplesproduction/triples-time-tracker/releases/latest/download'

export const WINDOWS_INSTALLER_FILENAME = 'TripleS-Time-Tracker-Setup-1.0.2.exe'
export const MAC_INSTALLER_FILENAME = 'TripleS-Time-Tracker-1.0.2-universal.dmg'

export const WINDOWS_DOWNLOAD_URL = `${RELEASES_BASE_URL}/${WINDOWS_INSTALLER_FILENAME}`
export const MAC_DOWNLOAD_URL = `${RELEASES_BASE_URL}/${MAC_INSTALLER_FILENAME}`

export function detectClientOS(): ClientOS {
  if (typeof navigator === 'undefined') return 'windows'
  const ua = `${navigator.userAgent} ${navigator.platform}`.toLowerCase()
  if (ua.includes('mac') || ua.includes('darwin')) {
    return 'mac'
  }
  return 'windows'
}
