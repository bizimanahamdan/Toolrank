'use client';

import { useState } from 'react';

export function RichEditor({ name, initialValue = '' }: { name: string; initialValue?: string }) {
  const [value, setValue] = useState(initialValue);

  return (
    <div>
      <div className="editor-toolbar">
        <button type="button" onClick={() => setValue(v => v + '<h2>Heading</h2>')}>H2</button>
        <button type="button" onClick={() => setValue(v => v + '<p>Paragraph</p>')}>Paragraph</button>
        <button type="button" onClick={() => setValue(v => v + '<ul><li>List item</li></ul>')}>List</button>
      </div>
      <textarea className="rich-editor" name={name} value={value} onChange={e => setValue(e.target.value)} />
    </div>
  );
}
