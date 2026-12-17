import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { UIProvider } from './context/UIContext';

import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import Rajyaseva from './pages/Rajyaseva';
import Combine from './pages/Combine';
import PSI from './pages/PSI';
import STI from './pages/STI';
import ASO from './pages/ASO';
import Saralseva from './pages/Saralseva';
import Talathi from './pages/Talathi';
import ClassMaterial from './pages/ClassMaterial';
import ClassNotes from './pages/ClassNotes';
import ClassMagazine from './pages/ClassMagazine';
import TestSeries from './pages/TestSeries';
import StudyMaterial from './pages/StudyMaterial';
import SuccessStories from './pages/SuccessStories';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

export function AppRoutes() {
  return (
    <Routes>
      {/* Primary Clean Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/course-rajyaseva" element={<Rajyaseva />} />
      <Route path="/course-combine" element={<Combine />} />
      <Route path="/course-psi" element={<PSI />} />
      <Route path="/course-sti" element={<STI />} />
      <Route path="/course-aso" element={<ASO />} />
      <Route path="/course-saralseva" element={<Saralseva />} />
      <Route path="/course-talathi" element={<Talathi />} />
      <Route path="/class-material" element={<ClassMaterial />} />
      <Route path="/class-notes" element={<ClassNotes />} />
      <Route path="/class-magazine" element={<ClassMagazine />} />
      <Route path="/test-series" element={<TestSeries />} />
      <Route path="/study-material" element={<StudyMaterial />} />
      <Route path="/course-upsc" element={<StudyMaterial />} />
      <Route path="/success-stories" element={<SuccessStories />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/contact" element={<Contact />} />

      {/* Direct .html Compatibility Routes */}
      <Route path="/index.html" element={<Home />} />
      <Route path="/about.html" element={<About />} />
      <Route path="/courses.html" element={<Courses />} />
      <Route path="/course-rajyaseva.html" element={<Rajyaseva />} />
      <Route path="/course-combine.html" element={<Combine />} />
      <Route path="/course-psi.html" element={<PSI />} />
      <Route path="/course-sti.html" element={<STI />} />
      <Route path="/course-aso.html" element={<ASO />} />
      <Route path="/course-saralseva.html" element={<Saralseva />} />
      <Route path="/course-talathi.html" element={<Talathi />} />
      <Route path="/class-material.html" element={<ClassMaterial />} />
      <Route path="/class-notes.html" element={<ClassNotes />} />
      <Route path="/class-magazine.html" element={<ClassMagazine />} />
      <Route path="/test-series.html" element={<TestSeries />} />
      <Route path="/study-material.html" element={<StudyMaterial />} />
      <Route path="/success-stories.html" element={<SuccessStories />} />
      <Route path="/gallery.html" element={<Gallery />} />
      <Route path="/contact.html" element={<Contact />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <UIProvider>
        <AppRoutes />
      </UIProvider>
    </LanguageProvider>
  );
}
