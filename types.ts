import { ReactNode } from 'react';

export interface PillarPoint {
    title: string;
    desc: string;
}

export interface Pillar {
    id: number;
    title: string;
    headline: string;
    description: string;
    icon: ReactNode;
    points: PillarPoint[];
}

export interface CaseStudy {
    company: string;
    result: string;
    quote: string;
}

export interface Competitor {
    name: string;
    tag: string;
    weak: string;
    kill: string;
    deepDive: string;
    caseStudy: CaseStudy;
}

export interface ComparisonRow {
    feature: string;
    freddy: string;
    zendesk: string;
    servicenow: string;
}

export type SectionId = 'hero' | 'pillars' | 'research' | 'battle' | 'dojo';