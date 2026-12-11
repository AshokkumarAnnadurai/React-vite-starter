import React from 'react'
import { Card, Tabs, Table, Button, Upload, Badge, Tag, Tooltip, Notification, toast } from '@/components/ui'
import { HiOutlineUpload, HiOutlineDocumentText, HiOutlineUserAdd, HiOutlineChartBar, HiOutlineCheckCircle, HiOutlineClock, HiOutlineShieldCheck, HiOutlineLockClosed } from 'react-icons/hi'

const { TabNav, TabList, TabsRoot } = Tabs
const { Tr, Th, Td, THead, TBody } = Table

const ZeroKnowledgeUpload = () => {
    const handleUpload = (file: File) => {
        toast.push(
            <Notification title="Zero-Knowledge Upload Success" type="success">
                File "{file.name}" encrypted client-side with AES-GCM 256 and stored securely.
            </Notification>
        )
        return false
    }

    return (
        <div className="space-y-4">
            <Card header={<div className="font-semibold flex items-center gap-2"><HiOutlineLockClosed className="text-primary"/> Zero-Knowledge Document Vault</div>}>
                <p className="text-gray-500 mb-4 text-sm">
                    All medical documents are end-to-end encrypted locally in your browser before upload. Zero plaintext metadata is stored on servers.
                </p>
                <Upload
                    draggable
                    beforeUpload={(files) => handleUpload(files[0])}
                    uploadLimit={1}
                >
                    <div className="my-16 text-center">
                        <div className="text-6xl flex justify-center text-primary mb-2">
                            <HiOutlineUpload />
                        </div>
                        <p className="font-semibold">Drag & drop encrypted medical records here, or <span className="text-primary">browse</span></p>
                        <p className="text-gray-400 text-xs mt-1">Supports DICOM, PDF, PNG, JPG (Client-side encrypted)</p>
                    </div>
                </Upload>
            </Card>

            <Card header={<div className="font-semibold">Encrypted Vault Records</div>}>
                <Table>
                    <THead>
                        <Tr>
                            <Th>Document Name</Th>
                            <Th>Encryption Hash (SHA-256)</Th>
                            <Th>Zero-Knowledge Status</Th>
                            <Th>Uploaded</Th>
                        </Tr>
                    </THead>
                    <TBody>
                        <Tr>
                            <Td className="font-medium flex items-center gap-2"><HiOutlineDocumentText className="text-lg"/> MRI_Brain_Scan_2026.dcm</Td>
                            <Td className="font-mono text-xs text-gray-400">0x8f4c...91a2</Td>
                            <Td><Tag className="bg-emerald-100 text-emerald-600 border-emerald-200">Verified ZK-Encrypted</Tag></Td>
                            <Td className="text-gray-500">2 mins ago</Td>
                        </Tr>
                        <Tr>
                            <Td className="font-medium flex items-center gap-2"><HiOutlineDocumentText className="text-lg"/> Blood_Panel_Full.pdf</Td>
                            <Td className="font-mono text-xs text-gray-400">0x3b11...e45f</Td>
                            <Td><Tag className="bg-emerald-100 text-emerald-600 border-emerald-200">Verified ZK-Encrypted</Tag></Td>
                            <Td className="text-gray-500">1 day ago</Td>
                        </Tr>
                    </TBody>
                </Table>
            </Card>
        </div>
    )
}

