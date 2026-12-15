# FireForm Website

[![Digital Public Good](https://img.shields.io/badge/Digital_Public_Good-recognized-blue.svg)](https://fireform-core.github.io/fireform-website/dpg.html)

The public website for **FireForm**, a recognized Digital Public Good and 1st place winner of the Reboot the Earth hackathon, hosted by the United Nations and UC Santa Cruz. Salesforce provided project mentorship.

This repository contains the static website only. For the app, see the [backend](https://github.com/fireform-core/fireform-backend) and [desktop app](https://github.com/fireform-core/fireform-frontend) repositories.

---

## About FireForm

FireForm is an open-source, local-first tool for first responders: **report once, file everywhere**. Responders often have to file the same incident on several agencies' forms. With FireForm:

1. You type or dictate one description of the incident.
2. A language model extracts the values for each form field. By default this is a local model (Ollama, `qwen2.5:3b`); llama.cpp, a custom OpenAI-compatible server, or optional cloud providers (Gemini, OpenAI, Anthropic, with your own API key) can be used instead.
3. FireForm fills your PDF forms (ICS 201 to 213 are included, or any fillable PDF you add), and you review the result before using it.

With the default setup, FireForm processes incident reports on your computer. Choosing a cloud provider or a custom server on another machine sends incident text and form fields to that service. Weather and address lookups send location data. The first run downloads the model.

---

## What This Repo Contains

Plain HTML/CSS/JS, no build step.

| File | Description |
|---|---|
| `index.html` | Landing page: how it works (real app screenshots), team, Digital Public Good, join us |
| `download.html` | Downloads for macOS, Windows and Linux, requirements and first-time setup |
| `dpg.html` | Digital Public Good and UN Sustainable Development Goal (SDG) relevance |
| `privacy.html` | Privacy policy: local by default, and when data can leave the computer |
| `terms.html` | Terms of service |
| `styles.css` | Shared stylesheet |
| `script.js` | Mobile navigation, animated sample forms, Studio walkthrough and image viewer |
| `assets/` | App icon, organization logos, team images, Studio screenshots, local font and license files |

The Classic homepage animates two illustrative form excerpts (ICS 201 and ICS 209) with sample data. This runs in the browser without a model or microphone. The animation starts paused with completed fields when the visitor prefers reduced motion.

The Studio walkthrough uses 4880 × 2720 screenshots of the desktop app with a sample incident and a replayed fill. Update the development build number in the caption when replacing the images. The download page separately tracks the published release. Check installer names, sizes and links against [GitHub Releases](https://github.com/fireform-core/fireform-frontend/releases) when updating that page.

---

## Running Locally

No build step is required — this is a plain static site.

```bash
# Clone the repository
git clone https://github.com/fireform-core/fireform-website.git
cd fireform-website

# Open directly in your browser
open index.html
```

To serve it with a local HTTP server (recommended to avoid font/asset CORS issues):

```bash
npx serve .
# or
python3 -m http.server 8080
```

---

## Deployment

The site is deployed via **GitHub Pages** from the `main` branch. Every push to `main` is reflected on the live site automatically. No CI pipeline or build process is needed.

The live site is linked from the main FireForm repository as the canonical source for DPG documentation, the privacy policy, and terms of service.

---

## Contributing

Contributions to the website (copy improvements, accessibility fixes, new pages) are welcome. Please read the [Contributing Guide](https://github.com/fireform-core/fireform-backend/blob/development/CONTRIBUTING.md) and [Code of Conduct](https://github.com/fireform-core/fireform-backend/blob/development/CODE_OF_CONDUCT.md) in the main repository before submitting a pull request.

---

## License

This project is licensed under the **MIT License**. See [LICENSE](LICENSE) for details.

Inter is hosted locally under the [SIL Open Font License](assets/fonts/inter-license.txt). Interface icons are from [Lucide](assets/lucide-license.txt). Platform marks are from [Simple Icons](https://simpleicons.org/). Organization and product marks belong to their respective owners.
