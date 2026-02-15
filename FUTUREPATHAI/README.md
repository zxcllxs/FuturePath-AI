# FuturePath AI

**See your career before you choose it.**

A career simulator that shows users a detailed 5-year career path with salary, stress, satisfaction, work-life balance, warning signs, and regret probability.

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript (vanilla, no frameworks)
- **Styling:** Modern gradient UI (blue to purple), card layouts, responsive design
- **Data:** Hardcoded career paths in `responses.js` (no API required)

## File Structure

```
futurepath-ai/
├── index.html      # Landing page: hero, career dropdown, 7-question quiz
├── result.html     # Results page: 5-year path visualization
├── styles.css      # Global styles, gradients, cards, typography
├── script.js       # Form validation, quiz collection, result rendering
├── responses.js    # Hardcoded 5-year paths for all 10 careers
└── README.md       # This file
```

## How to Run

1. Open `index.html` in a modern browser (Chrome, Firefox, Edge, Safari), or
2. Serve the folder with any static server, e.g.:
   - `npx serve .`
   - `python -m http.server 8000`
   - VS Code “Live Server” extension

No build step or API keys required.

## Features

- **10 careers:** Software Developer, Doctor, Teacher, Lawyer, Marketing Manager, Entrepreneur, Designer, Data Scientist, Content Creator, Engineer
- **7-question personality quiz:** Priority, stress tolerance, personality type, learning commitment, work-life balance, competition comfort, stability vs risk
- **5-year path per career:** Year-by-year title, salary range, stress/satisfaction/balance (1–10), key challenge
- **Overall assessment:** Match score (0–100), regret probability (%), burnout risk
- **Warning signs & success factors** for each career
- **5-year total earnings** and regret probability on the result page

## Optional: OpenAI API

To use live AI-generated paths instead of hardcoded data:

1. Add an optional backend (e.g. Node.js) that calls the OpenAI API.
2. Keep `responses.js` as fallback when the API is unavailable or not configured.
3. In `script.js`, you could branch: if an API key is set, call `generateCareerPath(career, answers)` and parse the response; otherwise use `getCareerResponse(career, answers)` from `responses.js`.

Never commit API keys; use environment variables or a backend proxy.

## License

Use and modify as you like for your project.
