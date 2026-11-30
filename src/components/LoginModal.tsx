import React, { useState } from 'react'
import { Lock, Mail, ArrowRight, ShieldCheck, AlertCircle, Download, Eye, EyeOff } from 'lucide-react'
import type { UserProfile } from '../types'
import {
  detectClientOS,
  WINDOWS_DOWNLOAD_URL,
  WINDOWS_INSTALLER_FILENAME,
  MAC_DOWNLOAD_URL,
  MAC_INSTALLER_FILENAME
} from '../utils/platform'

interface LoginModalProps {
  isOpen: boolean
  onClose?: () => void
  onSuccess: (user: UserProfile) => void
  initialError?: string | null
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onSuccess, initialError }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(initialError || null)
  const isWebEnvironment = typeof window !== 'undefined' && !window.electronAPI
  const clientOS = detectClientOS()
  const downloadUrl = clientOS === 'mac' ? MAC_DOWNLOAD_URL : WINDOWS_DOWNLOAD_URL
  const downloadFilename = clientOS === 'mac' ? MAC_INSTALLER_FILENAME : WINDOWS_INSTALLER_FILENAME
  const downloadLabel = clientOS === 'mac' ? 'Download macOS Installer (.dmg)' : 'Download Windows Installer (.exe)'

  React.useEffect(() => {
    if (initialError) {
      setError(initialError)
    }
  }, [initialError])

  if (!isOpen) return null

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim() || !password) {
      setError('Please provide both email and password.')
      return
    }

    setLoading(true)
    setError(null)

    try {
      if (window.electronAPI?.login) {
        const res = await window.electronAPI.login(email.trim(), password)
        if (res.success && res.user) {
          onSuccess(res.user)
          return
        } else {
          setError(res.error || 'Authentication failed. Please verify credentials.')
        }
      } else {
        setError(
          clientOS === 'mac'
            ? 'Desktop application bridge unavailable. TripleS Time Tracker must be run as an installed macOS Desktop Application (.dmg) to track activity and sync sessions.'
            : 'Desktop application bridge unavailable. TripleS Time Tracker must be run as an installed Windows Desktop Application (.exe) to track activity and sync sessions.'
        )
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred during authentication')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in font-sans">
      <div 
        className="w-full max-w-sm rounded-2xl border p-6 shadow-2xl transition-all relative"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-color)',
          color: 'var(--text-primary)'
        }}
      >
        {onClose && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-xs font-semibold px-2 py-1 rounded hover-surface"
            style={{ color: 'var(--text-secondary)' }}
          >
            ✕
          </button>
        )}

        <div className="flex flex-col items-center text-center mb-5">
          <div 
            className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 shadow-md border"
            style={{
              backgroundColor: 'var(--btn-primary-bg)',
              color: 'var(--btn-primary-text)',
              borderColor: 'var(--border-color)'
            }}
          >
            <ShieldCheck size={26} />
          </div>
          <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
            Sign In to TripleS
          </h3>
          <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
            Authenticate with your canonical TripleS ERP employee credentials
          </p>
        </div>

        {error && (
          <div className="p-3 mb-4 rounded-lg text-xs bg-red-500/10 text-red-400 border border-red-500/20 space-y-2">
            <div className="flex items-start gap-2">
              <AlertCircle size={15} className="shrink-0 mt-0.5" />
              <span className="leading-relaxed">{error}</span>
            </div>
            {isWebEnvironment && (
              <a
                href={downloadUrl}
                download={downloadFilename}
                className="mt-2 w-full py-2 px-3 rounded-lg font-semibold text-xs flex items-center justify-center gap-1.5 bg-red-500/20 hover:bg-red-500/30 text-white transition-colors"
              >
                <Download size={13} />
                <span>{downloadLabel}</span>
              </a>
            )}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-3.5">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-secondary)' }}>
              Work Email
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-3" style={{ color: 'var(--text-secondary)' }} />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@tsp.com"
                className="w-full pl-9 pr-3 py-2.5 rounded-lg border text-sm outline-none transition-all"
                style={{
                  backgroundColor: 'var(--bg-surface-elevated)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-primary)'
                }}
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-secondary)' }}>
              Password
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-3" style={{ color: 'var(--text-secondary)' }} />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-10 py-2.5 rounded-lg border text-sm outline-none transition-all"
                style={{
                  backgroundColor: 'var(--bg-surface-elevated)',
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-primary)'
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded hover-surface transition-colors"
                style={{ color: 'var(--text-secondary)' }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md active:scale-[0.98] disabled:opacity-50 mt-4"
            style={{
              backgroundColor: 'var(--btn-primary-bg)',
              color: 'var(--btn-primary-text)'
            }}
          >
            <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
            <ArrowRight size={16} />
          </button>
        </form>
      </div>
    </div>
  )
}
