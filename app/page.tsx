"use client";

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import { Clipboard, Download, Lightbulb, NotepadText, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { toast } from 'sonner';
import { parseSermon } from '@/lib/parser';
import { Markdown } from '@tiptap/markdown';
import { createPresentation, plainSermon } from '@/lib/actions';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Select } from 'radix-ui';

export default function Home() {
  const [pastedText, setPastedText] = useState('');

  const editor = useEditor({
    extensions: [
      StarterKit,
      Markdown,
      Placeholder.configure({
        placeholder: 'Tell your story or paste your sermon notes here...',
        showOnlyWhenEditable: true,
      })
    ],
    content: '<p></p>',
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: 'prose prose-lg max-w-none focus:outline-none min-h-[500px]',
      },
    },
  });

  if (!editor) return null;

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      
      setPastedText(text);
      if (text && editor) {
        editor.chain().focus().insertContent(text).run()
        const sermon = parseSermon(text);
        toast.success("Pasted Successfully");
      }
    } catch (err) {
      toast.error("Failed to read clipboard contents");
      console.error(err);
    }
  }

  const handleParse = () => {
    const markdown = editor.getMarkdown();

    if (!markdown) {
      toast.error("Please paste your sermon notes first");
      return;
    }
    
    const sermon = parseSermon(markdown);
    console.log(sermon);
  }

  const handleDownload = () => {
    const markdown = editor.getMarkdown().trim();
    
    if (!markdown) {
      toast.error("Please paste your sermon notes first");
      return;
    }

    try {
      const sermon = parseSermon(markdown);

      const note = plainSermon(sermon);
      navigator.clipboard.writeText(note);
      
      createPresentation(sermon);

      toast.success("PowerPoint created successfully, and Copied the formarted text to the clipboard");
    } catch (err) {
      toast.error("Failed to read clipboard contents");
      console.error(err);
    }
  }

  return (
      <div className="relative w-full max-w-6xl mx-auto mt-10 p-6 flex items-start justify-between gap-12 bg-[#0B0E14] text-white min-h-screen">
        <div className='bg-[#135BEC]/5 border-[#1A2B4D] border rounded-lg p-6 w-[350px] shrink-0 gap-4 flex flex-col'>
          <div className='flex text-2xl text-[#135BEC] gap-1'>
            <NotepadText size={30} />
            <h1 className='text-2xl text-white font-bold'>Formatting Guide</h1>
          </div>
          <div className='flex flex-col gap-2'>
            <p className='text-muted-foreground'>1. Use (#) for Topic and (##) for sub-topic.</p>
            <p className='text-muted-foreground'>2. Use (###) for Bible Reference.</p>
            <p className='text-muted-foreground'>3. Use (####) for Point Header.</p>
            <p className='text-muted-foreground'>5. Use (#####) for Prayer Header.</p>
          </div>
        </div>
        <div className='flex-1'>
          {/* 1. Header Actions (From Clipboard / Download) */}
          <div className="flex gap-4 mb-10">
            <Button onClick={handlePaste} variant="secondary" className="bg-[#1A1D24] border-none hover:bg-[#252932] text-gray-300">
              <Clipboard /> Paste 
            </Button>
            <Button onClick={handleDownload} variant="secondary" className="bg-[#1A1D24] border-none hover:bg-[#252932] text-gray-300">
              <Download /> Download and Copy
            </Button>
          </div>

          <EditorContent editor={editor} />
        </div>
      </div>
  );
}
