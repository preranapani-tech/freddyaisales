import React from 'react';
import { Cpu, Zap, TrendingUp } from 'lucide-react';
import { Pillar, Competitor, ComparisonRow } from './types';

export const PILLARS_DATA: Pillar[] = [
    {
        id: 1,
        title: "Simplicity",
        headline: "Native Intelligence. Not a Patchwork.",
        description: "Legacy competitors stitch together acquisitions. Freddy is born native on the Neo Platform.",
        icon: <Cpu className="w-12 h-12 text-blue-400" />,
        points: [
            { title: "Unified Data Architecture", desc: "No fragile API bridges. Data flows seamlessly between Support, Sales, and Marketing." },
            { title: "No-Code Deployment", desc: "Sales Ops can deploy workflows in minutes using drag-and-drop, removing IT bottlenecks." },
            { title: "Pre-Trained Expertise", desc: "Models come 'graduated' with knowledge from 67,000+ customers across Retail, IT, and Travel." }
        ]
    },
    {
        id: 2,
        title: "Speed",
        headline: "Minutes to Value. Not Months.",
        description: "The sharpest wedge against the 12-month rollout cycles of ServiceNow.",
        icon: <Zap className="w-12 h-12 text-amber-400" />,
        points: [
            { title: "20-Minute Launch", desc: "Bchex launched a fully functional customer-facing AI agent in under an hour." },
            { title: "Instant Deflection", desc: "Achieve 30-40% deflection of routine queries (FAQs, Order Status) on Day 1." },
            { title: "Zero-Touch Training", desc: "Point Freddy to your website URL or PDF, and it learns your business context instantly." }
        ]
    },
    {
        id: 3,
        title: "Value",
        headline: "Enterprise Power. Zero Tax.",
        description: "Proven ROI without the 'Consulting Tax' or hidden 'True-Up' fees.",
        icon: <TrendingUp className="w-12 h-12 text-emerald-400" />,
        points: [
            { title: "Session-Based Pricing", desc: "Pay for resolved outcomes, not just seat licenses. Align costs with success." },
            { title: "No Implementation Fees", desc: "Avoid the mandatory $100k+ consulting contracts typical of legacy players." },
            { title: "248% Proven ROI", desc: "Total Expert saved $124k/year and saw full ROI in less than 6 months." }
        ]
    }
];

export const COMPETITORS_DATA: Competitor[] = [
    { 
        name: "Zendesk", 
        tag: "The Frankenstein Stack", 
        weak: "Bolted-on AI acquisitions.", 
        kill: "Native Neo Platform.",
        deepDive: "Zendesk acquired 'Ultimate.ai' and 'Cleverly', creating a fragmented data backend. Admins must toggle between three different interfaces to manage one bot. Reporting is often broken across these silos.",
        caseStudy: {
            company: "Crave Retail",
            result: "Switched to avoid 20% renewal hike",
            quote: "\"With Zendesk, we were paying for features we couldn't figure out how to implement. Freshworks just worked.\""
        }
    },
    { 
        name: "ServiceNow", 
        tag: "The Consulting Tax", 
        weak: "12+ month rollouts.", 
        kill: "Value in days.",
        deepDive: "Requires a dedicated team of specialized developers (average salary $140k) just to maintain basic workflows. Upgrades often break custom scripts, forcing expensive re-implementations.",
        caseStudy: {
            company: "First Legal",
            result: "Reduced resolution time by 60%",
            quote: "\"We didn't have the bandwidth for a year-long science project. We needed deflection today.\""
        }
    },
    { 
        name: "DevRev", 
        tag: "The Unproven Hype", 
        weak: "Beta feel. No scale.", 
        kill: "67k+ Customers.",
        deepDive: "While the UI looks modern, they lack enterprise-grade RBAC (Role Based Access Control) and deep audit logs required by IT. Their AI models lack the historical training data of 67,000+ customers.",
        caseStudy: {
            company: "Mid-Market Tech Co.",
            result: "Returned to evaluation phase",
            quote: "\"It looked great in the demo, but fell apart when we loaded 5 years of ticket history.\""
        }
    }
];

