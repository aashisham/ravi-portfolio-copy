/**
 * Rich-text editor (TipTap) — outputs HTML stored in the `body` columns.
 * Rendered on the public side via dangerouslySetInnerHTML.
 */
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useEffect } from 'react';
import { Bold, Italic, List, ListOrdered, Heading2, Quote, Undo, Redo } from 'lucide-react';
import { clsx } from 'clsx';

interface Props {
  value: string;
  onChange: (html: string) => void;
}

export function RichTextEditor({ value, onChange }: Props) {
  const editor = useEditor({
    extensions: [StarterKit],
    content: value,
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
    editorProps: {
      attributes: {
        class:
          'prose prose-sm max-w-none min-h-[200px] p-4 focus:outline-none font-sans',
      },
    },
  });

  // Keep the editor in sync if the value is replaced externally (e.g. when
  // loading an existing record after the editor has mounted).
  useEffect(() => {
    if (editor && value !== editor.getHTML()) {
      editor.commands.setContent(value || '', { emitUpdate: false });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, editor]);

  if (!editor) return null;

  const btn = (active: boolean) =>
    clsx(
      'p-1.5 rounded hover:bg-gray-100 transition-colors',
      active ? 'text-accent bg-accent/10' : 'text-text-light'
    );

  return (
    <div className="border-2 border-gray-100 rounded-xl overflow-hidden focus-within:border-accent transition-colors">
      <div className="flex items-center gap-1 border-b border-gray-100 p-2 bg-cream/50">
        <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} className={btn(editor.isActive('bold'))}><Bold size={16} /></button>
        <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} className={btn(editor.isActive('italic'))}><Italic size={16} /></button>
        <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={btn(editor.isActive('heading', { level: 2 }))}><Heading2 size={16} /></button>
        <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()} className={btn(editor.isActive('bulletList'))}><List size={16} /></button>
        <button type="button" onClick={() => editor.chain().focus().toggleOrderedList().run()} className={btn(editor.isActive('orderedList'))}><ListOrdered size={16} /></button>
        <button type="button" onClick={() => editor.chain().focus().toggleBlockquote().run()} className={btn(editor.isActive('blockquote'))}><Quote size={16} /></button>
        <div className="flex-grow" />
        <button type="button" onClick={() => editor.chain().focus().undo().run()} className={btn(false)}><Undo size={16} /></button>
        <button type="button" onClick={() => editor.chain().focus().redo().run()} className={btn(false)}><Redo size={16} /></button>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
