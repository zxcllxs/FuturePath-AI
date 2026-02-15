/**
 * FuturePath AI — Form handling, validation, and result rendering.
 */

(function () {
    'use strict';

    const FORM_ID = 'career-form';
    const form = document.getElementById(FORM_ID);

    if (form) {
        form.addEventListener('submit', handleSubmit);
    }

    function collectAnswers() {
        const names = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7'];
        const answers = {};
        for (const name of names) {
            const input = form.querySelector(`input[name="${name}"]:checked`);
            answers[name] = input ? input.value : '';
        }
        return answers;
    }

    function validateForm() {
        const careerSelect = document.getElementById('career-select');
        const career = careerSelect && careerSelect.value ? careerSelect.value.trim() : '';
        if (!career) {
            alert('Please select a career.');
            if (careerSelect) careerSelect.focus();
            return false;
        }
        const answers = collectAnswers();
        const missing = Object.keys(answers).filter(function (k) { return !answers[k]; });
        if (missing.length) {
            alert('Please answer all 7 personality questions.');
            const first = form.querySelector('input[name="' + missing[0] + '"]');
            if (first) first.closest('.quiz-question').scrollIntoView({ behavior: 'smooth' });
            return false;
        }
        return true;
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (!validateForm()) return;
        const careerSelect = document.getElementById('career-select');
        const career = careerSelect.value.trim();
        const answers = collectAnswers();
        const params = new URLSearchParams({
            career: career,
            data: encodeURIComponent(JSON.stringify(answers))
        });
        window.location.href = 'result.html?' + params.toString();
    }

    /**
     * Renders the full career result into the given container.
     * Called from result.html with the container, career name, result object, and answers.
     */
    window.renderCareerResult = function (container, careerName, result, answers) {
        container.innerHTML = '';

        var header = document.createElement('div');
        header.className = 'result-header';
        header.innerHTML = '<h1 class="result-career-title">' + escapeHtml(careerName.toUpperCase()) + ' — Your 5 Year Path</h1>';
        container.appendChild(header);

        var assessment = document.createElement('div');
        assessment.className = 'result-assessment';
        assessment.innerHTML =
            '<h3>📊 Overall Assessment</h3>' +
            '<div class="assessment-grid">' +
            '<div class="assessment-item"><span>Match Score</span><strong>' + result.matchScore + '/100</strong></div>' +
            '<div class="assessment-item"><span>Regret Probability</span><strong>' + result.regretProbability + '%</strong></div>' +
            '<div class="assessment-item"><span>Burnout Risk</span><strong>' + escapeHtml(result.burnoutRisk) + '</strong></div>' +
            '</div>';
        container.appendChild(assessment);

        (result.years || []).forEach(function (y) {
            var card = document.createElement('div');
            card.className = 'result-year-card';
            var salaryText = y.salaryMin === 0 && y.salaryMax === 0
                ? 'Variable / Bootstrapping'
                : '$' + formatNumber(y.salaryMin) + ' – $' + formatNumber(y.salaryMax);
            var stressBar = progressBar(y.stress, 10, 'stress');
            var satBar = progressBar(y.satisfaction, 10, 'satisfaction');
            var balanceBar = progressBar(y.workLifeBalance, 10, 'balance');
            card.innerHTML =
                '<h3>Year ' + y.year + ': ' + escapeHtml(y.title) + '</h3>' +
                '<div class="metric-row"><span class="metric-label">Monthly Salary</span><span class="metric-value">' + salaryText + '</span></div>' +
                '<div class="metric-row"><span class="metric-label">Stress Level</span>' + stressBar + '<span class="metric-value">' + y.stress + '/10</span></div>' +
                '<div class="metric-row"><span class="metric-label">Satisfaction</span>' + satBar + '<span class="metric-value">' + y.satisfaction + '/10</span></div>' +
                '<div class="metric-row"><span class="metric-label">Work-Life Balance</span>' + balanceBar + '<span class="metric-value">' + y.workLifeBalance + '/10</span></div>' +
                (y.keyChallenge ? '<div class="key-challenge"><strong>Key challenge:</strong> ' + escapeHtml(y.keyChallenge) + '</div>' : '');
            container.appendChild(card);
        });

        var warnings = document.createElement('div');
        warnings.className = 'result-warnings';
        warnings.innerHTML = '<h3>⚠️ Warning Signs</h3><ul>' +
            (result.warningSigns || []).map(function (s) { return '<li>' + escapeHtml(s) + '</li>'; }).join('') +
            '</ul>';
        container.appendChild(warnings);

        var success = document.createElement('div');
        success.className = 'result-success';
        success.innerHTML = '<h3>✅ Success Factors</h3><ul>' +
            (result.successFactors || []).map(function (s) { return '<li>' + escapeHtml(s) + '</li>'; }).join('') +
            '</ul>';
        container.appendChild(success);

        var summary = document.createElement('div');
        summary.className = 'result-assessment';
        summary.innerHTML =
            '<h3>Summary</h3>' +
            '<div class="result-summary">' +
            '<div class="summary-box"><span>5-Year Earnings</span><strong>~$' + formatNumber(result.fiveYearEarnings) + '</strong></div>' +
            '<div class="summary-box"><span>Regret Probability</span><strong>' + result.regretProbability + '%</strong></div>' +
            '</div>';
        container.appendChild(summary);
    };

    function progressBar(value, max, barClass) {
        var pct = Math.round((value / max) * 100);
        var wrap = document.createElement('div');
        wrap.className = 'metric-bar-wrap';
        var bar = document.createElement('div');
        bar.className = 'metric-bar ' + (barClass || '');
        bar.style.width = pct + '%';
        wrap.appendChild(bar);
        return wrap.outerHTML;
    }

    function formatNumber(n) {
        if (n >= 1000) return (n / 1000).toFixed(0) + ',' + (n % 1000 === 0 ? '000' : String(n % 1000).padStart(3, '0'));
        return String(n);
    }

    function escapeHtml(s) {
        if (!s) return '';
        var div = document.createElement('div');
        div.textContent = s;
        return div.innerHTML;
    }
})();