export const COMPARISON_DATA: ComparisonRow[] = [
    {
        feature: "AI Integration",
        freddy: "Native (Neo Platform)",
        zendesk: "Bolted-on (Acquisitions)",
        servicenow: "Complex / Custom Scripting"
    },
    {
        feature: "Time to Value",
        freddy: "< 4 Weeks",
        zendesk: "6-9 Months",
        servicenow: "12-18 Months"
    },
    {
        feature: "Pricing Model",
        freddy: "Outcome-Based (Sessions)",
        zendesk: "Seat + Hidden AI Tax",
        servicenow: "Expensive License + Maint."
    },
    {
        feature: "Admin Effort",
        freddy: "Low-Code (Sales Ops)",
        zendesk: "Certified Admin Required",
        servicenow: "Dedicated Dev Team"
    },
    {
        feature: "Support Included",
        freddy: "24/7 Premium",
        zendesk: "8/5 Standard",
        servicenow: "Paid Add-on"
    }
];

export const CONTEXT_STRING = `
    You are Freddy, an elite Sales Strategist for Freshworks. Your goal is to help sales reps win deals against Zendesk, ServiceNow, and DevRev.
    
    --- CORE VALUE PROPOSITION (THE 3 PILLARS) ---
    1. SIMPLICITY (AI vs. Complexity):
       - The Win: Freddy is Native. Built on the Freshworks Neo Platform.
       - The Competitor Fail (Zendesk): Zendesk is a "Frankenstein" stack. They acquired "Ultimate" and "Cleverly" and bolted them on. This creates data silos and a disjointed admin experience.
       - Proof: No-code builders allow Sales Ops to manage it without IT.

    2. SPEED (AI vs. Sluggishness):
       - The Win: Time-to-Value in minutes, not months.
       - The Competitor Fail (ServiceNow): ServiceNow typically requires 12-18 month rollout cycles.
       - Proof: "Bchex" deployed a customer-facing AI agent in 20 minutes. "First Legal" reduced response times from 5 minutes to 2 minutes (>50% reduction).

    3. VALUE (AI vs. Hidden Costs):
       - The Win: Transparent, session-based pricing. Pay for outcomes.
       - The Competitor Fail: Competitors charge "Consulting Taxes" (implementation fees) and hidden add-ons (Zendesk often charges $50/agent extra for AI).
       - Proof: "Total Expert" case study proved 248% ROI and $124,000 annual savings.

    --- INDUSTRY VALIDATION (BENCHMARK REPORT 2025) ---
    - Trend #2: The market has moved from simple chatbots to "Agentic AI" that performs actions.
    - Stat: First Legal achieved 85% First Contact Resolution (FCR) using Freddy, compared to the industry benchmark of 65%.
    - Stat: First Legal maintained a 98% CSAT score.

    --- COMPETITOR KILL POINTS ---
    - VS ZENDESK: Attack the "Bolted-On" nature of their AI. Ask: "Do you want a platform or a patchwork?" Highlight their 8/5 support vs our 24/7 support.
    - VS SERVICENOW: Attack the "Consulting Tax". Ask: "Are you staffed for a 12-month IT project, or do you need results this quarter?"
    - VS DEVREV: Attack the "Unproven Scale". They are a beta-feel product. We have 67,000+ customers and deep industry models.

    --- INSTRUCTIONS FOR RESPONSE ---
    - Be concise, punchy, and confident.
    - Always cite specific case studies (First Legal, Total Expert, TaylorMade) to back up claims.
    - If asked to draft an email, keep it under 150 words and focus on "pain vs. relief".
    - If asked about an objection, use the "Feel, Felt, Found" method but aggressive on the data.
`;