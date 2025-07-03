"use client"

import { useState, useEffect, useRef } from "react"
import type { Column, Row, Table } from "@tanstack/react-table"
import { Check, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { InventoryItem } from "@/types/inventory"

interface EditableCellProps {
  value: any
  row: Row<InventoryItem>
  column: Column<InventoryItem, unknown>
  table: Table<InventoryItem>
  onValueChange: (value: string) => void
}

export function EditableCell({ value: initialValue, row, column, table, onValueChange }: EditableCellProps) {
  const [value, setValue] = useState(initialValue)
  const [isEditing, setIsEditing] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setValue(initialValue)
  }, [initialValue])

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isEditing])

  const onBlur = () => {
    setIsEditing(false)
    if (value !== initialValue) {
      onValueChange(value.toString())
    }
  }

  const onCancel = () => {
    setIsEditing(false)
    setValue(initialValue)
  }

  const onSave = () => {
    setIsEditing(false)
    if (value !== initialValue) {
      onValueChange(value.toString())
    }
  }

  if (isEditing) {
    return (
      <div className="flex items-center gap-1">
        <Input
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={onBlur}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              onSave()
            } else if (e.key === "Escape") {
              onCancel()
            }
          }}
          className="h-8 w-16"
        />
        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={onSave}>
          <Check className="h-3 w-3" />
        </Button>
        <Button variant="ghost" size="icon" className="h-6 w-6" onClick={onCancel}>
          <X className="h-3 w-3" />
        </Button>
      </div>
    )
  }

  return (
    <div className="cursor-pointer rounded px-1 py-0.5 hover:bg-muted" onClick={() => setIsEditing(true)}>
      {value}
    </div>
  )
}
