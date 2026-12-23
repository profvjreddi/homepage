import { Link } from 'react-router-dom';

function Join() {
  return (
    <div className="min-h-screen bg-surface">
      <div className="bg-gradient-to-br from-gray-50 to-surface">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <div className="mb-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-crimson text-white">
              For undergraduates
            </span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Undergraduate Research
          </h1>
          <div className="w-24 h-1 bg-crimson"></div>
          <p className="text-lg text-gray-700 mt-6 max-w-3xl">
            I strongly encourage undergraduates to do research with the group. If you are
            curious about the work, you are welcome to approach me or anyone in the group.
          </p>
          <p className="text-lg text-gray-600 mt-4 max-w-3xl">
            The projects that succeed are collaborations, and joining one means working on
            it every week, including the busy ones. Please do not join a lab only to list
            it on your CV.
          </p>
          <p className="text-lg text-gray-700 mt-8 max-w-3xl">
            Most students I talk to can explain why they want to join a group, but fewer
            can explain why they want to do research.
          </p>
          <blockquote className="mt-6 max-w-3xl border-l-4 border-crimson pl-6 py-2 text-lg text-gray-800 italic">
            You want to work on a question that does not have an answer in the back of
            the book.
          </blockquote>
          <p className="mt-4 max-w-3xl text-lg text-gray-700">
            Courses teach what is already known, and research is for students who want to
            go further.
          </p>
          <p className="mt-4 max-w-3xl text-sm text-gray-500">
            My post{' '}
            <Link
              to="/blog/undergraduate-research"
              className="text-crimson hover:text-crimson-dark font-medium not-italic"
            >
              Pick One Thing and Do It Well
            </Link>{' '}
            gives the same advice for undergraduate research in any group.
          </p>
        </div>
      </div>

      <div className="bg-surface">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">How a collaboration starts</h2>
          <p className="text-gray-600 mb-8 max-w-3xl">
            Three things should be in place before the work begins. You can start talking
            with the group before all three exist.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="bg-surface border border-gray-200 rounded-lg p-6 border-l-4 border-l-crimson">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">A project with a clear question</h3>
              <p className="text-gray-600">
                You should be able to name a project or a research question, even a rough
                one. Interest in the lab is a good reason to start a conversation, but the
                work needs a question before it can begin.
              </p>
            </div>
            <div className="bg-surface border border-gray-200 rounded-lg p-6 border-l-4 border-l-crimson">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">A mentor who has agreed</h3>
              <p className="text-gray-600">
                Someone in the group, often a PhD student, has to agree to work with you.
                You are welcome to approach potential mentors, but a friendly conversation
                does not mean that someone has agreed to mentor you.
              </p>
            </div>
            <div className="bg-surface border border-gray-200 rounded-lg p-6 border-l-4 border-l-crimson">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">An explicit agreement</h3>
              <p className="text-gray-600">
                Before you begin, agree with your mentor on weekly hours, what you hope to
                finish, and how long you will work together. Unclear expectations can cost
                both of you a semester.
              </p>
            </div>
          </div>

          <p className="text-gray-700 max-w-3xl">
            A conversation, a meeting, or occasional help with a project does not
            automatically give you lab membership, badge access, or authorship on a paper.
            Those come with a commitment to the work.
          </p>
        </div>
      </div>

      <div className="bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">What the work is like</h2>
          <div className="space-y-5 text-gray-700 max-w-3xl">
            <p>
              You should be responsible for a specific part of a project, even when you
              work closely with someone else.
            </p>
            <p>
              In research, things break and approaches fail. Staying with a problem
              through those setbacks is most of the job.
            </p>
            <p>
              You do not need to be an expert when you start. Curiosity, a willingness to
              learn, and showing up reliably matter more than how much you already know.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-surface">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Respect the people training you</h2>
          <p className="text-gray-700 max-w-3xl">
            PhD students and other mentors put many hours into training undergraduate
            researchers, and they have little time to spare. Communicate with your mentor,
            show up when expected, and follow through on what you said you would do.
          </p>
        </div>
      </div>

      <div className="bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to start</h2>
          <p className="text-gray-700 mb-4 max-w-3xl">
            Begin with the{' '}
            <Link to="/research" className="text-crimson hover:text-crimson-dark font-medium">
              research
            </Link>{' '}
            and recent{' '}
            <Link to="/publications" className="text-crimson hover:text-crimson-dark font-medium">
              publications
            </Link>
            . Then write to me, or to a group member you already know. I can direct you to
            the right person. A first email needs four things:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4 mb-6 max-w-3xl">
            <li>One line about who you are, such as your year, your major, and perhaps a course you took.</li>
            <li>One thing you read, used, or got stuck on, with a question about it. Any honest question is fine, however basic.</li>
            <li>How many hours per week you can give, this semester or over the summer.</li>
            <li>A CV.</li>
          </ul>
          <p className="text-gray-700 mb-4 max-w-3xl">
            Please do not send a general request to join the lab and do some work. If you
            do not have a question yet, read some of the group&apos;s work before you write.
            Send the email
            to{' '}
            <span className="text-crimson font-medium">
              <span>vj</span>
              <span style={{ display: 'none' }}>nospam</span>
              <span>@</span>
              <span style={{ display: 'none' }}>removethis</span>
              <span>eecs</span>
              <span>.</span>
              <span>harvard</span>
              <span>.</span>
              <span>edu</span>
            </span>{' '}
            instead of booking time through the scheduling link.
          </p>

          <div className="mt-10 pt-8 border-t border-gray-200 text-gray-600 max-w-3xl">
            <p>
              ETH students looking for a Master&apos;s thesis or semester project should start
              on the{' '}
              <Link to="/eth" className="text-eth hover:text-eth-dark font-medium">
                sabbatical page
              </Link>
              . PhD applicants should read the{' '}
              <Link to="/contact" className="text-crimson hover:text-crimson-dark font-medium">
                contact page
              </Link>{' '}
              and the post on{' '}
              <Link to="/blog/phd-expectations" className="text-crimson hover:text-crimson-dark font-medium">
                what is expected during a PhD
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Join;
