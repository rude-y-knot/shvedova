import {useState} from 'react';
import {AboutMarqueeSection} from './components/AboutMarqueeSection';
import {CoursesMarqueeSection} from './components/CoursesMarqueeSection';
import {EditorialFooter} from './components/EditorialFooter';
import {EnrollmentModal} from './components/EnrollmentModal';
import {HeroSection} from './components/HeroSection';
import {MasterclassesStripSection} from './components/MasterclassesStripSection';
import {PolicyModal, type PolicyType} from './components/PolicyModal';
import {ProgramDetailModal} from './components/ProgramDetailModal';
import {ReviewsGalleryFaqSection} from './components/ReviewsGalleryFaqSection';
import {StatsSection} from './components/StatsSection';
import type {ProgramItem} from './data/academyData';

export default function App() {
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [enrollProgram, setEnrollProgram] = useState<string | undefined>(
    undefined,
  );
  const [activePolicy, setActivePolicy] = useState<PolicyType | null>(null);
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(
    null,
  );

  const handleOpenEnroll = (programTitle?: string) => {
    setEnrollProgram(programTitle);
    setEnrollOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#233240]">
      <HeroSection onOpenEnroll={handleOpenEnroll} />

      <main>
        <StatsSection />
        <AboutMarqueeSection onOpenEnroll={handleOpenEnroll} />
        <CoursesMarqueeSection
          onOpenEnroll={handleOpenEnroll}
          onSelectProgram={(program) => setSelectedProgram(program)}
        />
        <MasterclassesStripSection
          onSelectProgram={(program) => setSelectedProgram(program)}
          onOpenEnroll={handleOpenEnroll}
        />
        <ReviewsGalleryFaqSection />
      </main>

      <EditorialFooter
        onSelectProgram={(program) => setSelectedProgram(program)}
        onOpenEnroll={handleOpenEnroll}
        onOpenPolicy={(policy) => setActivePolicy(policy)}
      />

      <ProgramDetailModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
        onOpenEnroll={(title) => handleOpenEnroll(title)}
      />

      <EnrollmentModal
        isOpen={enrollOpen}
        initialProgram={enrollProgram}
        onClose={() => setEnrollOpen(false)}
        onOpenPolicy={(policy) => setActivePolicy(policy)}
      />

      <PolicyModal
        policy={activePolicy}
        onClose={() => setActivePolicy(null)}
      />
    </div>
  );
}
