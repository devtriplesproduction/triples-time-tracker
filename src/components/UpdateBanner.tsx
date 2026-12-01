import React from 'react'
import { Download, RefreshCw, X, AlertCircle } from 'lucide-react'
import type { AppUpdateStatus } from '../types'

interface UpdateBannerProps {
  updateStatus: AppUpdateStatus
  onDownload: () => void
  onRestartAndInstall: () => void
  onDismiss: () => void
}

export const UpdateBanner: React.FC<UpdateBannerProps> = ({
  updateStatus,
  onDownload,
  onRestartAndInstall,
  onDismiss
}) => {
  const { status, version, progress, error, canAutoInstall } = updateStatus

  if (status !== 'available' && status !== 'downloading' && status !== 'downloaded' && status !== 'error') {
    return null
  }

  return (
    <div
      className="mx-5 mt-2 px-3 py-2 rounded-lg text-xs border flex items-center justify-between gap-3 shadow-sm shrink-0"
      style={{
        backgroundColor: status === 'error' ? 'rgba(239, 68, 68, 0.12)' : 'rgba(16, 185, 129, 0.12)',
        borderColor: status === 'error' ? 'rgba(239, 68, 68, 0.3)' : 'rgba(16, 185, 129, 0.3)',
        color: status === 'error' ? '#f87171' : '#34d399'
      }}
    >
      <div className="flex items-center gap-2 min-w-0 flex-1">
        {status === 'error' ? (
          <AlertCircle size={14} className="shrink-0" />
        ) : (
          <Download size={14} className="shrink-0" />
        )}

        {status === 'available' && (
          <span className="truncate font-medium">
            Update <strong>v{version}</strong> is available.
          </span>
        )}

        {status === 'downloading' && (
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <span className="font-medium shrink-0">
              Downloading v{version} ({progress ?? 0}%)
            </span>
            <div className="flex-1 h-1.5 rounded-full bg-black/30 overflow-hidden max-w-[140px]">
              <div
                className="h-full bg-emerald-400 transition-all duration-200"
                style={{ width: `${Math.min(100, Math.max(0, progress ?? 0))}%` }}
              />
            </div>
          </div>
        )}

        {status === 'downloaded' && (
          <span className="truncate font-medium">
            Update <strong>v{version}</strong> is ready to install.
          </span>
        )}

        {status === 'error' && (
          <span className="truncate">
            Update check failed: {error || 'Unknown error'}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {status === 'available' && (
          <button
            onClick={onDownload}
            className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-emerald-500 text-black hover:bg-emerald-400 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Download size={12} />
            <span>{canAutoInstall !== false ? 'Update & Restart' : 'Download Update (.dmg)'}</span>
          </button>
        )}

        {status === 'downloaded' && (
          <button
            onClick={onRestartAndInstall}
            className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-emerald-500 text-black hover:bg-emerald-400 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw size={12} />
            <span>Restart Now</span>
          </button>
        )}

        {status !== 'downloading' && (
          <button
            onClick={onDismiss}
            className="p-1 rounded hover:bg-white/10 transition-colors cursor-pointer"
            title="Dismiss"
          >
            <X size={13} />
          </button>
        )}
      </div>
    </div>
  )
}
