// frontend/src/components/MusicalKeyboard.tsx
"use client";

import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import * as Tone from "tone";
import { useRouter } from "next/navigation";

// Define the secret melody for "Show Yourself" (simplified: G4, A4, B4, C5)
const SECRET_MELODY = ["G4", "A4", "B4", "C5"];
const MAX_NOTES_TO_STORE = SECRET_MELODY.length + 5; // Buffer for melody detection

// Define the secret key to grant access via middleware
// This should match the value set in your frontend/.env.local and backend/.env for PIANO_ACCESS_KEY
// Using a direct import from process.env for clarity and consistency with Next.js best practices
const PIANO_ACCESS_KEY_FRONTEND = process.env.NEXT_PUBLIC_PIANO_ACCESS_KEY || "SECRET_PIANO_UNLOCK_TOKEN";

/**
 * Represents the data for a single musical note key on the keyboard.
 */
interface NoteKey {
  note: string;
  key: string; // Physical keyboard key mapping
  label: string; // Display label (e.g., C3, C#3)
  type: "white" | "black";
}

const MusicalKeyboard: React.FC = () => {
  const router = useRouter();
  const synthRef = useRef<Tone.PolySynth | null>(null);
  const playedNotesRef = useRef<string[]>([]);
  const [audioStarted, setAudioStarted] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const messageTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Define notes for 3 octaves (C3 to B5) and their physical keyboard mappings
  // Memoize this array as it's static data, preventing re-creation on every render.
  const notes: NoteKey[] = useMemo(
    () => [
      // Octave 3 (C3-B3)
      { note: "C3", key: "Z", label: "C3", type: "white" },
      { note: "C#3", key: "S", label: "C#3", type: "black" },
      { note: "D3", key: "X", label: "D3", type: "white" },
      { note: "D#3", key: "D", label: "D#3", type: "black" },
      { note: "E3", key: "C", label: "E3", type: "white" },
      { note: "F3", key: "V", label: "F3", type: "white" },
      { note: "F#3", key: "G", label: "F#3", type: "black" },
      { note: "G3", key: "B", label: "G3", type: "white" },
      { note: "G#3", key: "H", label: "G#3", type: "black" },
      { note: "A3", key: "N", label: "A3", type: "white" },
      { note: "A#3", key: "J", label: "A#3", type: "black" },
      { note: "B3", key: "M", label: "B3", type: "white" },

      // Octave 4 (C4-B4)
      { note: "C4", key: "A", label: "C4", type: "white" },
      { note: "C#4", key: "W", label: "C#4", type: "black" },
      { note: "D4", key: "S", label: "D4", type: "white" },
      { note: "D#4", key: "E", label: "D#4", type: "black" },
      { note: "E4", key: "D", label: "E4", type: "white" },
      { note: "F4", key: "F", label: "F4", type: "white" },
      { note: "F#4", key: "T", label: "F#4", type: "black" },
      { note: "G4", key: "G", label: "G4", type: "white" },
      { note: "G#4", key: "Y", label: "G#4", type: "black" },
      { note: "A4", key: "H", label: "A4", type: "white" },
      { note: "A#4", key: "U", label: "A#4", type: "black" },
      { note: "B4", key: "J", label: "B4", type: "white" },

      // Octave 5 (C5-B5)
      { note: "C5", key: "Q", label: "C5", type: "white" },
      { note: "C#5", key: "2", label: "C#5", type: "black" },
      { note: "D5", key: "W", label: "D5", type: "white" },
      { note: "D#5", key: "3", label: "D#5", type: "black" },
      { note: "E5", key: "E", label: "E5", type: "white" },
      { note: "F5", key: "R", label: "F5", type: "white" },
      { note: "F#5", key: "5", label: "F#5", type: "black" },
      { note: "G5", key: "T", label: "G5", type: "white" },
      { note: "G#5", key: "6", label: "G#5", type: "black" },
      { note: "A5", key: "Y", label: "A5", type: "white" },
      { note: "A#5", key: "7", label: "A#5", type: "black" },
      { note: "B5", key: "U", label: "B5", type: "white" },
    ],
    [] // Empty dependency array means this array is created once
  );

  // Initialize Tone.js Synth (PolySynth for multiple notes)
  useEffect(() => {
    // Initialize synth only once if it hasn't been already
    if (!synthRef.current) {
      synthRef.current = new Tone.PolySynth(Tone.Synth, {
        oscillator: {
          type: "triangle", // Keeping "triangle" for a softer, more flute-like sound than "sawtooth"
        },
        envelope: {
          attack: 0.005, // Slightly longer attack for less click
          decay: 0.1,
          sustain: 0.2, // Increased sustain for a fuller sound
          release: 0.8, // Longer release for smoother transitions
        },
      }).toDestination();
    }

    // Cleanup: Dispose synth when component unmounts
    return () => {
      if (synthRef.current) {
        synthRef.current.dispose();
        synthRef.current = null;
      }
      if (messageTimeoutRef.current) {
        clearTimeout(messageTimeoutRef.current);
      }
    };
  }, []); // Empty dependency array ensures this runs once on mount and once on unmount

  /**
   * Displays a temporary message to the user.
   * @param msg The message to display.
   * @param duration The duration in milliseconds to display the message.
   */
  const showTemporaryMessage = useCallback((msg: string, duration = 3000) => {
    setMessage(msg);
    if (messageTimeoutRef.current) {
      clearTimeout(messageTimeoutRef.current);
    }
    messageTimeoutRef.current = setTimeout(() => {
      setMessage(null);
    }, duration);
  }, []); // No dependencies, as it only interacts with state setters and ref

  /**
   * Plays a specified note and handles melody detection.
   * @param noteName The name of the note to play (e.g., "C4").
   */
  const playNote = useCallback(
    async (noteName: string) => {
      // Start audio context on first user interaction
      if (!audioStarted) {
        try {
          await Tone.start();
          setAudioStarted(true);
          showTemporaryMessage("Audio unlocked! Play the secret melody.");
        } catch (e) {
          console.error("Failed to start Tone.js audio context:", e);
          showTemporaryMessage("Failed to start audio. Please try again.", 5000);
          return;
        }
      }

      if (synthRef.current) {
        // Trigger attack and release with a velocity of 0.8 (out of 1) for a slightly softer sound
        synthRef.current.triggerAttackRelease(noteName, "8n", Tone.now(), 0.8);

        // Add the played note to the ref and keep the array size constrained
        playedNotesRef.current = [...playedNotesRef.current, noteName].slice(-MAX_NOTES_TO_STORE);

        // Check for secret melody match
        if (playedNotesRef.current.length >= SECRET_MELODY.length) {
          const lastNNotes = playedNotesRef.current.slice(-SECRET_MELODY.length);
          const isMatch = lastNNotes.every((val, index) => val === SECRET_MELODY[index]);

          if (isMatch) {
            showTemporaryMessage("Melody matched! Access granted.", 2000);
            setTimeout(() => {
              // Redirect after a short delay to allow message to be seen
              router.push(`/auth/login?pianoAccess=${PIANO_ACCESS_KEY_FRONTEND}`);
            }, 1000);
            playedNotesRef.current = []; // Reset notes after successful match
          } else if (playedNotesRef.current.length === MAX_NOTES_TO_STORE) {
            // Provide feedback only when the buffer is full and no match occurred
            showTemporaryMessage("Melody not recognized. Keep trying!", 3000);
            playedNotesRef.current = []; // Reset notes if buffer overflows without a match
          }
        }
      }
    },
    [audioStarted, router, showTemporaryMessage]
  );

  // Keyboard event listener for playing notes with physical keys
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const pressedKey = event.key.toUpperCase();
      // Find the note data using a more efficient Map lookup if 'notes' array is large,
      // but for 36 keys, find is perfectly fine.
      const noteData = notes.find((n) => n.key === pressedKey);

      // !event.repeat prevents playing multiple times on key hold
      if (noteData && !event.repeat) {
        playNote(noteData.note);
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      const pressedKey = event.key.toUpperCase();
      const noteData = notes.find((n) => n.key === pressedKey);

      if (noteData && synthRef.current) {
        // Optionally, release the note when the key is lifted.
        // This makes the synth behave more like a real piano where sound stops on key release.
        // For 'PolySynth', `triggerRelease` without `triggerAttack` might need careful handling
        // depending on desired behavior. For simple `triggerAttackRelease`, this might be redundant
        // if the note duration ("8n") is fixed and short.
        // If you want sustained notes, you'd call `triggerAttack` on keydown and `triggerRelease` on keyup.
        // synthRef.current.triggerRelease(noteData.note, Tone.now());
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp); // Added keyup listener

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [notes, playNote]); // `notes` dependency is fine as it's memoized

  // --- LAYOUT CONSTANTS & CALCULATIONS ---
  // Using constants for Tailwind values for consistency and easier modification
  const WHITE_KEY_WIDTH_PX = 40; // Tailwind w-10 = 40px
  const WHITE_KEY_MARGIN_RIGHT_PX = 2; // Tailwind mr-0.5 on keys
  const BLACK_KEY_WIDTH_PX = 28; // Tailwind w-7 = 28px
  const BLACK_KEY_HEIGHT_PX = 112; // Tailwind h-28 = 112px

  // These are offsets for black keys relative to the *start* of the white key it's associated with.
  // Example: C# is visually centered between C and D, but its `left` CSS property
  // is calculated relative to the start of the C white key.
  // The value `14` (half of BLACK_KEY_WIDTH_PX) ensures centering between two white keys.
  const BLACK_KEY_OFFSETS: { [key: string]: number } = useMemo(
    () => ({
      "C#": WHITE_KEY_WIDTH_PX - BLACK_KEY_WIDTH_PX / 2 + WHITE_KEY_MARGIN_RIGHT_PX, // Over C-D gap
      "D#": WHITE_KEY_WIDTH_PX * 2 - BLACK_KEY_WIDTH_PX / 2 + WHITE_KEY_MARGIN_RIGHT_PX * 2, // Over D-E gap
      "F#": WHITE_KEY_WIDTH_PX * 4 - BLACK_KEY_WIDTH_PX / 2 + WHITE_KEY_MARGIN_RIGHT_PX * 4, // Over F-G gap
      "G#": WHITE_KEY_WIDTH_PX * 5 - BLACK_KEY_WIDTH_PX / 2 + WHITE_KEY_MARGIN_RIGHT_PX * 5, // Over G-A gap
      "A#": WHITE_KEY_WIDTH_PX * 6 - BLACK_KEY_WIDTH_PX / 2 + WHITE_KEY_MARGIN_RIGHT_PX * 6, // Over A-B gap
    }),
    []
  );

  // Calculate total width of the entire keyboard for the inner container's width
  const totalWhiteKeys = notes.filter((n) => n.type === "white").length;
  const totalKeyboardContentWidth = totalWhiteKeys * (WHITE_KEY_WIDTH_PX + WHITE_KEY_MARGIN_RIGHT_PX);

  return (
    <div className="flex flex-col items-center justify-center p-8 rounded-lg shadow-xl dark:bg-gray-800 bg-white min-w-full">
      <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Play the Secret Melody</h2>
      {message && (
        <div
          className={`mb-4 p-2 rounded text-sm ${
            message.includes("matched")
              ? "bg-green-500 text-white"
              : message.includes("unlocked")
              ? "bg-blue-500 text-white"
              : "bg-yellow-500 text-gray-900"
          }`}
          role="alert" // Add ARIA role for accessibility
          aria-live="polite" // Announce changes to screen readers
        >
          {message}
        </div>
      )}

      {/* Main keyboard container with horizontal scroll */}
      <div className="relative w-full max-w-5xl h-64 bg-gray-700 dark:bg-gray-900 rounded-lg p-4 shadow-xl overflow-x-auto">
        {/* Inner container for all keys. This div handles the full width of the keyboard. */}
        <div className="absolute inset-y-0 left-0 flex h-full" style={{ width: `${totalKeyboardContentWidth}px` }}>
          {/* White keys */}
          {notes
            .filter((n) => n.type === "white")
            .map((noteData, index) => (
              <button
                key={noteData.note}
                onClick={() => playNote(noteData.note)}
                className="absolute h-full border border-gray-400 rounded-b-md z-0 flex flex-col items-center justify-end pb-2 text-sm font-bold text-gray-800 transition-colors duration-100 hover:bg-gray-200 active:bg-gray-300 dark:bg-gray-100 dark:border-gray-500 dark:hover:bg-gray-200 dark:active:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                style={{
                  width: `${WHITE_KEY_WIDTH_PX}px`,
                  backgroundColor: "white", // Explicitly set white
                  left: `${index * (WHITE_KEY_WIDTH_PX + WHITE_KEY_MARGIN_RIGHT_PX)}px`,
                  marginRight: `${WHITE_KEY_MARGIN_RIGHT_PX}px`,
                }}
                aria-label={`Play ${noteData.label}`} // Accessible label
              >
                {noteData.label}
                <span className="absolute bottom-2 text-gray-500 dark:text-gray-400 text-xs">{noteData.key}</span>
              </button>
            ))}
          {/* Black keys */}
          {notes
            .filter((n) => n.type === "black")
            .map((noteData) => {
              // Extract the base note (e.g., "C#" -> "C") and octave (e.g., "C#3" -> "3")
              const baseNoteChar = noteData.note.charAt(0); // C, D, F, G, A
              const octave = noteData.note.slice(-1); // 3, 4, 5

              // Find the preceding white key to calculate the black key's position
              // This logic correctly maps C#3 to the white key C3's position for offset calculation.
              const precedingWhiteKeyIndex = notes
                .filter((n) => n.type === "white")
                .findIndex((n) => n.note.charAt(0) === baseNoteChar && n.note.endsWith(octave));

              let leftPosition = 0;
              if (precedingWhiteKeyIndex !== -1) {
                // Calculate the left offset based on the preceding white key's position
                const whiteKeyStartingPoint = precedingWhiteKeyIndex * (WHITE_KEY_WIDTH_PX + WHITE_KEY_MARGIN_RIGHT_PX);
                // Adjust for the specific black key's placement relative to the white key's width
                // The `BLACK_KEY_OFFSETS` dictionary contains the hardcoded visual offsets.
                leftPosition = whiteKeyStartingPoint + BLACK_KEY_OFFSETS[noteData.note.slice(0, -1)];
              }

              return (
                <button
                  key={noteData.note}
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent white key click event if overlapping
                    playNote(noteData.note);
                  }}
                  className="absolute bg-gray-900 border border-gray-600 rounded-b-md shadow-md flex flex-col items-center justify-end pb-2 text-white font-bold text-xs cursor-pointer transition-colors duration-100 hover:bg-gray-700 active:bg-gray-800 z-20 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50
                             dark:bg-gray-300 dark:border-gray-400 dark:text-gray-900 dark:hover:bg-gray-400 dark:active:bg-gray-500"
                  style={{
                    left: `${leftPosition}px`,
                    top: "0px",
                    width: `${BLACK_KEY_WIDTH_PX}px`,
                    height: `${BLACK_KEY_HEIGHT_PX}px`,
                  }}
                  aria-label={`Play ${noteData.label}`} // Accessible label
                >
                  {noteData.label}
                  <span className="absolute bottom-2 text-gray-400 dark:text-gray-500 text-xs">{noteData.key}</span>
                </button>
              );
            })}
        </div>
      </div>

      <p className="mt-4 text-gray-600 dark:text-gray-300 text-sm">Click keys or use keyboard (see key labels for mapping).</p>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
        Secret Melody: <span className="font-mono text-blue-600 dark:text-blue-400">{SECRET_MELODY.join(" ")}</span>
      </p>
    </div>
  );
};

export default MusicalKeyboard;
