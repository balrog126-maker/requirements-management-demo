"use client";

import React, { useState, useMemo } from 'react';
import { Mail, ArrowRight, CheckCircle2, AlertCircle, FileText, Zap, Laptop, Shield, Palette, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const SCENARIOS = [
    {
        id: 'security',
        name: 'Security & Auth',
        icon: <Shield size={16} />,
        email: {
            from: 'Sarah (Product Manager)',
            subject: 'Security Review: PROJ-1 Login',
            body: '"Hi Team, We just had a security review for the login story (PROJ-1). We need to make two changes: 1. Increase the minimum password length to 12 characters (not 8). 2. Add a \'Forgot Password\' link on the login page which was missing from the original scope. Let\'s get the Jira story updated. Thanks!"'
        },
        jira: {
            id: 'PROJ-1',
            title: 'User Login Implementation',
            description: `As a registered user, I want to log in using my email address and a password so that I can access my account.

Acceptance Criteria:
- System must validate email format.
- Password must be at least 8 characters.
- Users get 3 attempts before being locked out for 10 minutes.`
        },
        changes: [
            { field: 'Min Password Length', from: '8 Characters', to: '12 Characters' },
            { field: 'Forgot Password Link', from: 'Missing', to: 'Added to AC' }
        ],
        updatedDescription: (date, time, user) => `As a registered user, I want to log in using my email address and a password so that I can access my account.

Acceptance Criteria:
- System must validate email format.
- Password must be at least 12 characters.
- Users get 3 attempts before being locked out for 10 minutes.
- Add "Forgot Password" link on the login page.

[AUDIT LOG]
Updated on: ${date} at ${time}
User ID: ${user}
Authored by: Sarah (Product Manager) via Agentic Sync`
    },
    {
        id: 'infra',
        name: 'Infrastructure',
        icon: <Laptop size={16} />,
        email: {
            from: 'Ops Lead',
            subject: 'Traffic Projections: INFRA-55',
            body: '"New traffic projections just came in. We need the DB to handle 50,000 users, not 5,000. Latency must stay under 150ms. Please sync the ticket."'
        },
        jira: {
            id: 'INFRA-55',
            title: 'Database Migration',
            description: `Migrate legacy database to new cluster.
            
Acceptance Criteria:
- Maximum latency: 200ms.
- Supported concurrent users: 5,000.`
        },
        changes: [
            { field: 'Concurrent Users', from: '5,000', to: '50,000' },
            { field: 'Max Latency', from: '200ms', to: '150ms' }
        ],
        updatedDescription: (date, time, user) => `Migrate legacy database to new cluster.
            
Acceptance Criteria:
- Maximum latency: 150ms.
- Supported concurrent users: 50,000.

[AUDIT LOG]
Updated on: ${date} at ${time}
User ID: ${user}
Authored by: Ops Lead via Agentic Sync`
    },
    {
        id: 'design',
        name: 'UI/UX Design',
        icon: <Palette size={16} />,
        email: {
            from: 'Design Dept',
            subject: 'Brand Update: DESIGN-12',
            body: '"Brand update: All primary buttons must now use \'Electric Indigo\' (#4F46E5). Also, Marketing wants the label changed to \'Get Started\' for better conversion."'
        },
        jira: {
            id: 'DESIGN-12',
            title: 'Checkout Page Refresh',
            description: `Modernize the checkout flow.
            
Acceptance Criteria:
- Use 'Standard Blue' (#0000FF) for Buy Button.
- Label text: "Purchase Now".`
        },
        changes: [
            { field: 'Button Color', from: '#0000FF', to: '#4F46E5' },
            { field: 'Button Label', from: 'Purchase Now', to: 'Get Started' }
        ],
        updatedDescription: (date, time, user) => `Modernize the checkout flow.
            
Acceptance Criteria:
- Use 'Electric Indigo' (#4F46E5) for Buy Button.
- Label text: "Get Started".

[AUDIT LOG]
Updated on: ${date} at ${time}
User ID: ${user}
Authored by: Design Dept via Agentic Sync`
    },
    {
        id: 'gdpr',
        name: 'GDPR/Legal',
        icon: <Globe size={16} />,
        email: {
            from: 'Legal/Compliance',
            subject: 'Compliance update for DATA-109',
            body: '"Under new GDPR guidelines, we MUST add a requirement for the \'Right to be Forgotten.\' Users need a way to purge their profile data permanently."'
        },
        jira: {
            id: 'DATA-109',
            title: 'User Profile Storage',
            description: `System for storing encrypted user profiles.
            
Acceptance Criteria:
- Store email, name, and address.
- Backup daily.`
        },
        changes: [
            { field: 'Data Deletion', from: 'Not defined', to: 'Full purge supported' },
            { field: 'GDPR Compliance', from: 'V1', to: 'V2 (Right to be Forgotten)' }
        ],
        updatedDescription: (date, time, user) => `System for storing encrypted user profiles.
            
Acceptance Criteria:
- Store email, name, and address.
- Backup daily.
- Support "Right to be Forgotten" (Full data purge).

[AUDIT LOG]
Updated on: ${date} at ${time}
User ID: ${user}
Authored by: Legal/Compliance via Agentic Sync`
    }
];

export default function Home() {
    const [scenarioId, setScenarioId] = useState('security');
    const [status, setStatus] = useState('idle');
    const [auditTrace, setAuditTrace] = useState<string | null>(null);
    const [dynamicJiraDesc, setDynamicJiraDesc] = useState<string | null>(null);

    const scenario = useMemo(() => SCENARIOS.find(s => s.id === scenarioId) || SCENARIOS[0], [scenarioId]);

    const handleScenarioChange = (id: string) => {
        setScenarioId(id);
        setStatus('idle');
        setAuditTrace(null);
        setDynamicJiraDesc(null);
    };

    const mockTransition = () => {
        setStatus('comparing');
        setTimeout(() => setStatus('ready'), 2000);
    };

    const handleApprove = () => {
        const now = new Date();
        const dateStr = now.toLocaleDateString();
        const timeStr = now.toLocaleTimeString();
        const userId = "ADMIN_AGENT_01";

        setDynamicJiraDesc(scenario.updatedDescription(dateStr, timeStr, userId));
        setAuditTrace(`${dateStr} ${timeStr}`);
        setStatus('done');
    };

    return (
        <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
            <div style={{ maxWidth: '1000px', width: '100%' }}>

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ textAlign: 'center', marginBottom: '2rem' }}
                >
                    <span style={{ color: 'var(--accent)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Agentic AI Workflow</span>
                    <h1 className="gradient-text" style={{ fontSize: '4rem', fontWeight: '800', marginTop: '1rem' }}>Requirements Management</h1>
                    <p style={{ color: '#888', fontSize: '1.2rem', marginTop: '1rem' }}>Connecting Outlook communication to Jira actions seamlessly.</p>
                </motion.div>

                {/* Scenario Selector */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' }}
                >
                    {SCENARIOS.map((s) => (
                        <button
                            key={s.id}
                            onClick={() => handleScenarioChange(s.id)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                padding: '10px 20px',
                                borderRadius: '12px',
                                border: scenarioId === s.id ? '1px solid var(--accent)' : '1px solid var(--glass-border)',
                                background: scenarioId === s.id ? 'rgba(59, 130, 246, 0.1)' : 'var(--glass)',
                                color: scenarioId === s.id ? 'var(--accent)' : 'white',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                fontWeight: 500
                            }}
                        >
                            {s.icon}
                            {s.name}
                        </button>
                    ))}
                </motion.div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>

                    {/* Email Source */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="premium-card"
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <div style={{ padding: '10px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '12px' }}>
                                <Mail color="var(--accent)" />
                            </div>
                            <h2 style={{ fontSize: '1.5rem' }}>Outlook Source</h2>
                        </div>
                        <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', fontSize: '0.9rem', color: '#ccc' }}>
                            <strong>From:</strong> {scenario.email.from}<br />
                            <strong>Subject:</strong> {scenario.email.subject}<br /><br />
                            {scenario.email.body}
                        </div>
                    </motion.div>

                    {/* Jira Destination */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="premium-card"
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <div style={{ padding: '10px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '12px' }}>
                                <FileText color="#0052CC" />
                            </div>
                            <h2 style={{ fontSize: '1.5rem' }}>Jira Ticket: {scenario.jira.id}</h2>
                        </div>
                        <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', fontSize: '0.85rem', color: '#ccc', whiteSpace: 'pre-wrap', minHeight: '180px' }}>
                            <strong>Description:</strong><br />
                            {dynamicJiraDesc || scenario.jira.description}
                        </div>
                    </motion.div>
                </div>

                {/* Action Center */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    style={{ marginTop: '3rem', width: '100%' }}
                    className="premium-card"
                >
                    <div style={{ textAlign: 'center' }}>
                        {status === 'idle' && (
                            <button className="button-primary" onClick={mockTransition}>
                                Analyze & Compare Requirements
                            </button>
                        )}

                        {status === 'comparing' && (
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                                <div className="floating">
                                    <Zap color="var(--accent)" size={48} />
                                </div>
                                <p>AI Agent analyzing differences...</p>
                            </div>
                        )}

                        {status === 'ready' && (
                            <div style={{ textAlign: 'left' }}>
                                <h3 style={{ marginBottom: '1rem', color: 'var(--accent)' }}>Comparison Summary</h3>
                                <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '2rem' }}>
                                    <thead>
                                        <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                            <th style={{ padding: '12px', textAlign: 'left' }}>Field</th>
                                            <th style={{ padding: '12px', textAlign: 'left' }}>Current Jira</th>
                                            <th style={{ padding: '12px', textAlign: 'left' }}>Email Update</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {scenario.changes.map((change, i) => (
                                            <tr key={i} style={{ borderBottom: i === scenario.changes.length - 1 ? 'none' : '1px solid var(--glass-border)' }}>
                                                <td style={{ padding: '12px' }}>{change.field}</td>
                                                <td style={{ padding: '12px', color: '#ef4444' }}>{change.from}</td>
                                                <td style={{ padding: '12px', color: '#10b981' }}>{change.to}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                                    <button className="button-primary" onClick={handleApprove}>
                                        Approve & Sync to Jira
                                    </button>
                                    <button style={{ background: 'transparent', border: '1px solid var(--glass-border)', color: 'white', padding: '12px 24px', borderRadius: '12px' }} onClick={() => setStatus('idle')}>
                                        Reject
                                    </button>
                                </div>
                            </div>
                        )}

                        {status === 'done' && (
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}
                            >
                                <CheckCircle2 color="#10b981" size={64} />
                                <h2 style={{ color: '#10b981' }}>Synced Successfully!</h2>
                                <p>Jira ticket {scenario.jira.id} has been updated with audit log.</p>
                                {auditTrace && <p style={{ fontSize: '0.8rem', color: '#888' }}>Trace: {auditTrace} | User: ADMIN_AGENT_01</p>}
                                <button className="button-primary" style={{ marginTop: '1rem' }} onClick={() => setStatus('idle')}>
                                    Back to Dashboard
                                </button>
                            </motion.div>
                        )}
                    </div>
                </motion.div>

            </div>
        </main>
    );
}