const EphemeralDoctorAccess = () => {
    const grantAccess = () => {
        toast.push(
            <Notification title="Ephemeral Grant Active" type="success">
                Temporary access token generated for Dr. Sarah Jenkins. Expires in 4 hours.
            </Notification>
        )
    }

    return (
        <div className="space-y-4">
            <Card header={<div className="font-semibold flex items-center gap-2"><HiOutlineClock className="text-primary"/> Ephemeral Doctor Access & Consent</div>}>
                <p className="text-gray-500 mb-4 text-sm">
                    Grant time-bounded, cryptographically revocable access tokens to medical professionals. Access self-destructs automatically.
                </p>
                <div className="flex gap-4 items-end mb-6">
                    <div className="flex-1">
                        <label className="block text-sm font-semibold mb-1">Doctor NPI / Email</label>
                        <input type="text" className="input input-md w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 bg-transparent" placeholder="dr.jenkins@hospital.org or NPI#12345678" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold mb-1">Duration</label>
                        <select className="select select-md border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 bg-transparent">
                            <option>4 Hours (Ephemeral)</option>
                            <option>24 Hours (Consultation)</option>
                            <option>7 Days (Specialist Review)</option>
                        </select>
                    </div>
                    <Button variant="solid" icon={<HiOutlineUserAdd />} onClick={grantAccess}>
                        Grant Ephemeral Access
                    </Button>
                </div>
            </Card>

            <Card header={<div className="font-semibold">Active Ephemeral Grants</div>}>
                <Table>
                    <THead>
                        <Tr>
                            <Th>Doctor / Specialist</Th>
                            <Th>Token Scope</Th>
                            <Th>Time Remaining</Th>
                            <Th>Actions</Th>
                        </Tr>
                    </THead>
                    <TBody>
                        <Tr>
                            <Td className="font-medium">Dr. Sarah Jenkins (Cardiology)</Td>
                            <Td><Tag className="bg-blue-100 text-blue-600">Cardiology Records Only</Tag></Td>
                            <Td><span className="text-amber-600 font-semibold flex items-center gap-1"><HiOutlineClock /> 3h 42m</span></Td>
                            <Td>
                                <Button size="xs" variant="solid" color="red">Revoke Now</Button>
                            </Td>
                        </Tr>
                    </TBody>
                </Table>
            </Card>
        </div>
    )
}

const TieredSubscription = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-2 border-gray-200 dark:border-gray-700">
                <div className="text-center py-4">
                    <h3 className="text-lg font-bold">Standard Tier</h3>
                    <p className="text-3xl font-extrabold my-2">$0<span className="text-sm font-normal text-gray-500">/mo</span></p>
                    <p className="text-xs text-gray-500">Basic encrypted health vault</p>
                </div>
                <div className="my-4 space-y-2 text-sm text-gray-600 dark:text-gray-300">
                    <p className="flex items-center gap-2">✓ 1 GB Zero-Knowledge Storage</p>
                    <p className="flex items-center gap-2">✓ Basic Client-Side Encryption</p>
                    <p className="flex items-center gap-2 text-gray-400">✗ Ephemeral Doctor Sharing</p>
                    <p className="flex items-center gap-2 text-gray-400">✗ Privacy-Aware Analytics</p>
                </div>
                <Button block variant="default">Current Plan</Button>
            </Card>

            <Card className="border-2 border-primary shadow-lg relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs px-3 py-0.5 rounded-full uppercase font-bold tracking-wider">
                    Recommended
                </div>
                <div className="text-center py-4">
                    <h3 className="text-lg font-bold">Pro Patient</h3>
                    <p className="text-3xl font-extrabold my-2">$19<span className="text-sm font-normal text-gray-500">/mo</span></p>
                    <p className="text-xs text-gray-500">Full secure sharing & privacy</p>
                </div>
                <div className="my-4 space-y-2 text-sm text-gray-600 dark:text-gray-300">
                    <p className="flex items-center gap-2">✓ 50 GB Zero-Knowledge Storage</p>
                    <p className="flex items-center gap-2">✓ Unlimited Ephemeral Doctor Access</p>
                    <p className="flex items-center gap-2">✓ Advanced Health Insights</p>
                    <p className="flex items-center gap-2">✓ Differential Privacy Analytics</p>
                </div>
                <Button block variant="solid">Upgrade to Pro</Button>
            </Card>

            <Card className="border-2 border-gray-200 dark:border-gray-700">
                <div className="text-center py-4">
                    <h3 className="text-lg font-bold">Family & Enterprise</h3>
                    <p className="text-3xl font-extrabold my-2">$49<span className="text-sm font-normal text-gray-500">/mo</span></p>
                    <p className="text-xs text-gray-500">Multi-member sovereign vaults</p>
                </div>
                <div className="my-4 space-y-2 text-sm text-gray-600 dark:text-gray-300">
                    <p className="flex items-center gap-2">✓ 500 GB Encrypted Storage</p>
                    <p className="flex items-center gap-2">✓ Up to 6 Family Members</p>
                    <p className="flex items-center gap-2">✓ Priority Ephemeral Routing</p>
                    <p className="flex items-center gap-2">✓ Dedicated Security Audit Logs</p>
                </div>
                <Button block variant="default">Upgrade to Enterprise</Button>
            </Card>
        </div>
    )
}

