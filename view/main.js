var responseForm = document.getElementById('responseForm');
var loadedForm = null;

function showMessage(message, title) {
    var box = document.getElementById('messageBox');
    document.getElementById('messageTitle').textContent = title || 'Something needs attention';
    document.getElementById('messageText').textContent = message;
    box.classList.remove('hidden');
    document.getElementById('messageClose').focus();
}

document.getElementById('messageClose').addEventListener('click', function() { document.getElementById('messageBox').classList.add('hidden'); });
document.getElementById('messageBox').addEventListener('click', function(e) { if (e.target === this) this.classList.add('hidden'); });

async function requestForm(action, data) {
    var response = await fetch('../api.php?action=' + encodeURIComponent(action), {
        method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data || {})
    });
    var responseText = await response.text();
    var result;
    try {
        result = JSON.parse(responseText);
    } catch (error) {
        throw new Error('The server returned an invalid response. Check the PHP server output for the underlying error.');
    }
    if (!response.ok || result.error) throw new Error(result.error || 'Unable to load this form.');
    return result;
}

function makeQuestion(question) {
    var section = document.createElement('section');
    if (question.type === 'section') {
        section.className = 'sections titleSec sectionTitle';
        var sectionTitle = document.createElement('h2'); sectionTitle.textContent = question.prompt; section.appendChild(sectionTitle);
        if (question.description) { var sectionDescription = document.createElement('p'); sectionDescription.textContent = question.description; section.appendChild(sectionDescription); }
        responseForm.appendChild(section);
        return;
    }
    section.className = 'sections respondentQuestion';
    section.dataset.questionId = question.id;
    var title = document.createElement('h3');
    title.textContent = question.prompt + (question.required ? ' *' : '');
    section.appendChild(title);
    if (loadedForm && loadedForm.quiz_mode) {
        var points = document.createElement('p');
        points.className = 'questionPoints';
        points.textContent = question.points + (Number(question.points) === 1 ? ' point' : ' points');
        points.style.cssText = 'margin: -6px 0 12px;color:#666;font-size:0.92em;';
        section.appendChild(points);
    }
    if (question.description) {
        var description = document.createElement('p');
        description.textContent = question.description;
        section.appendChild(description);
    }

    if (['multiple_choice', 'checkboxes', 'dropdown'].includes(question.type)) {
        if (question.type === 'dropdown') {
            var select = document.createElement('select');
            select.className = 'respondentInput';
            var blank = document.createElement('option'); blank.value = ''; blank.textContent = 'Choose an option'; select.appendChild(blank);
            question.options.forEach(function(option) {
                var item = document.createElement('option'); item.value = option; item.textContent = option; select.appendChild(item);
            });
            section.appendChild(select);
        } else {
            question.options.forEach(function(option) {
                var label = document.createElement('label');
                label.style.display = 'block'; label.style.margin = '12px 0';
                var input = document.createElement('input');
                input.type = question.type === 'checkboxes' ? 'checkbox' : 'radio';
                input.name = question.id; input.value = option;
                if (question.type === 'multiple_choice' && !question.required) {
                    input.addEventListener('click', function() {
                        if (input.dataset.selected === 'true') {
                            input.checked = false;
                            input.dataset.selected = 'false';
                        } else {
                            section.querySelectorAll('input[type="radio"]').forEach(function(radio) {
                                radio.dataset.selected = 'false';
                            });
                            input.dataset.selected = 'true';
                        }
                    });
                }
                label.appendChild(input); label.appendChild(document.createTextNode(' ' + option));
                section.appendChild(label);
            });
        }
    } else {
        var input = document.createElement(question.type === 'paragraph' ? 'textarea' : 'input');
        input.className = 'respondentInput';
        input.type = 'text';
        input.placeholder = question.type === 'paragraph' ? 'Your answer' : 'Short answer';
        input.style.cssText = 'box-sizing:border-box;width:100%;max-width:650px;padding:11px;border:1px solid #d2d4df;border-radius:6px;';
        section.appendChild(input);
    }
    responseForm.appendChild(section);
}

