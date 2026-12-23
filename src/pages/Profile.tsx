import { Link } from "react-router-dom";
import { sabbatical } from "../data/ethSabbatical";

function ProfilePage() {
  return (
    <div className="min-h-screen bg-surface">
      <div className="bg-gradient-to-br from-gray-50 to-surface">
        <div className="max-w-4xl mx-auto px-6 py-12">
          {/* Header */}
          <div className="mb-8 md:mb-12">
            <div className="flex flex-col md:flex-row md:items-start md:space-x-8">
              {/* Header Text */}
              <div className="flex-grow">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">About</h1>
                <div className="w-24 h-1 bg-crimson mb-4"></div>
                <div className="text-center md:text-left">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Prof. Vijay Janapa Reddi</h2>
                  <p className="text-lg text-gray-600 mb-1">Gordon McKay Professor</p>
                  <p className="text-gray-500">Harvard John A. Paulson School of Engineering and Applied Sciences</p>
                  <Link
                    to="/eth"
                    className="inline-flex items-center mt-3 px-3 py-1 rounded-full text-sm font-medium bg-eth/10 text-eth hover:bg-eth/20 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-eth mr-2" aria-hidden="true"></span>
                    On sabbatical at ETH Zurich, {sabbatical.period}
                  </Link>
                </div>
              </div>
              
              {/* Photo */}
              <div className="flex-shrink-0 self-center md:self-auto mt-6 md:mt-0">
                <img
                  src="/images/profile-256.webp"
                  width={256}
                  height={320}
                  alt="Prof. Vijay Janapa Reddi"
                  className="w-32 h-32 rounded-xl object-cover shadow-md"
                />
              </div>
            </div>
          </div>

          {/* Subtle CV Download */}
          <div className="text-center mb-8">
            <a 
              href="/documents/cv.pdf" 
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-crimson border border-crimson rounded-md hover:bg-crimson hover:text-white transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download CV
            </a>
          </div>

          {/* Main Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <div className="bg-gray-50 rounded-lg p-5 sm:p-8 mb-8">
              <p className="text-lg leading-relaxed text-gray-700 mb-6">
                Vijay Janapa Reddi is a Gordon McKay Professor of Electrical and Computer Engineering at Harvard
                University. His group builds the systems, computer architectures, and measurement
                infrastructure for AI that operates in the physical world, where safety and energy are hard
                limits. He is on sabbatical at ETH Zurich for 2026–2027, hosted by the Department of
                Information Technology and Electrical Engineering (D-ITET), where he co-advises
                Master&apos;s theses and semester projects in machine learning systems and AI for system
                design.
              </p>
              
              <p className="text-lg leading-relaxed text-gray-700 mb-6">
                Janapa Reddi helped start MLPerf as a founding member and co-chaired its Inference Working
                Group. MLPerf is now the benchmark suite the industry uses to compare machine learning
                systems, from datacenter accelerators to microcontrollers. He also helped turn TinyML into a
                field, through the MLPerf Tiny benchmark, the TensorFlow Lite Micro paper, and the HarvardX
                TinyML course series. His current work, Architecture 2.0, uses machine learning to design
                computer systems and chips, with shared datasets and evaluations such as QuArch.
              </p>

              <p className="text-lg leading-relaxed text-gray-700 mb-6">
                He is Vice President and a co-founder of MLCommons, the nonprofit that runs MLPerf, and
                serves on the board of directors of the EDGE AI Foundation.
              </p>

              <p className="text-lg leading-relaxed text-gray-700">
                He writes and teaches in the open. His two-volume textbook{' '}
                <a href="https://mlsysbook.ai" target="_blank" rel="noopener noreferrer" className="text-crimson hover:text-crimson-dark font-medium"><em>Machine Learning Systems</em></a>{' '}
                (Harvard &amp; MIT Press) is free to read online, and his{' '}
                <a href="https://www.edx.org/professional-certificate/harvardx-tiny-machine-learning" target="_blank" rel="noopener noreferrer" className="text-crimson hover:text-crimson-dark font-medium">TinyML series on edX</a>{' '}
                has reached more than 100,000 learners.
              </p>
            </div>

            {/* Selected Contributions Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Selected Contributions</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-surface border border-gray-200 rounded-lg p-6">
                  <h3 className="font-semibold text-crimson mb-2">Tiny Machine Learning (TinyML)</h3>
                  <p className="text-gray-600">Co-created MLPerf Tiny and the HarvardX TinyML series, which brought machine learning on microcontrollers into courses and labs.</p>
                </div>
                <div className="bg-surface border border-gray-200 rounded-lg p-6">
                  <h3 className="font-semibold text-crimson mb-2">MLPerf Benchmarks</h3>
                  <p className="text-gray-600">Founding member of MLPerf and co-chair of its Inference Working Group.</p>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Education</h2>
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:justify-between">
                  <span className="font-semibold text-gray-900">Ph.D. in Computer Science</span>
                  <span className="text-gray-600">Harvard University</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between">
                  <span className="font-semibold text-gray-900">M.S. in Electrical and Computer Engineering</span>
                  <span className="text-gray-600">University of Colorado at Boulder</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between">
                  <span className="font-semibold text-gray-900">B.S. in Computer Engineering</span>
                  <span className="text-gray-600">Santa Clara University</span>
                </div>
              </div>
            </div>

            {/* Key Roles */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Key Roles</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-surface border border-gray-200 rounded-lg p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">MLCommons</h3>
                  <p className="text-gray-600">Vice President and Co-founder</p>
                </div>
                <div className="bg-surface border border-gray-200 rounded-lg p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">EDGE AI Foundation</h3>
                  <p className="text-gray-600">Board of Directors</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-12">
          {/* Contact Information */}
          <div className="bg-crimson/5 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact & CV</h2>
            <div className="space-y-4">
              <div>
                <p className="text-gray-700 mb-4">
                The CV lists publications, awards, and professional experience.
              </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="/documents/cv.pdf" 
                  className="inline-flex items-center px-6 py-3 bg-crimson text-white font-medium rounded-lg hover:bg-crimson-dark transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download CV
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center px-6 py-3 border border-crimson text-crimson font-medium rounded-lg hover:bg-crimson/5 transition-colors"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;