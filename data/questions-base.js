// Question helper. Q(domain, topic, text, options, answer, explanation)
// answer: index (single) or array of indexes (multi-select). Options are shuffled at runtime.
window.QUESTIONS = window.QUESTIONS || [];
window.Q = function (domain, topic, text, options, answer, explanation, set = 1, source = 'Original question written from AWS documentation and the DEA-C01 exam guide') {
  const multi = Array.isArray(answer);
  const n = window.QUESTIONS.filter(q => q.domain === domain).length + 1;
  window.QUESTIONS.push({
    id: domain.toLowerCase() + '-' + String(n).padStart(3, '0'),
    domain, topic, set, type: multi ? 'multi' : 'single',
    question: text, options, answer: multi ? answer : [answer],
    explanation, source
  });
};
window.DOMAINS = {
  D1: 'Data Ingestion and Transformation',
  D2: 'Data Store Management',
  D3: 'Data Operations and Support',
  D4: 'Data Security and Governance'
};
