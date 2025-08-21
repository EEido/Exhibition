// frontend/src/app/about/page.tsx
import ProfileCardProps from "@/components/ProfileCard";

export const metadata = {
  title: "About Me - NexGram Blog",
  description: "Personal Record File.",
};

export default function AboutMePage() {
  const myDetails = {
    // Top ID Block (Simplified)
    recordIdCode: "#KTY09031989GG050807",
    name: "JOHN DOE", // Use the full name here for simple display
    countryOfOrigin: "Unknown Land", // New field
    age: "35",
    birthday: "01/01/1990", // New field
    sexuality: "CLASSIFIED",
    nationality: "UNDECLARED",
    mbti: "INTJ-A", // Example, adjust as needed

    // Education Section
    education: [
      { degree: "B.Sc. Computer Science", institution: "University of Tech", years: "2008-2012" },
      { degree: "M.Sc. AI & ML", institution: "Institute of Innovation", years: "2013-2015" },
    ],
    // Work Experience Section
    workExperience: [
      { role: "Senior Developer", company: "Tech Solutions Inc.", years: "2015-2020" },
      { role: "Lead Architect", company: "Global Innovations", years: "2020-Present" },
    ],

    // Additional Notes
    additionalNotes:
      "Subject shows high levels of dedication and analytical prowess. Operative is self-sufficient and operates best under minimal supervision. Prefers quiet environments. Further psychological evaluation pending. Highly effective in digital intelligence gathering.",

    // Main Bio Content for Right Column (can keep existing longBio or shorten)
    longBio:
      "This space serves as a public dossier, outlining key aspects of my operational history and personal interests. While certain details remain classified, the essence of my journey—my dedication to technological advancement, strategic thinking, and the exploration of complex systems—is presented herein. I am committed to continuous development and the application of cutting-edge methodologies. This blog is a sanctioned outlet for controlled information dissemination and a testbed for new communication protocols.",

    // Profile Image for Mugshot (use an actual path or leave undefined to see N/A)
    profileMugshot: undefined, // Example: `undefined` to see N/A

    // Fingerprint Images (provide actual paths or undefined for N/A)
    fingerprintImages: [
      undefined, // Example: Place dummy fingerprint images in public/images
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
    ],
  };
  return (
    <main className="container mx-auto py-12 px-4 md:px-6 lg:px-8 flex flex-col lg:flex-row gap-8 min-h-[calc(100vh-64px)] bg-gray-50 text-gray-800 dark:bg-gray-950 dark:text-gray-100">
      {" "}
      {/* Main page background and text */}
      {/* Left Column: Main Content */}
      <section className="lg:w-2/3 bg-white p-8 rounded-lg shadow-md space-y-6 text-gray-800 dark:bg-gray-800 dark:text-gray-100">
        {" "}
        {/* Section background and text */}
        <h1 className="text-4xl font-bold text-gray-900 mb-4 dark:text-white">My Journey & Philosophy</h1> {/* Heading text */}
        <p className="text-lg leading-relaxed dark:text-gray-200">
          {" "}
          {/* Paragraph text */}
          {myDetails.longBio}
        </p>
      </section>
      {/* Right Column: Official Record File Card (OfficialRecordCard will handle its own dark mode) */}
      <aside className="lg:w-1/3">
        <ProfileCardProps details={myDetails} />
      </aside>
    </main>
  );
}
