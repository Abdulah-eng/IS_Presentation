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
import { UsesSlide } from './slides/UsesSlide';
import { ArchitectureSlide } from './slides/ArchitectureSlide';
import { TrelloDataModelSlide } from './slides/TrelloDataModelSlide';
import { RegistrationHandshakeSlide } from './slides/RegistrationHandshakeSlide';
import { CommandRoundTripSlide } from './slides/CommandRoundTripSlide';
import { ReconnaissanceSlide } from './slides/ReconnaissanceSlide';
import { ProxyDllSlide } from './slides/ProxyDllSlide';
import { TeamWorkSlide } from './slides/TeamWorkSlide';
import { RoadmapSlide } from './slides/RoadmapSlide';
import { CollaborationSlide } from './slides/CollaborationSlide';
import { TestingSlide } from './slides/TestingSlide';

const SLIDES = [
  { id: 'title', label: 'Hydra', steps: 0, Component: TitleSlide },
  { id: 'abstract', label: 'Abstract', steps: 0, Component: AbstractSlide },
  { id: 'problem', label: 'When defenses strike', steps: 0, Component: ProblemSlide },
  { id: 'gap', label: 'Why existing tools fall short', steps: 0, Component: GapSlide },
  { id: 'how', label: 'How Hydra works', steps: 2, Component: HowItWorksSlide },
  { id: 'uses', label: 'Capabilities & uses', steps: 0, Component: UsesSlide },
  { id: 'architecture', label: 'System architecture', steps: 0, Component: ArchitectureSlide },
  { id: 'trello-model', label: 'Trello board data model', steps: 0, Component: TrelloDataModelSlide },
  { id: 'registration', label: 'Registration handshake', steps: 0, Component: RegistrationHandshakeSlide },
  { id: 'roundtrip', label: 'Command → result round trip', steps: 0, Component: CommandRoundTripSlide },
  { id: 'recon', label: 'COM hijacking reconnaissance', steps: 0, Component: ReconnaissanceSlide },
  { id: 'proxy-dll', label: 'Proxy DLL module', steps: 0, Component: ProxyDllSlide },
  { id: 'progress', label: 'Team work division', steps: 0, Component: TeamWorkSlide },
  { id: 'roadmap', label: 'Project timeline & progress', steps: 0, Component: RoadmapSlide },
  { id: 'collaboration', label: 'Collaboration on Jira', steps: 0, Component: CollaborationSlide },
  { id: 'testing', label: 'Testing and verification', steps: 0, Component: TestingSlide },
  { id: 'demo', label: 'Live demo', steps: 0, Component: LiveDemoSlide },
  { id: 'thanks', label: 'Thank you', steps: 0, Component: ThankYouSlide },
];

export default function App() {
  return <Deck slides={SLIDES} />;
}
