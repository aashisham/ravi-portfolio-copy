/**
 * Rich-text editor (TipTap) — outputs HTML stored in the `body` columns.
 * Rendered on the public side via dangerouslySetInnerHTML.
 */
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import { useEffect, useRef, useState } from 'react';
import { Bold, Italic, List, ListOrdered, Heading2, Quote, Undo, Redo, ImagePlus, Loader2, X } from 'lucide-react';
import { clsx } from 'clsx';
import { uploadImage } from '../../lib/imageUpload';

interface Props {
  value: string;
  onChange: (html: string) => void;
}

export function RichTextEditor({ value, onChange }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Image.configure({ inline: false, HTMLAttributes: { class: 'rounded-lg' } }),
    ],
    content: value,
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
    editorProps: {
      attributes: {
        class:
          'prose prose-sm max-w-none min-h-[200px] p-4 focus:outline-none font-sans',
      },
    },
  });

  const handleImageFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // allow re-selecting the same file
    if (!file || !editor) return;
    setUploading(true);
    setUploadError(null);
    try {
      const url = await uploadImage(file, { folder: 'blog' });
      editor.chain().focus().setImage({ src: url, alt: file.name }).run();
    } catch {
      setUploadError('Image upload failed. Are you still signed in? Please try again.');
    } finally {
      setUploading(false);
    }
  };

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
        <button type="button" onClick={() => fileInputRef.current?.click()} disabled={uploading} className={btn(false)} title="Insert image">
          {uploading ? <Loader2 size={16} className="animate-spin" /> : <ImagePlus size={16} />}
        </button>
        <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageFile} className="hidden" />
        <div className="flex-grow" />
        <button type="button" onClick={() => editor.chain().focus().undo().run()} className={btn(false)}><Undo size={16} /></button>
        <button type="button" onClick={() => editor.chain().focus().redo().run()} className={btn(false)}><Redo size={16} /></button>
      </div>
      {uploadError && (
        <div className="flex items-start justify-between gap-2 bg-red-50 border-b border-red-100 px-3 py-2">
          <p className="text-xs text-red-600 font-sans">{uploadError}</p>
          <button type="button" onClick={() => setUploadError(null)} className="text-red-400 hover:text-red-600 flex-shrink-0" aria-label="Dismiss">
            <X size={14} />
          </button>
        </div>
      )}
      <EditorContent editor={editor} />
    </div>
  );
}
