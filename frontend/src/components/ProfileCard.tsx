// frontend/src/components/ProfileCardProps.tsx
import React from "react";
import Image from "next/image";

// Define the type for the details prop
interface ProfileCardProps {
  details: {
    recordIdCode: string;
    name: string;
    countryOfOrigin: string;
    age: string;
    birthday: string;
    sexuality: string;
    nationality: string;
    mbti: string;
    education: Array<{ degree: string; institution: string; years: string }>;
    workExperience: Array<{ role: string; company: string; years: string }>;
    additionalNotes: string;
    longBio: string;
    profileMugshot?: string;
    fingerprintImages: Array<string | undefined>;
  };
}

// Helper for the "black highlight" censor effect (remains black/white)
const Censor = ({ children }: { children: React.ReactNode }) => (
  <span className="bg-black text-white px-1 py-0.5 rounded-sm inline-block">{children}</span>
);

// Helper for the "redaction" effect (remains black/transparent)
const Redact = ({ children }: { children: React.ReactNode }) => (
  <span className="bg-black text-transparent px-1 py-0.5 rounded-sm inline-block select-none">{children}</span>
);

// Helper component for a single ID-style field
const IdField = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="flex text-sm py-0.5 border-b border-gray-400 dark:border-gray-600">
    {" "}
    {/* Added dark:border */}
    <span className="font-bold text-black text-base whitespace-nowrap overflow-hidden text-ellipsis flex-shrink-0 max-w-[50%] pr-2 dark:text-black">
      {label}:
    </span>{" "}
    {/* Added dark:text-color, text-base */}
    <span className="ml-2 flex-grow text-black text-base whitespace-nowrap overflow-hidden text-ellipsis dark:text-gray-900">{value}</span>{" "}
    {/* Added dark:text-color, text-base */}
  </div>
);

// Helper component for a single document field (label on left, value with underline on right)
const DocField = ({ label, value, censor = false }: { label: string; value: React.ReactNode; censor?: boolean }) => (
  <div className="flex justify-between items-end border-b border-gray-400 pb-1 mb-2 dark:border-gray-600">
    {" "}
    {/* Added dark:border */}
    <span className="text-sm font-semibold text-gray-700 dark:text-black">{label}:</span> {/* Added dark:text-color */}
    <span className="text-md text-gray-900 font-medium ml-2 flex-grow text-right dark:text-gray-900">
      {censor ? <Censor>{value}</Censor> : value}
    </span>{" "}
    {/* Added dark:text-color */}
  </div>
);

// Helper for a multi-column text block with bold title
// const SectionText = ({ title, children }: { title: string; children: React.ReactNode }) => (
//   <div className="mb-4">
//     <h3 className="text-xl font-extrabold text-gray-900 border-b-2 border-gray-900 pb-1 mb-2 dark:text-white dark:border-white">{title}</h3>
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 text-sm leading-relaxed text-gray-700 dark:text-gray-300">
//       {" "}
//       {/* Added dark:text-color */}
//       {children}
//     </div>
//   </div>
// );

