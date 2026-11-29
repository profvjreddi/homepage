import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import ResearchMap from '../components/ResearchMap';

function Research() {
  const [expandedSections, setExpandedSections] = useState<string[]>([]);

  const toggleSection = (sectionId: string) => {
    setExpandedSections(prev => 
      prev.includes(sectionId) 
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const toggleAllSections = () => {
    const allSections = ['2024-present', '2019-2024', '2013-2018', '2008-2013', '2003-2008'];
    if (expandedSections.length === allSections.length) {
      setExpandedSections([]);
    } else {
      setExpandedSections(allSections);
    }
  };

  const allExpanded = expandedSections.length === 5;

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-6 py-12">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Research</h1>
            <div className="w-24 h-1 bg-[#A51C30]"></div>
            <p className="text-lg text-gray-600 mt-6 max-w-3xl">
              As AI moves into the physical world, safety and efficiency become hard requirements. My research builds the systems, architectures, and measurement infrastructure for Physical AI at the edge, spanning hardware-software co-design, efficient deployment, and rigorous evaluation.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <ResearchMap />
        </div>
      </div>

      <div className="bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-12">
          {/* Research Evolution */}
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Research Evolution</h2>
              <button
                onClick={toggleAllSections}
                className="inline-flex items-center text-sm text-[#A51C30] hover:text-[#8B1A2B] font-medium transition-colors border border-[#A51C30] hover:border-[#8B1A2B] px-3 py-2 rounded-lg"
              >
                <svg 
                  className={`w-4 h-4 mr-2 transition-transform ${allExpanded ? 'rotate-180' : ''}`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                {allExpanded ? 'Hide All Details' : 'Show All Details'}
              </button>
            </div>
            <p className="text-lg text-gray-600 mb-10 max-w-3xl">
              The only constant in computer systems is change. Each new generation of hardware and
              applications shifts which problems matter, and my research has moved with it, from
              dynamic compilers to microprocessor design, mobile computing, machine learning systems,
              and now Physical AI. What has stayed the same is the approach: build real systems,
              measure them honestly, and share the tools so others can build on them.
            </p>
            <div className="relative max-w-4xl mx-auto">
              {/* Timeline line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200"></div>
              
              <div className="space-y-12">
                {/* 2024-Present */}
                <motion.div 
                  className="relative"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="absolute left-2 top-8 flex flex-col items-center">
                    <div className="bg-[#A51C30] text-white text-xs font-bold px-3 py-2 rounded-lg shadow-sm">
                      2024
                    </div>
                  </div>
                  <div className="ml-20 bg-white rounded-xl shadow-lg border border-gray-100 p-8 hover:shadow-xl transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Physical AI Systems</h3>
                      </div>
                      <span className="text-xs text-white bg-[#A51C30] px-3 py-1 rounded-full font-medium">
                        Current Focus
                      </span>
                    </div>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      Robots, drones, and other machines that act in the world need computing that is safe, fast,
                      and frugal with energy. The group builds that computing and the benchmarks that measure it.
                    </p>
                    <button
                      onClick={() => toggleSection('2024-present')}
                      className="inline-flex items-center text-sm text-[#A51C30] hover:text-[#8B1A2B] font-medium transition-colors group"
                    >
                      <svg 
                        className={`w-4 h-4 mr-2 transition-transform ${expandedSections.includes('2024-present') ? 'rotate-90' : ''}`}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      Key Contributions
                    </button>
                    {expandedSections.includes('2024-present') && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-6 p-6 bg-gray-50 rounded-lg border border-gray-100"
                      >
                        <p className="text-sm text-gray-700 mb-4 italic font-medium">
                          <strong className="text-gray-900">Approach:</strong> Treat AI deployment as a full-stack systems problem, from how embodied and agentic AI systems execute to how their behavior is measured and which architectures keep them safe and efficient.
                        </p>
                        <ul className="text-sm text-gray-600 space-y-3">
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            Execution architectures for agentic AI: perception, reasoning, and action under real-time constraints
                          </li>
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            Measurement and evaluation infrastructure for embodied AI (extending MLPerf to agents, safety, reliability)
                          </li>
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            Hardware-software co-design for AI that operates in physical environments
                          </li>
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            Safety-efficiency tradeoffs and graceful degradation in autonomous systems
                          </li>
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            Deployment frameworks that bridge foundation models and real-world operation
                          </li>
                        </ul>
                      </motion.div>
                    )}
                  </div>
                </motion.div>

                {/* 2019-2024 */}
                <motion.div 
                  className="relative"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  <div className="absolute left-2 top-8 flex flex-col items-center">
                    <div className="bg-gray-600 text-white text-xs font-bold px-3 py-2 rounded-lg shadow-sm">
                      2019
                    </div>
                  </div>
                  <div className="ml-20 bg-white rounded-xl shadow-lg border border-gray-100 p-8 hover:shadow-xl transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Machine Learning Systems</h3>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      Brought machine learning inference to microcontrollers and other ultra-low-power devices, and
                      helped build MLPerf, the shared benchmarks that let anyone reproduce and compare ML system results.
                    </p>
                    <button
                      onClick={() => toggleSection('2019-2024')}
                      className="inline-flex items-center text-sm text-[#A51C30] hover:text-[#8B1A2B] font-medium transition-colors group"
                    >
                      <svg 
                        className={`w-4 h-4 mr-2 transition-transform ${expandedSections.includes('2019-2024') ? 'rotate-90' : ''}`}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      Key Contributions
                    </button>
                    {expandedSections.includes('2019-2024') && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-6 p-6 bg-gray-50 rounded-lg border border-gray-100"
                      >
                        <p className="text-sm text-gray-700 mb-4 italic font-medium">
                          <strong className="text-gray-900">Approach:</strong> Treated ML deployment as a full-stack systems problem, where runtime efficiency, hardware, and data quality matter as much as the model.
                        </p>
                        <ul className="text-sm text-gray-600 space-y-3">
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            TensorFlow Lite Micro, a widely adopted framework for embedded ML inference
                          </li>
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            MLPerf Tiny and Inference, setting industry-wide benchmarking standards
                          </li>
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            DataPerf, shifting focus to data quality as a central axis of performance
                          </li>
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            Compiler/runtime stacks for energy- and memory-constrained AI execution
                          </li>
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            Bridged ML and systems communities by translating research into industry-usable tooling and metrics
                          </li>
                        </ul>
                      </motion.div>
                    )}
                  </div>
                </motion.div>

                {/* 2013-2018 */}
                <motion.div 
                  className="relative"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <div className="absolute left-2 top-8 flex flex-col items-center">
                    <div className="bg-gray-600 text-white text-xs font-bold px-3 py-2 rounded-lg shadow-sm">
                      2013
                    </div>
                  </div>
                  <div className="ml-20 bg-white rounded-xl shadow-lg border border-gray-100 p-8 hover:shadow-xl transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Mobile & Embedded Computing</h3>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      Studied real-time performance and energy efficiency on mobile and embedded platforms, from web
                      browsing on phones to early work on computing for drones.
                    </p>
                    <button
                      onClick={() => toggleSection('2013-2018')}
                      className="inline-flex items-center text-sm text-[#A51C30] hover:text-[#8B1A2B] font-medium transition-colors group"
                    >
                      <svg 
                        className={`w-4 h-4 mr-2 transition-transform ${expandedSections.includes('2013-2018') ? 'rotate-90' : ''}`}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      Key Contributions
                    </button>
                    {expandedSections.includes('2013-2018') && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-6 p-6 bg-gray-50 rounded-lg border border-gray-100"
                      >
                        <p className="text-sm text-gray-700 mb-4 italic font-medium">
                          <strong className="text-gray-900">Approach:</strong> Treated energy and latency limits as design inputs rather than obstacles, and judged a system by whether it met the user's or the mission's deadline.
                        </p>
                        <ul className="text-sm text-gray-600 space-y-3">
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            Event-driven and reactive systems for deeply embedded platforms
                          </li>
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            Mobile browser execution stacks (e.g., WebKit, JavaScript scheduling) for user responsiveness
                          </li>
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            Latency-aware scheduling frameworks for heterogeneous mobile SoCs
                          </li>
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            Real-time compute pipelines for UAVs and autonomous systems under resource limits
                          </li>
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            Full-system power-performance tradeoffs in mobile and IoT use cases
                          </li>
                        </ul>
                      </motion.div>
                    )}
                  </div>
                </motion.div>

                {/* 2008-2013 */}
                <motion.div 
                  className="relative"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  <div className="absolute left-2 top-8 flex flex-col items-center">
                    <div className="bg-gray-600 text-white text-xs font-bold px-3 py-2 rounded-lg shadow-sm">
                      2008
                    </div>
                  </div>
                  <div className="ml-20 bg-white rounded-xl shadow-lg border border-gray-100 p-8 hover:shadow-xl transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Microprocessor Design</h3>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      Studied how processors fail under voltage noise and how to build reliable, energy-efficient
                      chips. The same questions returned when computing moved into phones, drones, and other
                      battery-powered machines.
                    </p>
                    <button
                      onClick={() => toggleSection('2008-2013')}
                      className="inline-flex items-center text-sm text-[#A51C30] hover:text-[#8B1A2B] font-medium transition-colors group"
                    >
                      <svg 
                        className={`w-4 h-4 mr-2 transition-transform ${expandedSections.includes('2008-2013') ? 'rotate-90' : ''}`}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      Key Contributions
                    </button>
                    {expandedSections.includes('2008-2013') && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-6 p-6 bg-gray-50 rounded-lg border border-gray-100"
                      >
                        <p className="text-sm text-gray-700 mb-4 italic font-medium">
                          <strong className="text-gray-900">Approach:</strong> Treated reliability and energy efficiency as a problem shared by the compiler, the runtime, and the hardware, so a chip could adapt as its workload and operating conditions changed.
                        </p>
                        <ul className="text-sm text-gray-600 space-y-3">
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            DVFS control strategies for multicore CPUs and GPUs under thermal and power constraints
                          </li>
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            Hardware variability (e.g., process variation, voltage noise) and its impact on execution quality
                          </li>
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            Compiler–architecture protocols for fault-aware instruction scheduling and state management
                          </li>
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            Graceful degradation mechanisms under energy and fault conditions
                          </li>
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            Reliability-performance-energy tradeoffs at the system level
                          </li>
                        </ul>
                      </motion.div>
                    )}
                  </div>
                </motion.div>

                {/* 2003-2008 */}
                <motion.div 
                  className="relative"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <div className="absolute left-2 top-8 flex flex-col items-center">
                    <div className="bg-gray-600 text-white text-xs font-bold px-3 py-2 rounded-lg shadow-sm">
                      2003
                    </div>
                  </div>
                  <div className="ml-20 bg-white rounded-xl shadow-lg border border-gray-100 p-8 hover:shadow-xl transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Compiler Technology</h3>
                      </div>
                    </div>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      Started with dynamic compilers and performance analysis, including the Pin instrumentation
                      tool, studying how software and hardware interact while a program runs.
                    </p>
                    <button
                      onClick={() => toggleSection('2003-2008')}
                      className="inline-flex items-center text-sm text-[#A51C30] hover:text-[#8B1A2B] font-medium transition-colors group"
                    >
                      <svg 
                        className={`w-4 h-4 mr-2 transition-transform ${expandedSections.includes('2003-2008') ? 'rotate-90' : ''}`}
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      Key Contributions
                    </button>
                    {expandedSections.includes('2003-2008') && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-6 p-6 bg-gray-50 rounded-lg border border-gray-100"
                      >
                        <p className="text-sm text-gray-700 mb-4 italic font-medium">
                          <strong className="text-gray-900">Approach:</strong> Treated compilation as work that continues while a program runs, with tools that watch runtime behavior and adapt to the hardware.
                        </p>
                        <ul className="text-sm text-gray-600 space-y-3">
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            Pin, a dynamic binary instrumentation framework widely used in research and industry
                          </li>
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            Persistent code caching to accelerate dynamic introspection and profiling
                          </li>
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            Hardware-aware code generation, enabling improved performance and architectural alignment
                          </li>
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            Tools that connected program analysis to hardware simulation and runtime feedback
                          </li>
                          <li className="flex items-start">
                            <div className="w-1.5 h-1.5 bg-[#A51C30] rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            Execution-time introspection to support adaptive program transformation
                          </li>
                        </ul>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="bg-white">
        <div className="max-w-4xl mx-auto px-6 py-12">
          {/* Working with the group */}
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Working with the Group</h2>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Undergraduates are welcome, and joining a project is a real commitment.
              Other collaborations, whether academic, industry, or visiting, are welcome too.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/join"
                className="inline-flex items-center justify-center bg-[#A51C30] text-white px-6 py-3 rounded-lg hover:bg-[#8B1A2B] transition-colors font-medium"
              >
                Undergraduate research
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center border border-gray-300 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Other collaborations
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Research;