function collectAnswers() {
    var answers = [];
    var valid = true;
    document.querySelectorAll('.respondentQuestion').forEach(function(section) {
        var question = loadedForm.questions.find(function(q) { return q.id === section.dataset.questionId; });
        if (!question || question.type === 'section') return;
        var answer = null;
        if (question.type === 'multiple_choice') {
            var checked = section.querySelector('input[type="radio"]:checked');
            answer = checked ? checked.value : null;
        } else if (question.type === 'checkboxes') {
            answer = Array.from(section.querySelectorAll('input[type="checkbox"]:checked')).map(function(input) { return input.value; });
        } else if (question.type === 'dropdown') {
            answer = section.querySelector('select').value;
        } else {
            answer = section.querySelector('.respondentInput').value.trim();
        }
        if (question.required && (answer === null || answer === '' || (Array.isArray(answer) && answer.length === 0))) {
            valid = false;
            section.scrollIntoView({behavior: 'smooth', block: 'center'});
            section.style.borderLeftColor = '#d33';
        } else {
            section.style.borderLeftColor = 'transparent';
        }
        answers.push({question_id: question.id, answer: answer});
    });
    return valid ? answers : null;
}

function showResult(result) {
    responseForm.classList.add('hidden');
    var area = document.getElementById('resultArea');
    area.classList.remove('hidden');
    area.innerHTML = '';
    var heading = document.createElement('h2');
    heading.textContent = 'Response submitted'; area.appendChild(heading);
    if (result.quiz_mode) {
        var score = document.createElement('p');
        score.textContent = 'Your score: ' + result.score + ' / ' + result.max_score;
        area.appendChild(score);
        result.feedback.forEach(function(item) {
            var question = loadedForm.questions.find(function(q) { return q.id === item.question_id; });
            var block = document.createElement('div');
            block.style.cssText = 'padding:12px;margin:10px 0;border-radius:7px;background:#f5f6fa;';
            var label = document.createElement('strong');
            label.textContent = question ? question.prompt : 'Question';
            var status = document.createElement('p');
            status.textContent = item.is_correct ? 'Correct' : 'Incorrect';
            status.style.color = item.is_correct ? '#187a43' : '#b3261e';
            block.appendChild(label); block.appendChild(status);
            if (item.correct_answers && item.correct_answers.length) {
                var correct = document.createElement('p');
                correct.textContent = 'Correct answer: ' + item.correct_answers.join(', ');
                block.appendChild(correct);
            }
            area.appendChild(block);
        });
    } else {
        var message = document.createElement('p'); message.textContent = 'Thanks for submitting your response.'; area.appendChild(message);
    }
}

responseForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    var answers = collectAnswers();
    if (!answers) { showMessage('Please answer all required questions.'); return; }
    var button = responseForm.querySelector('button[type="submit"]');
    button.disabled = true; button.textContent = 'Submitting...';
    try {
        var result = await requestForm('submit', {slug: formSlug, answers: answers});
        showResult(result);
    } catch (error) {
        showMessage(error.message, 'Submission failed'); button.disabled = false; button.textContent = 'Submit';
    }
});

async function loadForm() {
    try {
        var result = await requestForm('public_form', {slug: formSlug});
        loadedForm = result.form;
        document.title = loadedForm.title + ' - Formly';
        document.getElementById('formTitle').textContent = loadedForm.title;
        document.getElementById('formDescription').textContent = loadedForm.description || '';
        loadedForm.questions.forEach(makeQuestion);
        var submit = document.createElement('button');
        submit.type = 'submit'; submit.className = 'btn primaryBtn'; submit.textContent = 'Submit';
        var submitArea = document.createElement('section'); submitArea.className = 'sections';
        submitArea.appendChild(submit); responseForm.appendChild(submitArea);
    } catch (error) {
        document.getElementById('formTitle').textContent = 'Form unavailable';
        document.getElementById('formDescription').textContent = error.message;
        responseForm.remove();
    }
}

if (formSlug) loadForm();
else document.getElementById('formTitle').textContent = 'Invalid form link';
