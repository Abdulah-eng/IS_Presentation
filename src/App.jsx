import React from 'react';
import { Deck } from './components/DeckPrimitives';
import {
  LiveDemoSlide,
  ThankYouSlide,
  TitleSlide,
} from './slides/PlaceholderSlides';
import { AbstractSlide } from './slides/AbstractSlide';
import { ProblemSlide } from './slides/ProblemSlide';
import { GapSlide } from './slides/GapSlide';
import { HowItWorksSlide } from './slides/HowItWorksSlide';
import { ArchitectureSlide } from './slides/ArchitectureSlide';
import { ObjectivesSlide } from './slides/ObjectivesSlide';
import { RequirementsSlide } from './slides/RequirementsSlide';
import { TeamWorkSlide } from './slides/TeamWorkSlide';
import { RoadmapSlide } from './slides/RoadmapSlide';
import { CollaborationSlide } from './slides/CollaborationSlide';
import { TestingSlide } from './slides/TestingSlide';
import { RegistrationFlowSlide } from './slides/RegistrationFlowSlide';

const SLIDES = [
  { id: 'title', label: 'Hydra', steps: 0, Component: TitleSlide },
  { id: 'abstract', label: 'Abstract', steps: 0, Component: AbstractSlide },
  { id: 'problem', label: 'When defenses strike', steps: 0, Component: ProblemSlide },
  { id: 'gap', label: 'Why existing tools fall short', steps: 0, Component: GapSlide },
  { id: 'how', label: 'How Hydra works', steps: 2, Component: HowItWorksSlide },
  { id: 'architecture', label: 'System architecture', steps: 0, Component: ArchitectureSlide },
  { id: 'objectives', label: 'Objectives', steps: 0, Component: ObjectivesSlide },
  { id: 'requirements', label: 'Requirements and design', steps: 0, Component: RequirementsSlide },
  { id: 'progress', label: 'Team work division', steps: 0, Component: TeamWorkSlide },
  { id: 'roadmap', label: 'Project execution & roadmap', steps: 0, Component: RoadmapSlide },
  { id: 'collaboration', label: 'Collaboration on Jira', steps: 0, Component: CollaborationSlide },
  { id: 'testing', label: 'Testing and verification', steps: 0, Component: TestingSlide },
  { id: 'registration', label: 'Device registration flow', steps: 0, Component: RegistrationFlowSlide },
  { id: 'demo', label: 'Live demo', steps: 0, Component: LiveDemoSlide },
  { id: 'thanks', label: 'Thank you', steps: 0, Component: ThankYouSlide },
];

export default function App() {
  return <Deck slides={SLIDES} />;
}
