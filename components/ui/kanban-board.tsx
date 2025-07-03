"use client"

import type * as React from "react"
import { DragDropContext, Droppable, Draggable, type DropResult } from "react-beautiful-dnd"
import { Plus } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface KanbanItem {
  id: string
  content: React.ReactNode
}

interface KanbanColumn {
  id: string
  title: string
  items: KanbanItem[]
}

interface KanbanBoardProps {
  columns: KanbanColumn[]
  onDragEnd: (result: DropResult) => void
  onAddItem?: (columnId: string) => void
  className?: string
}

export function KanbanBoard({ columns, onDragEnd, onAddItem, className }: KanbanBoardProps) {
  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className={cn("flex gap-4 overflow-x-auto pb-4", className)}>
        {columns.map((column) => (
          <div key={column.id} className="flex-shrink-0 w-80">
            <div className="neumorphic-card">
              <div className="p-3 border-b bg-muted/30 flex items-center justify-between">
                <h3 className="font-medium">{column.title}</h3>
                <div className="flex items-center gap-1">
                  <span className="text-xs text-muted-foreground">{column.items.length}</span>
                  {onAddItem && (
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onAddItem(column.id)}>
                      <Plus className="h-4 w-4" />
                      <span className="sr-only">Add item</span>
                    </Button>
                  )}
                </div>
              </div>
              <Droppable droppableId={column.id}>
                {(provided) => (
                  <div {...provided.droppableProps} ref={provided.innerRef} className="p-2 min-h-[200px]">
                    {column.items.map((item, index) => (
                      <Draggable key={item.id} draggableId={item.id} index={index}>
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className="mb-2 p-3 bg-card rounded-md border shadow-sm"
                          >
                            {item.content}
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          </div>
        ))}
      </div>
    </DragDropContext>
  )
}