// The main ProfileCardProps Component
const ProfileCardProps: React.FC<ProfileCardProps> = ({ details }) => {
  return (
    <div
      className="p-6 rounded-lg shadow-xl border border-gray-400 font-serif text-gray-800 relative overflow-hidden dark:border-gray-600 dark:text-gray-100" // Added dark:border and base dark text color
      style={{
        backgroundColor: "#f3e7d3", // Light mode base parchment color
        backgroundImage: "url(/images/VintageTexture.png)", // Light mode texture
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Top Black Banner "CENTRAL INTELLIGENCE AGENCY" */}

      {/* File Numbers (Top Right) */}
      <div className="absolute top-[68px] right-2 text-xs text-black z-10 text-right dark:black">
        {" "}
        {/* Added dark:text */}
        FILE NUMBER #16062003-531
        <br />
        PURPOSE RECORD G-123074-9(P)
        <br />
        SRU ID K007
      </div>

      <div className="pt-24 pb-4 px-2">
        {/* Main Info Block (Left side) and Mugshot (Right side) */}
        <div className="flex">
          <div className="flex-grow pr-4 space-y-1">
            {/* Left column for info fields */}
            <IdField label="NAME" value={<Redact>{details.name}</Redact>} />
            <IdField label="COUNTRY" value={details.countryOfOrigin} />
            <IdField label="AGE" value={details.age} />
            <IdField label="BIRTHDAY" value={details.birthday} />
            <IdField label="SEXUALITY" value={details.sexuality} />
            <IdField label="NATIONALITY" value={details.nationality} />
            <IdField label="MBTI" value={details.mbti} />
          </div>

          {/* Mugshot Image */}
          <div className="flex-shrink-0 w-36 h-48 border-2 border-gray-500 bg-gray-200 overflow-hidden flex items-center justify-center relative dark:border-gray-700 dark:bg-gray-700">
            {" "}
            {/* Added dark:border/bg */}
            {details.profileMugshot ? (
              <Image src={details.profileMugshot} alt="Profile Mugshot" layout="fill" objectFit="cover" className="object-top" />
            ) : (
              <span className="text-gray-500 text-xs dark:text-gray-400">N/A</span> // Added dark:text
            )}
            <div className="absolute inset-x-0 bottom-0 h-4 bg-gray-800 text-white text-xs text-center leading-4 dark:bg-gray-700">
              {" "}
              {/* Added dark:bg */}
              {details.name.toUpperCase()}
            </div>
          </div>
        </div>
        {/* EDUCATION Section */}
        <div className="mb-4 mt-8">
          <h3 className="text-xl font-extrabold text-gray-900 border-b-2 border-gray-900 pb-1 mb-2 dark:text-black dark:border-black">EDUCATION</h3>{" "}
          {/* Added dark:text/border */}
          {details.education.length > 0 ? (
            details.education.map((edu, index) => <DocField key={`edu-${index}`} label={edu.degree} value={edu.institution} />)
          ) : (
            <p className="text-sm text-gray-700 dark:text-gray-300">N/A</p>
          )}
        </div>
        {/* WORK EXPERIENCE Section */}
        <div className="mb-4">
          <h3 className="text-xl font-extrabold text-gray-900 border-b-2 border-gray-900 pb-1 mb-2 dark:text-black dark:border-black">
            WORK EXPERIENCE
          </h3>{" "}
          {/* Added dark:text/border */}
          {details.workExperience.length > 0 ? (
            details.workExperience.map((work, index) => <DocField key={`work-${index}`} label={work.role} value={work.company} />)
          ) : (
            <p className="text-sm text-gray-700 dark:text-gray-300">N/A</p>
          )}
        </div>
        {/* FINGERTIPS... Section */}
        <div className="mb-4">
          <h3 className="text-xl font-extrabold text-gray-900 border-b-2 border-gray-900 pb-1 mb-2 dark:text-black dark:border-black">
            FINGERTIPS...
          </h3>{" "}
          {/* Added dark:text/border */}
          <div className="grid grid-cols-5 gap-2">
            {details.fingerprintImages.map((src, i) => (
              <div
                key={`fp-${i}`}
                className="relative w-full h-20 border border-gray-400 bg-gray-200 overflow-hidden flex items-center justify-center dark:border-gray-600 dark:bg-gray-700"
              >
                {" "}
                {/* Added dark:border/bg */}
                {src ? (
                  <Image src={src} alt={`Fingerprint ${i + 1}`} layout="fill" objectFit="cover" />
                ) : (
                  <span className="text-gray-500 text-xs dark:text-gray-300">N/A</span> // Added dark:text
                )}
              </div>
            ))}
          </div>
        </div>
        {/* ADDITIONAL NOTES Section */}
        <div className="mb-4">
          <h3 className="text-xl font-extrabold text-gray-900 border-b-2 border-gray-900 pb-1 mb-2 dark:text-black dark:border-black">
            ADDITIONAL NOTES
          </h3>{" "}
          {/* Added dark:text/border */}
          {details.additionalNotes ? (
            <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-900">{details.additionalNotes}</p>
          ) : (
            <p className="text-sm text-gray-700 dark:text-gray-300">N/A</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileCardProps;
