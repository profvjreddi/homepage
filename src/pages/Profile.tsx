import { Link } from "react-router-dom";
import { sabbatical } from "../data/ethSabbatical";

function ProfilePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto px-6 py-12">
          {/* Header */}
          <div className="mb-12">
            <div className="flex flex-col md:flex-row md:items-start md:space-x-8">
              {/* Header Text */}
              <div className="flex-grow">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Profile</h1>
                <div className="w-24 h-1 bg-[#A51C30] mb-4"></div>
                <div className="text-center md:text-left">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Prof. Vijay Janapa Reddi</h2>
                  <p className="text-lg text-gray-600 mb-1">Gordon McKay Professor</p>
                  <p className="text-gray-500">Harvard University School of Engineering and Applied Sciences</p>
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
              <div className="flex-shrink-0 mb-6 md:mb-0">
                <img
                  src="/images/profile.jpg"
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
              className="inline-flex items-center px-4 py-2 text-sm font-medium text-[#A51C30] border border-[#A51C30] rounded-md hover:bg-[#A51C30] hover:text-white transition-colors duration-200"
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
          <div className="prose prose-lg max-w-none">
            <div className="bg-gray-50 rounded-lg p-8 mb-8">
              <p className="text-lg leading-relaxed text-gray-700 mb-6">
                Prof. Vijay Janapa Reddi is a Gordon McKay Professor of Engineering and Applied Sciences at Harvard University, 
                where his research focuses on Physical AI: building the systems, architectures, and measurement infrastructure 
                for AI that operates in the real world. As AI moves into physical environments, his work addresses the 
                critical challenges of safety, efficiency, and rigorous evaluation. He is currently
                on sabbatical at ETH Zurich, hosted by the Department of Information Technology and
                Electrical Engineering (D-ITET), where he co-advises Master&apos;s theses and
                semester projects in machine learning systems and AI for system design.
              </p>
              
              <p className="text-lg leading-relaxed text-gray-700 mb-6">
                <strong>Janapa Reddi is widely recognized for his pioneering contributions to the field</strong>, including 
                developing the emerging field of Tiny Machine Learning (TinyML) and co-founding MLPerf as a founding member 
                and co-chair of the Inference Working Group, now the industry-standard benchmarking suite that evaluates 
                machine learning systems from megawatt to microwatt scales. 
                These foundational works have shaped how the industry approaches efficient AI deployment and performance measurement. 
                More recently, he has championed Architecture 2.0: using machine learning to design computer systems and chips, 
                with shared datasets, models, and evaluations such as QuArch.
              </p>

              <p className="text-lg leading-relaxed text-gray-700 mb-6">
                In addition to his academic role, he is deeply involved in shaping the future of machine learning 
                and edge AI technologies. He serves as Vice President and co-founder of MLCommons, a nonprofit organization 
                dedicated to accelerating machine learning innovation. He also serves on the board of directors of the 
                EDGE AI Foundation, fostering academic-industry partnerships at the edge of AI.
              </p>

              <p className="text-lg leading-relaxed text-gray-700">
                Janapa Reddi is passionate about expanding access to applied machine learning and promoting diversity in STEM. 
                His open-source, two-volume textbook <a href="https://mlsysbook.ai" target="_blank" rel="noopener noreferrer" className="text-[#A51C30] hover:text-[#8B1A2B] font-medium">"Machine Learning Systems"</a> (Harvard &amp; MIT Press) is widely adopted by institutions worldwide, 
                and his <a href="https://www.edx.org/professional-certificate/harvardx-tiny-machine-learning" target="_blank" rel="noopener noreferrer" className="text-[#A51C30] hover:text-[#8B1A2B] font-medium">Tiny Machine Learning (TinyML) series on edX</a> has trained over 100,000 students globally, 
                democratizing access to cutting-edge AI education.
              </p>
            </div>

            {/* Pioneering Contributions Section */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Pioneering Contributions</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="font-semibold text-[#A51C30] mb-2">Tiny Machine Learning (TinyML)</h3>
                  <p className="text-gray-600">Developed and pioneered the field of TinyML, enabling AI on ultra-low-power devices and IoT systems.</p>
                </div>
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="font-semibold text-[#A51C30] mb-2">MLPerf Benchmarks</h3>
                  <p className="text-gray-600">Founding member and co-chair of the Inference Working Group, building the industry-standard benchmarking suite for ML systems across all scales.</p>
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
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">MLCommons</h3>
                  <p className="text-gray-600">Vice President and Co-founder</p>
                </div>
                <div className="bg-white border border-gray-200 rounded-lg p-6">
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
          <div className="bg-[#A51C30]/5 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact & CV</h2>
            <div className="space-y-4">
              <div>
                <p className="text-gray-700 mb-4">
                  For detailed information about publications, awards, and professional experience, 
                  please refer to my curriculum vitae.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="/documents/cv.pdf" 
                  className="inline-flex items-center px-6 py-3 bg-[#A51C30] text-white font-medium rounded-lg hover:bg-[#8B1A2B] transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download CV
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center px-6 py-3 border border-[#A51C30] text-[#A51C30] font-medium rounded-lg hover:bg-[#A51C30]/5 transition-colors"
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