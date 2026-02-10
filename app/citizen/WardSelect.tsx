"use client"

import { useEffect, useState } from "react"

type Ward = {
  id: string
  name: string
  code: string | null
  city: string
}

type WardSelectProps = {
  value: string
  onChange: (next: string) => void
}

export default function WardSelect({ value, onChange }: WardSelectProps) {
  const [wards, setWards] = useState<Ward[]>([])

  useEffect(() => {
    const load = async () => {
      const response = await fetch("/api/wards")
      const payload = await response.json()
      if (response.ok) {
        setWards(payload.data ?? [])
      }
    }
    load()
  }, [])

  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className="rounded-full border border-[var(--ink)] bg-white px-4 py-2 text-xs"
    >
      <option value="">All wards</option>
      {wards.map((ward) => (
        <option key={ward.id} value={ward.id}>
          {ward.name}{ward.code ? ` (${ward.code})` : ""}
        </option>
      ))}
    </select>
  )
}
