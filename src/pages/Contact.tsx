import { Link } from "react-router-dom";
import { sabbatical } from "../data/ethSabbatical";
import ProfileLinks from "../components/ProfileLinks";

function Contact() {
  return (
    <div className="min-h-screen bg-surface">
      <div className="bg-gradient-to-br from-gray-50 to-surface">
        <div className="max-w-4xl mx-auto px-6 py-12">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact</h1>
            <div className="w-24 h-1 bg-crimson"></div>
            <p className="text-lg text-gray-600 mt-6">
              I read messages from students, researchers, industry partners, and journalists. The notes
              below make a useful reply more likely.
            </p>
          </div>

          {/* Current location */}
          <div className="bg-eth-50 border border-eth/20 rounded-lg p-6 mb-12">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="font-semibold text-gray-900 mb-1">
                  Currently on sabbatical at ETH Zurich ({sabbatical.period})
                </h2>
                <p className="text-gray-700 text-sm">
                  Email remains the best way to reach me. In-person meetings in Boston are limited
                  while I am away. ETH students looking for a Master&apos;s thesis or semester
                  project should start on the sabbatical page.
                </p>
              </div>
              <Link
                to="/eth"
                className="flex-shrink-0 inline-flex items-center px-5 py-2.5 bg-eth text-white text-sm font-medium rounded-lg hover:bg-eth-dark transition-colors"
              >
                ETH thesis projects
                <span className="ml-2" aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>

          {/* Undergraduate research */}
          <div className="bg-crimson/5 border border-crimson/15 rounded-lg p-6 mb-12">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="font-semibold text-gray-900 mb-1">
                  Undergraduate research
                </h2>
                <p className="text-gray-700 text-sm">
                  I strongly encourage undergraduates to work with the group. Please read
                  how collaborations start, and what we expect, before emailing me or a
                  PhD student. This is a real commitment, not a casual way to attach
                  yourself to a lab.
                </p>
              </div>
              <Link
                to="/join"
                className="flex-shrink-0 inline-flex items-center px-5 py-2.5 bg-crimson text-white text-sm font-medium rounded-lg hover:bg-crimson-dark transition-colors"
              >
                Working with the group
                <span className="ml-2" aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>

          {/* Contact Guidelines */}
          <div className="bg-crimson/5 rounded-lg p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Before You Reach Out</h2>
            <div className="space-y-4">
              <p className="text-gray-700">
                <strong>A specific message gets a specific answer.</strong> I receive many inquiries each day. Before writing:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
                <li>Review my research areas and recent publications</li>
                <li>Explore my teaching materials and course offerings</li>
                <li>Check if your question is already answered on this website</li>
                <li>Be specific about what you're looking for or how I can help</li>
              </ul>
              <p className="text-gray-700">
                <strong>I try to answer every message that shows its writer has read the site.</strong>
              </p>
            </div>
          </div>

          {/* Scheduling Meetings */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Schedule a Meeting</h2>
            <div className="bg-surface border border-gray-200 rounded-lg p-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="mb-6 md:mb-0 md:mr-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Book Time Directly</h3>
                  <p className="text-gray-700 mb-4">
                    To request a meeting, pick a time on my calendar. Undergraduates writing for the first
                    time should email instead.
                  </p>
                  <p className="text-sm text-gray-600">
                    Please include a brief agenda or purpose for our meeting when booking.
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <a 
                    href="https://fantastical.app/vjreddi" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-6 py-3 bg-crimson text-white font-medium rounded-lg hover:bg-crimson-dark transition-colors"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Schedule Meeting
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-12">
          {/* Contact Methods */}
          <div id="contact-methods" className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Methods</h2>
            <div className="grid md:grid-cols-3 gap-8">
              
              {/* Email */}
              <div className="bg-surface border border-gray-200 rounded-lg p-6 flex flex-col h-full">
                <div className="flex items-center mb-4">
                  <svg className="w-6 h-6 text-crimson mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <h3 className="text-lg font-semibold text-gray-900">Direct Email</h3>
                </div>
                <p className="text-gray-600 mb-4 flex-grow">
                  For research inquiries, collaboration opportunities, and general questions.
                </p>
                <div className="text-crimson hover:text-crimson-dark font-medium">
                  <span>vj</span>
                  <span style={{display: 'none'}}>nospam</span>
                  <span>@</span>
                  <span style={{display: 'none'}}>removethis</span>
                  <span>eecs</span>
                  <span>.</span>
                  <span>harvard</span>
                  <span>.</span>
                  <span>edu</span>
                </div>
              </div>

              {/* Administrative Contact */}
              <div className="bg-surface border border-gray-200 rounded-lg p-6 flex flex-col h-full">
                <div className="flex items-center mb-4">
                  <svg className="w-6 h-6 text-crimson mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <h3 className="text-lg font-semibold text-gray-900">Assistant</h3>
                </div>
                <div className="flex-grow">
                  <p className="text-gray-600 mb-2">
                    <strong>Mark Peterson</strong><br />
                    Administrative Coordinator
                  </p>
                  <p className="text-gray-600 mb-4">
                    For scheduling, logistics, and administrative matters.
                  </p>
                </div>
                <div className="text-crimson hover:text-crimson-dark font-medium">
                  <span>mpeterson1</span>
                  <span style={{display: 'none'}}>nospam</span>
                  <span>@</span>
                  <span style={{display: 'none'}}>removethis</span>
                  <span>g</span>
                  <span>.</span>
                  <span>harvard</span>
                  <span>.</span>
                  <span>edu</span>
                </div>
              </div>

              {/* Office */}
              <div className="bg-surface border border-gray-200 rounded-lg p-6 flex flex-col h-full">
                <div className="flex items-center mb-4">
                  <svg className="w-6 h-6 text-crimson mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <h3 className="text-lg font-semibold text-gray-900">Office</h3>
                </div>
                <div className="flex-grow">
                  <p className="text-gray-600 mb-2">
                    150 Western Ave, #5.305<br />
                    Boston, MA 02134<br />
                    Harvard University
                  </p>
                </div>
                <p className="text-sm text-gray-500">
                  On sabbatical at ETH Zurich through {sabbatical.period.split("\u2013")[1]}, so
                  please schedule in advance and expect most meetings to be remote
                </p>
              </div>
            </div>
            <div className="mt-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Elsewhere</h3>
              <ProfileLinks />
            </div>
          </div>

          {/* Inquiry Types */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Types of Inquiries</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold text-crimson mb-2">Prospective Students</h3>
                <p className="text-sm text-gray-600">
                  PhD, postdoc, and visiting researcher opportunities
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold text-crimson mb-2">Research Collaboration</h3>
                <p className="text-sm text-gray-600">
                  Academic partnerships and joint research projects
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold text-crimson mb-2">Industry Partnerships</h3>
                <p className="text-sm text-gray-600">
                  Consulting, advisory roles, and technology transfer
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold text-crimson mb-2">Speaking & Media</h3>
                <p className="text-sm text-gray-600">
                  Conference talks, interviews, and media requests
                </p>
              </div>
            </div>
          </div>

          {/* Response Expectations */}
          <div className="bg-gray-50 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Response Expectations</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">What to Expect</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• I aim to respond within one to two weeks</li>
                  <li>• Detailed inquiries receive priority</li>
                  <li>• I may suggest alternative resources if appropriate</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Making a Reply Easy</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Be specific about your request</li>
                  <li>• Include relevant background information</li>
                  <li>• Suggest two or three meeting times</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;