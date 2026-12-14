const search = document.getElementById('answer-search');
const topic = document.getElementById('answer-topic');
const count = document.getElementById('answer-count');
const answers = [...document.querySelectorAll('.library-card')];

function filterAnswers() {
  const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let matches = 0;
  for (const answer of answers) {
    const text = answer.textContent.toLowerCase();
    answer.hidden = (topic.value && answer.dataset.topic !== topic.value) ||
      !terms.every(term => text.includes(term));
    if (!answer.hidden) matches++;
  }
  count.textContent = matches ? `${matches} ${matches === 1 ? 'answer' : 'answers'}` : 'No answers match your search.';
}

search.addEventListener('input', filterAnswers);
topic.addEventListener('change', filterAnswers);
search.closest('.library-controls').hidden = false;
filterAnswers();
