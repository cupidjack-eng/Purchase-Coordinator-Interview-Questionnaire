export default function PurchaseCoordinatorInterview() {
  const questions = [
    {
      section: 'Communication Skills',
      question: 'Tell me about yourself.',
      answer:
        'Candidate should explain experience, procurement coordination skills, communication ability, and organizational strengths clearly and confidently.',
    },
    {
      section: 'Communication Skills',
      question: 'How do you handle delayed suppliers?',
      answer:
        'Candidate should mention professional follow-up, escalation if required, and maintaining vendor relationships.',
    },
    {
      section: 'Excel Skills',
      question: 'What is VLOOKUP used for?',
      answer:
        'Used to search for a value in a table and return related information from another column.',
    },
    {
      section: 'Excel Skills',
      question: 'What is a Pivot Table?',
      answer:
        'A Pivot Table helps summarize and analyze large amounts of data quickly.',
    },
    {
      section: 'Word Skills',
      question: 'What documents have you prepared in Word?',
      answer:
        'Letters, MOMs, reports, quotations, vendor communication, and official documents.',
    },
    {
      section: 'PowerPoint Skills',
      question: 'What makes a good PPT presentation?',
      answer:
        'Clear structure, minimal text, proper formatting, and visual charts/tables.',
    },
    {
      section: 'Report Creation',
      question: 'What reports are commonly prepared in procurement?',
      answer:
        'Pending PO reports, vendor performance reports, procurement summaries, and delivery tracking reports.',
    },
    {
      section: 'Computer Knowledge',
      question: 'Which ERP systems have you used?',
      answer:
        'SAP, Tally, Oracle, Dynamics, or any procurement-related ERP systems.',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-8">
        <h1 className="text-4xl font-bold mb-2 text-center">
          Purchase Coordinator Interview Panel
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Interactive Interview Questionnaire & Evaluation Session
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <input
            className="border rounded-2xl p-3"
            placeholder="Candidate Name"
          />
          <input
            className="border rounded-2xl p-3"
            placeholder="Position Applied"
          />
          <input
            className="border rounded-2xl p-3"
            placeholder="Experience"
          />
          <input
            className="border rounded-2xl p-3"
            placeholder="Interviewer Name"
          />
        </div>

        <div className="space-y-6">
          {questions.map((q, index) => (
            <div
              key={index}
              className="border rounded-3xl p-6 shadow-sm bg-gray-50"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="text-sm bg-black text-white px-3 py-1 rounded-full">
                  {q.section}
                </span>
                <span className="text-gray-500">Q{index + 1}</span>
              </div>

              <h2 className="text-xl font-semibold mb-3">{q.question}</h2>

              <details className="mb-4">
                <summary className="cursor-pointer text-blue-600 font-medium">
                  View Expected Answer
                </summary>
                <p className="mt-3 text-gray-700">{q.answer}</p>
              </details>

              <textarea
                className="w-full border rounded-2xl p-4 min-h-[120px]"
                placeholder="Write candidate response and notes here..."
              />

              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-4">
                {[1, 2, 3, 4, 5].map((score) => (
                  <button
                    key={score}
                    className="border rounded-2xl py-2 hover:bg-black hover:text-white transition"
                  >
                    Rate {score}/5
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t pt-8">
          <h2 className="text-2xl font-bold mb-4">Final Evaluation</h2>

          <textarea
            className="w-full border rounded-2xl p-4 min-h-[150px] mb-6"
            placeholder="Final interviewer comments..."
          />

          <div className="flex flex-wrap gap-4">
            <button className="bg-green-600 text-white px-6 py-3 rounded-2xl shadow-lg hover:scale-105 transition">
              Select Candidate
            </button>
            <button className="bg-yellow-500 text-white px-6 py-3 rounded-2xl shadow-lg hover:scale-105 transition">
              Hold Candidate
            </button>
            <button className="bg-red-600 text-white px-6 py-3 rounded-2xl shadow-lg hover:scale-105 transition">
              Reject Candidate
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