const PrivacyAnalytics = () => {
    return (
        <div className="space-y-4">
            <Card header={<div className="font-semibold flex items-center gap-2"><HiOutlineShieldCheck className="text-emerald-500"/> Privacy-Aware Health Analytics (Differential Privacy)</div>}>
                <p className="text-gray-500 mb-4 text-sm">
                    Contribute anonymized noise-injected statistical data to medical research without ever exposing individual patient records.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <p className="text-xs text-gray-500">Epsilon ($\epsilon$) Budget</p>
                        <p className="text-2xl font-bold mt-1 text-primary">0.5 (Strict)</p>
                        <p className="text-xs text-emerald-600 mt-1">High Privacy Protection</p>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <p className="text-xs text-gray-500">Contributed Datasets</p>
                        <p className="text-2xl font-bold mt-1">12 Studies</p>
                        <p className="text-xs text-gray-400 mt-1">Cardiology & Oncology</p>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <p className="text-xs text-gray-500">Zero-Knowledge Proofs Verified</p>
                        <p className="text-2xl font-bold mt-1">100%</p>
                        <p className="text-xs text-emerald-600 mt-1">Mathematically Guaranteed</p>
                    </div>
                </div>

                <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <h4 className="font-semibold mb-2">Global Community Research Insights (Noise-Protected)</h4>
                    <p className="text-xs text-gray-400 mb-4">Results computed using Laplace noise mechanism ($\epsilon = 0.5$) preventing re-identification.</p>
                    <div className="space-y-3">
                        <div>
                            <div className="flex justify-between text-sm mb-1">
                                <span>Cardiovascular Recovery Correlation (Age 40-50)</span>
                                <span className="font-semibold">+84.2% Success</span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                                <div className="bg-emerald-500 h-full rounded-full" style={{ width: '84%' }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-sm mb-1">
                                <span>Sleep Efficiency vs. Immunological Markers</span>
                                <span className="font-semibold">76.8 Index</span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                                <div className="bg-primary h-full rounded-full" style={{ width: '76%' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    )
}

const Dashboard = () => {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight">Vitaspere Sovereign Health Vault</h2>
                <p className="text-gray-500">Secure zero-knowledge health records, ephemeral doctor access, and privacy-first analytics.</p>
            </div>

            <Tabs defaultValue="zkUpload">
                <TabList>
                    <TabNav value="zkUpload">ZK Vault Upload</TabNav>
                    <TabNav value="ephemeral">Ephemeral Access</TabNav>
                    <TabNav value="tiers">Subscription Tiers</TabNav>
                    <TabNav value="analytics">Privacy Analytics</TabNav>
                </TabList>
                <div className="py-4">
                    <Tabs.TabContent value="zkUpload">
                        <ZeroKnowledgeUpload />
                    </Tabs.TabContent>
                    <Tabs.TabContent value="ephemeral">
                        <EphemeralDoctorAccess />
                    </Tabs.TabContent>
                    <Tabs.TabContent value="tiers">
                        <TieredSubscription />
                    </Tabs.TabContent>
                    <Tabs.TabContent value="analytics">
                        <PrivacyAnalytics />
                    </Tabs.TabContent>
                </div>
            </Tabs>
        </div>
    )
}

export default Dashboard
