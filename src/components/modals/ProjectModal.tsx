'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  Building2,
  MapPin,
  TrendingUp,
  Calendar,
  Layers,
  DollarSign,
  CheckCircle2,
  Eye,
  Edit,
  Plus,
  Trash2,
  Save,
  Compass,
  ArrowRight,
  Share2,
  MessageSquare,
  Shield
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ProjectListing, PaymentMilestone, PropertyType } from '@/types';

export const ProjectModal: React.FC = () => {
  const {
    activeModal,
    closeModal,
    modalPayload,
    formatPrice,
    addProject,
    updateProject,
    openModal,
    currentRole,
    currentUser,
    showToast
  } = useApp();

  const isCreateMode = modalPayload?.createMode === true;
  const isEditMode = modalPayload?.editMode === true || isCreateMode;
  const project: ProjectListing | undefined = modalPayload?.project;

  // Form State for Create / Edit
  const [title, setTitle] = useState('');
  const [city, setCity] = useState<'Islamabad' | 'Lahore' | 'Karachi' | 'Rawalpindi' | 'Multan'>('Islamabad');
  const [specificLocation, setSpecificLocation] = useState('');
  const [developerName, setDeveloperName] = useState('');
  const [basePricePKR, setBasePricePKR] = useState(45000000);
  const [estimatedRentalYield, setEstimatedRentalYield] = useState(12.8);
  const [capitalAppreciationEst, setCapitalAppreciationEst] = useState(11.5);
  const [expectedCompletionDate, setExpectedCompletionDate] = useState('2028-06-30');
  const [propertyType, setPropertyType] = useState<PropertyType>('OFF_PLAN');
  const [paymentPlanType, setPaymentPlanType] = useState('20/80 Milestone Schedule');
  const [description, setDescription] = useState('');
  const [mainImage, setMainImage] = useState('/images/projects/islamabad-margalla.jpg');
  const [featuresText, setFeaturesText] = useState('Panoramic Views, 20% Booking, Heated Infinity Pool, High Security');
  const [milestones, setMilestones] = useState<PaymentMilestone[]>([
    { id: 'm-1', milestoneName: 'Token & Booking Deposit', percentageDue: 10, milestoneOrder: 1, estimatedDueDate: 'Immediate', description: 'Legal allotment and title reservation' },
    { id: 'm-2', milestoneName: 'Raft Foundation Cast', percentageDue: 10, milestoneOrder: 2, estimatedDueDate: 'Q1 2027', description: 'Civil engineering clearance' },
    { id: 'm-3', milestoneName: 'Mid-Height Slab Floor 15', percentageDue: 20, milestoneOrder: 3, estimatedDueDate: 'Q3 2027', description: 'Superstructure framework' },
    { id: 'm-4', milestoneName: 'Exterior Glass Glazing', percentageDue: 20, milestoneOrder: 4, estimatedDueDate: 'Q1 2028', description: 'Facade installation' },
    { id: 'm-5', milestoneName: 'Key Handover & Possession', percentageDue: 40, milestoneOrder: 5, estimatedDueDate: 'Q4 2028', description: 'Possession and occupancy registry' }
  ]);

  // Active sub-tab in View Mode
  const [viewTab, setViewTab] = useState<'overview' | 'milestones' | '3d-specs'>('overview');

  useEffect(() => {
    if (project && !isCreateMode) {
      setTitle(project.title);
      setCity(project.city);
      setSpecificLocation(project.specificLocation);
      setDeveloperName(project.developerName);
      setBasePricePKR(project.basePricePKR);
      setEstimatedRentalYield(project.estimatedRentalYield);
      setCapitalAppreciationEst(project.capitalAppreciationEst);
      setExpectedCompletionDate(project.expectedCompletionDate);
      setPropertyType(project.propertyType);
      setPaymentPlanType(project.paymentPlanType);
      setDescription(project.description);
      setMainImage(project.mainImage);
      setFeaturesText(project.features.join(', '));
      setMilestones(project.paymentMilestones);
    }
  }, [project, isCreateMode]);

  if (activeModal !== 'project-detail') return null;

  const handleSaveListing = (e: React.FormEvent) => {
    e.preventDefault();
    const featuresArray = featuresText.split(',').map((f) => f.trim()).filter(Boolean);

    if (isCreateMode) {
      addProject({
        title,
        slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        city,
        specificLocation,
        developerName: developerName || 'UrbanVista Verified Developer',
        basePricePKR: Number(basePricePKR),
        basePriceUSD: Math.round(Number(basePricePKR) / 278.5),
        estimatedRentalYield: Number(estimatedRentalYield),
        capitalAppreciationEst: Number(capitalAppreciationEst),
        expectedCompletionDate,
        propertyType,
        paymentPlanType,
        description,
        mainImage,
        mediaGallery: [mainImage],
        model3DType: 'tower',
        status: 'PUBLISHED',
        isFeatured: true,
        features: featuresArray,
        paymentMilestones: milestones,
        agentId: currentUser?.role === 'agent' ? currentUser.id : 'agent-1',
        agentName: currentUser?.name || 'Malik Hamza Khan',
        agentAgency: currentUser?.agencyName || 'Apex Capital Estates',
        agentAvatar: '/images/agents/agent-1.jpg',
        agentPhone: '+92 300 8594210'
      });
    } else if (project) {
      updateProject(project.id, {
        title,
        city,
        specificLocation,
        developerName,
        basePricePKR: Number(basePricePKR),
        basePriceUSD: Math.round(Number(basePricePKR) / 278.5),
        estimatedRentalYield: Number(estimatedRentalYield),
        capitalAppreciationEst: Number(capitalAppreciationEst),
        expectedCompletionDate,
        propertyType,
        paymentPlanType,
        description,
        mainImage,
        features: featuresArray,
        paymentMilestones: milestones
      });
    }
    closeModal();
  };

  const handleAddMilestone = () => {
    const newM: PaymentMilestone = {
      id: 'm-' + Date.now(),
      milestoneName: 'Custom Phase ' + (milestones.length + 1),
      percentageDue: 10,
      milestoneOrder: milestones.length + 1,
      estimatedDueDate: 'Future Phase',
      description: 'Milestone verified by structural consultant'
    };
    setMilestones([...milestones, newM]);
  };

  const handleUpdateMilestone = (index: number, field: keyof PaymentMilestone, value: any) => {
    const updated = [...milestones];
    (updated[index] as any)[field] = value;
    setMilestones(updated);
  };

  const handleDeleteMilestone = (index: number) => {
    setMilestones(milestones.filter((_, i) => i !== index));
  };

  const totalPercentage = milestones.reduce((acc, m) => acc + Number(m.percentageDue || 0), 0);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[92vh] shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 p-6 text-white flex items-center justify-between border-b border-teal-800/40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-600/40 text-teal-300 flex items-center justify-center border border-teal-500/30">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-teal-300 font-bold uppercase tracking-wider block">
                {isCreateMode ? 'Listing Creation Engine' : isEditMode ? 'Listing Editor' : 'Masterplan Viewport'}
              </span>
              <h3 className="font-extrabold text-lg text-white">
                {isCreateMode ? 'Publish New Luxury Development' : title || project?.title}
              </h3>
            </div>
          </div>

          <button
            onClick={closeModal}
            className="text-slate-400 hover:text-white p-1 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body: Toggle between View mode and Edit/Create mode */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 text-xs">
          {isEditMode ? (
            /* EDIT / CREATE FORM */
            <form onSubmit={handleSaveListing} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Project Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Margalla Vista Skyscraper Suites"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-600 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Target Major City</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value as any)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-600 font-medium"
                  >
                    <option value="Islamabad">Islamabad (Federal Capital)</option>
                    <option value="Lahore">Lahore (Punjab CBD)</option>
                    <option value="Karachi">Karachi (Sindh Waterfront)</option>
                    <option value="Multan">Multan (City of Saints & South Punjab)</option>
                    <option value="Rawalpindi">Rawalpindi (Twin City)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Specific Location Address</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sector F-10 / Margalla Avenue, Islamabad"
                    value={specificLocation}
                    onChange={(e) => setSpecificLocation(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-600 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Developer / Syndicate Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Signature Heights & Urban Developers"
                    value={developerName}
                    onChange={(e) => setDeveloperName(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-600 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Base Price in PKR (₨)</label>
                  <input
                    type="number"
                    required
                    step={500000}
                    value={basePricePKR}
                    onChange={(e) => setBasePricePKR(Number(e.target.value))}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-600 font-extrabold text-teal-800"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Estimated Annual Rental Yield %</label>
                  <input
                    type="number"
                    step={0.1}
                    value={estimatedRentalYield}
                    onChange={(e) => setEstimatedRentalYield(Number(e.target.value))}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-600 font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Expected Completion Date</label>
                  <input
                    type="date"
                    value={expectedCompletionDate}
                    onChange={(e) => setExpectedCompletionDate(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-600 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Property Asset Class</label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value as any)}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-600 font-medium"
                  >
                    <option value="OFF_PLAN">Off-Plan Milestone Plan</option>
                    <option value="RESIDENTIAL">Luxury Residential</option>
                    <option value="COMMERCIAL">Corporate CBD Office</option>
                    <option value="PENTHOUSE">Sky Penthouse</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Main Image Asset Path / URL</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={mainImage}
                    onChange={(e) => setMainImage(e.target.value)}
                    className="flex-1 px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-600 font-mono text-xs"
                  />
                  <div className="flex gap-1">
                    {['/images/projects/islamabad-margalla.jpg', '/images/projects/lahore-raya.jpg', '/images/projects/karachi-marina.jpg'].map((img, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setMainImage(img)}
                        className="px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded-lg text-[10px] font-bold"
                      >
                        Sample {i + 1}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Project Description & Architecture</label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-600 font-medium leading-relaxed"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Key Features (comma-separated)</label>
                <input
                  type="text"
                  value={featuresText}
                  onChange={(e) => setFeaturesText(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-600 font-medium"
                />
              </div>

              {/* Dynamic 20/80 Milestone Scheduler (PDF Requirement) */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">20/80 Milestone Payment Breakdown</h4>
                    <p className="text-[10px] text-slate-500">
                      Total Milestone Sum: <strong className={totalPercentage === 100 ? 'text-emerald-600' : 'text-rose-600'}>{totalPercentage}%</strong>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddMilestone}
                    className="px-3 py-1.5 bg-teal-700 hover:bg-teal-800 text-white rounded-lg font-bold text-xs flex items-center gap-1"
                  >
                    <Plus className="w-3 h-3" /> Add Phase
                  </button>
                </div>

                <div className="space-y-2">
                  {milestones.map((m, idx) => (
                    <div
                      key={m.id || idx}
                      className="p-3 bg-white rounded-xl border border-slate-200 grid grid-cols-1 md:grid-cols-12 gap-2 items-center"
                    >
                      <div className="md:col-span-4">
                        <input
                          type="text"
                          value={m.milestoneName}
                          onChange={(e) => handleUpdateMilestone(idx, 'milestoneName', e.target.value)}
                          placeholder="Phase Name"
                          className="w-full px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg font-semibold"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <div className="flex items-center gap-1">
                          <input
                            type="number"
                            value={m.percentageDue}
                            onChange={(e) => handleUpdateMilestone(idx, 'percentageDue', Number(e.target.value))}
                            className="w-full px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg font-bold text-teal-800"
                          />
                          <span className="text-slate-400 font-bold">%</span>
                        </div>
                      </div>
                      <div className="md:col-span-3">
                        <input
                          type="text"
                          value={m.estimatedDueDate}
                          onChange={(e) => handleUpdateMilestone(idx, 'estimatedDueDate', e.target.value)}
                          placeholder="Target Date"
                          className="w-full px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg text-slate-600"
                        />
                      </div>
                      <div className="md:col-span-2 text-right font-bold text-slate-700">
                        {formatPrice((basePricePKR * (m.percentageDue || 0)) / 100)}
                      </div>
                      <div className="md:col-span-1 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteMilestone(idx)}
                          className="p-1 text-rose-500 hover:text-rose-700"
                          title="Delete Phase"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-xl shadow-md flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>{isCreateMode ? 'Publish Listing' : 'Save Changes'}</span>
                </button>
              </div>
            </form>
          ) : project ? (
            /* VIEW MODE */
            <div className="space-y-6">
              {/* Media gallery banner */}
              <div className="relative h-72 md:h-80 rounded-3xl overflow-hidden shadow-md">
                <img
                  src={project.mainImage}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />

                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="px-3 py-1 bg-slate-900/90 text-white text-xs font-bold rounded-full">
                    {project.city}
                  </span>
                  <span className="px-3 py-1 bg-teal-600 text-white text-xs font-bold rounded-full">
                    {project.estimatedRentalYield}% Net Yield
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-xs text-teal-300 font-semibold">{project.developerName}</span>
                  <h2 className="text-2xl font-black">{project.title}</h2>
                  <p className="text-xs text-slate-300 font-mono mt-0.5">{project.specificLocation}</p>
                </div>
              </div>

              {/* Sub-tab navigation */}
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                {[
                  { id: 'overview', label: 'Asset Overview & Pricing' },
                  { id: 'milestones', label: '20/80 Milestone Schedule' },
                  { id: '3d-specs', label: '3D Architecture & Blueprint' }
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setViewTab(t.id as any)}
                    className={`px-4 py-1.5 rounded-xl font-bold transition-all ${
                      viewTab === t.id
                        ? 'bg-teal-700 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Tab 1: Overview */}
              {viewTab === 'overview' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 p-5 rounded-2xl border border-slate-200">
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">Starting Base Price</span>
                      <div className="text-xl font-black text-slate-900">{formatPrice(project.basePricePKR)}</div>
                      <span className="text-[10px] text-slate-500 font-mono">10% Booking Allocation</span>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">Projected Net Yield</span>
                      <div className="text-xl font-black text-teal-700">{project.estimatedRentalYield}% / yr</div>
                      <span className="text-[10px] text-emerald-600 font-bold">+{project.capitalAppreciationEst}% Appreciation</span>
                    </div>

                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">Handover Horizon</span>
                      <div className="text-xl font-black text-slate-900">{project.expectedCompletionDate}</div>
                      <span className="text-[10px] text-slate-500 font-semibold">{project.paymentPlanType}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-bold text-slate-900 text-sm">Architectural Description</h4>
                    <p className="text-slate-600 leading-relaxed text-xs">{project.description}</p>
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-900 text-sm mb-2">Verified Amenities & Features</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.features.map((feat, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 bg-teal-50 text-teal-900 font-semibold rounded-xl border border-teal-200 flex items-center gap-1.5"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-700" />
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 2: Milestone Schedule */}
              {viewTab === 'milestones' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-slate-900 text-sm">Developer Construction Linked Schedule</h4>
                    <span className="text-xs font-bold text-teal-800 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
                      {project.paymentPlanType}
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-bold">
                          <th className="p-3">Phase / Milestone</th>
                          <th className="p-3">Percentage Due</th>
                          <th className="p-3">Estimated Timeline</th>
                          <th className="p-3 text-right">Cash Outflow</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {project.paymentMilestones.map((m, idx) => (
                          <tr key={m.id || idx}>
                            <td className="p-3 font-bold text-slate-900">
                              <div>{m.milestoneName}</div>
                              {m.description && <div className="text-[10px] text-slate-400 font-normal">{m.description}</div>}
                            </td>
                            <td className="p-3 font-extrabold text-teal-700">{m.percentageDue}%</td>
                            <td className="p-3 text-slate-600 font-medium">{m.estimatedDueDate}</td>
                            <td className="p-3 text-right font-black text-slate-900">
                              {formatPrice((project.basePricePKR * m.percentageDue) / 100)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Tab 3: 3D Specs */}
              {viewTab === '3d-specs' && (
                <div className="space-y-4 bg-slate-900 text-white p-6 rounded-3xl border border-slate-800">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Compass className="w-5 h-5 text-teal-400" />
                      <h4 className="font-bold text-white text-sm">3D WebGL Architectural Topology</h4>
                    </div>
                    <span className="text-[10px] bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded-full border border-teal-500/30">
                      Hardware Accelerated 60 FPS
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    This project is linked to our interactive WebGL architectural renderer on the homepage hero canvas. You can inspect the structural elevations, solar daylighting, and spatial geometry in real time.
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div className="p-3 bg-slate-800 rounded-xl border border-slate-700">
                      <span className="text-[10px] text-slate-400 block">Zoning Code</span>
                      <span className="font-bold text-teal-300">{project.city} CDA/LDA Class-A</span>
                    </div>
                    <div className="p-3 bg-slate-800 rounded-xl border border-slate-700">
                      <span className="text-[10px] text-slate-400 block">Structural Frame</span>
                      <span className="font-bold text-white">Post-Tensioned Concrete</span>
                    </div>
                    <div className="p-3 bg-slate-800 rounded-xl border border-slate-700">
                      <span className="text-[10px] text-slate-400 block">Glazing Standard</span>
                      <span className="font-bold text-white">Double Acoustic Low-E</span>
                    </div>
                    <div className="p-3 bg-slate-800 rounded-xl border border-slate-700">
                      <span className="text-[10px] text-slate-400 block">Title Status</span>
                      <span className="font-bold text-emerald-400">100% Freehold NOC</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
                <div className="flex items-center gap-3">
                  <img
                    src={project.agentAvatar}
                    alt={project.agentName}
                    className="w-10 h-10 rounded-xl object-cover"
                  />
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block">Listing Agent</span>
                    <span className="font-bold text-slate-900 text-xs">{project.agentName}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      closeModal();
                      openModal('contact-agent', {
                        project,
                        agentId: project.agentId,
                        agentName: project.agentName
                      });
                    }}
                    className="px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-xl shadow-md flex items-center gap-1.5"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Inquire / Request Brochure</span>
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
