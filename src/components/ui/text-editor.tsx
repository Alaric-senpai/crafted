"use client"

import React, { useRef, useCallback, useEffect } from 'react'
import { Button } from './button'
import { Separator } from './separator'
import {
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
  Link,
  Image,
  Undo,
  Redo,
  Type,
  Quote,
  Code,
  Heading1,
  Heading2,
  Heading3,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface TextEditorProps {
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  className?: string
  readOnly?: boolean
  height?: string
}

export const TextEditor: React.FC<TextEditorProps> = ({
  value = '',
  onChange,
  placeholder = 'Start writing...',
  className,
  readOnly = false,
  height = '300px',
}) => {
  const editorRef = useRef<HTMLDivElement>(null)
  const isUpdatingContent = useRef(false)

  const executeCommand = useCallback((command: string, value?: string) => {
    if (readOnly) return
    document.execCommand(command, false, value)
    editorRef.current?.focus()
    if (onChange) {
      setTimeout(() => {
        if (editorRef.current) {
          onChange(editorRef.current.innerHTML)
        }
      }, 0)
    }
  }, [onChange, readOnly])

  const handleInput = useCallback(() => {
    if (isUpdatingContent.current || !onChange || !editorRef.current) return
    onChange(editorRef.current.innerHTML)
  }, [onChange])

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (readOnly) return
    
    // Handle keyboard shortcuts
    if (e.ctrlKey || e.metaKey) {
      switch (e.key.toLowerCase()) {
        case 'b':
          e.preventDefault()
          executeCommand('bold')
          break
        case 'i':
          e.preventDefault()
          executeCommand('italic')
          break
        case 'u':
          e.preventDefault()
          executeCommand('underline')
          break
        case 'z':
          e.preventDefault()
          if (e.shiftKey) {
            executeCommand('redo')
          } else {
            executeCommand('undo')
          }
          break
      }
    }
  }, [executeCommand, readOnly])

  const insertLink = useCallback(() => {
    if (readOnly) return
    const url = prompt('Enter URL:')
    if (url) {
      executeCommand('createLink', url)
    }
  }, [executeCommand, readOnly])

  const insertImage = useCallback(() => {
    if (readOnly) return
    const url = prompt('Enter image URL:')
    if (url) {
      executeCommand('insertImage', url)
    }
  }, [executeCommand, readOnly])

  const formatBlock = useCallback((tag: string) => {
    if (readOnly) return
    executeCommand('formatBlock', tag)
  }, [executeCommand, readOnly])

  // Update content when value prop changes
  useEffect(() => {
    if (!editorRef.current || isUpdatingContent.current) return
    
    if (editorRef.current.innerHTML !== value) {
      isUpdatingContent.current = true
      editorRef.current.innerHTML = value
      setTimeout(() => {
        isUpdatingContent.current = false
      }, 0)
    }
  }, [value])

  const toolbarButtons = [
    {
      icon: Undo,
      label: 'Undo',
      command: () => executeCommand('undo'),
    },
    {
      icon: Redo,
      label: 'Redo',
      command: () => executeCommand('redo'),
    },
    'separator',
    {
      icon: Bold,
      label: 'Bold',
      command: () => executeCommand('bold'),
    },
    {
      icon: Italic,
      label: 'Italic',
      command: () => executeCommand('italic'),
    },
    {
      icon: Underline,
      label: 'Underline',
      command: () => executeCommand('underline'),
    },
    'separator',
    {
      icon: Heading1,
      label: 'Heading 1',
      command: () => formatBlock('h1'),
    },
    {
      icon: Heading2,
      label: 'Heading 2',
      command: () => formatBlock('h2'),
    },
    {
      icon: Heading3,
      label: 'Heading 3',
      command: () => formatBlock('h3'),
    },
    {
      icon: Type,
      label: 'Normal Text',
      command: () => formatBlock('p'),
    },
    'separator',
    {
      icon: AlignLeft,
      label: 'Align Left',
      command: () => executeCommand('justifyLeft'),
    },
    {
      icon: AlignCenter,
      label: 'Align Center',
      command: () => executeCommand('justifyCenter'),
    },
    {
      icon: AlignRight,
      label: 'Align Right',
      command: () => executeCommand('justifyRight'),
    },
    'separator',
    {
      icon: List,
      label: 'Bullet List',
      command: () => executeCommand('insertUnorderedList'),
    },
    {
      icon: ListOrdered,
      label: 'Numbered List',
      command: () => executeCommand('insertOrderedList'),
    },
    'separator',
    {
      icon: Quote,
      label: 'Quote',
      command: () => formatBlock('blockquote'),
    },
    {
      icon: Code,
      label: 'Code',
      command: () => executeCommand('formatBlock', 'pre'),
    },
    'separator',
    {
      icon: Link,
      label: 'Insert Link',
      command: insertLink,
    },
    {
      icon: Image,
      label: 'Insert Image',
      command: insertImage,
    },
  ]

  return (
    <div className={cn('border rounded-md overflow-hidden', className)}>
      {!readOnly && (
        <div className="border-b bg-muted/50 p-2 flex items-center gap-1 flex-wrap">
          {toolbarButtons.map((button, index) => {
            if (button === 'separator') {
              return <Separator key={index} orientation="vertical" className="h-6 mx-1" />
            }
            
            const ButtonIcon = button.icon
            return (
              <Button
                key={index}
                variant="ghost"
                size="sm"
                onClick={button.command}
                className="h-8 w-8 p-0"
                title={button.label}
              >
                <ButtonIcon className="h-4 w-4" />
              </Button>
            )
          })}
        </div>
      )}
      
      <div
        ref={editorRef}
        contentEditable={!readOnly}
        onInput={handleInput}
        onKeyDown={handleKeyDown}
        className={cn(
          'prose prose-sm max-w-none p-4 focus:outline-none overflow-auto',
          'prose-headings:mt-4 prose-headings:mb-2',
          'prose-p:my-2',
          'prose-ul:my-2 prose-ol:my-2',
          'prose-blockquote:border-l-4 prose-blockquote:border-muted-foreground prose-blockquote:pl-4 prose-blockquote:italic',
          'prose-pre:bg-muted prose-pre:p-4 prose-pre:rounded',
          'prose-img:rounded prose-img:shadow',
          readOnly && 'cursor-default',
          !value && "before:content-[attr(data-placeholder)] before:text-muted-foreground before:pointer-events-none"
        )}
        style={{ 
          minHeight: height,
          maxHeight: readOnly ? 'none' : `calc(${height} + 200px)`,
        }}
        data-placeholder={!value ? placeholder : undefined}
        suppressContentEditableWarning={true}
      />
    </div>
  )
}

export default TextEditor
