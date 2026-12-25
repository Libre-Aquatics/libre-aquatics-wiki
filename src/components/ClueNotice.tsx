// Shown by SdifReader when a file holds something the readers have not met before
// (src/lib/sdif/clues.mjs). It asks the person to email; nothing is sent from here. The
// link opens their own mail program with a message that names columns and no people.
import { useState } from 'react';
import { CLUE_EMAIL, clueEmail, clueLine, findClues } from '../lib/sdif/clues.mjs';

const SHOWN = 5;

export function ClueNotice({ clues, format, about }: { clues: ReturnType<typeof findClues>; format: 'sdif' | 'cl2' | 'hy3' | 'ev3' | 'hyv' | 'rec' | 'std' | 'gen'; about: any }) {
  const [hidden, setHidden] = useState(false);
  const [copied, setCopied] = useState('');
  if (hidden) return null;
  const events = format === 'ev3' || format === 'hyv';
  const places = events || format === 'gen' ? 'fields' : format === 'rec' || format === 'std' ? 'positions' : 'columns';
  const mail = clueEmail(clues, format, about);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${CLUE_EMAIL}\r\nSubject: ${mail.subject}\r\n\r\n${mail.text}`);
      setCopied('Copied.');
    } catch {
      setCopied('Could not copy. Use the email link instead.');
    }
  };
  return (
    <section className="sdif-clue" aria-label="Something new in this file">
      <p className="sdif-clue__title">This file could help work out the format</p>
      <p>It holds something this reader has not met before:</p>
      <ul>
        {clues.slice(0, SHOWN).map((c) => (
          <li key={c.text}>{clueLine(c)}</li>
        ))}
        {clues.length > SHOWN && <li>and {clues.length - SHOWN} more</li>}
      </ul>
      <p>
        Please email <a href={mail.href}>{CLUE_EMAIL}</a> about it. The link starts a message that lists these {places} and the
        program that wrote the file, with no {events ? 'meet name' : 'names or results'}, and nothing is sent until you send it.
      </p>
      <p>
        {format === 'gen'
          ? 'The file would help too. It has lanes and times and no names. Attach it only if you are happy to share it.'
          : format === 'std'
          ? 'The file would help too. It lists qualifying times and no swimmers. Attach it only if you are happy to share it.'
          : events
          ? 'The file would help too. It lists events and no swimmers, but it can name the program\'s licensee. Attach it only if you are happy to share it.'
          : "The file would help too, but it holds swimmers' personal details. Attach it only if you have permission to share it."}
      </p>
      <p className="sdif-clue__actions">
        <button type="button" className="sdif-link-button" onClick={copy}>
          Copy the message
        </button>
        <button type="button" className="sdif-link-button" onClick={() => setHidden(true)}>
          Hide this note
        </button>
        <span role="status">{copied}</span>
      </p>
    </section>
  );
}
