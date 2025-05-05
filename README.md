<h1 align="center">Frontend tutorial project: "Last_Breath"</h1>

<a name="summary">
  <details>
    <summary>Еable of contents</summary>
    <ol>
      <li><a href="#project-description">Description of the project and its purpose</a></li>
      <li><a href="#technologies">Technology stack</a></li>
      <li><a href="#installation">Installing and running the application in a local repository, operation</a></li>
      <ul>
        <li><a href="#scripts">Available Scripts</a></li>
        <li><a href="#setup">Setup & Run Locally</a></li>
        <li><a href="#api">Getting API client data</a></li>
      </ul>
    </ol>
  </details>
</a>

<a name="project-description"><h2>1. Description of the project and its purpose</h2></a>
This project work was completed as part of the RS School course <a href="https://rs.school/"></a>. A learning project built using React and Vite. This is a single-page application (SPA) that supports user registration, authentication, profile editing, and photo card management. Developed as part of the Yandex Practicum curriculum.
Project Goals:

<ul>
  <li>Strengthen skills in React and Vite development</li>
  <li>Practice writing clean, typed code using TypeScript</li>
  <li>Learn to use automation tools (ESLint, Prettier, Husky, lint-staged)</li>
  <li>Configure a modern development environment for frontend projects</li>
  <li>Prepare for teamwork and collaborative coding</li>
 </ul>

<h4>Link to layout:
<a href="https://www.figma.com/design/P4ncEEvb8RZxhm7vaQNhZG/eCommerce-Template---Tech-Store--Community-?node-id=63-1059&t=yW374HW1S2KauAMx-0">https://www.figma.com/design/</a>
<br>
<br>
<a href="https://github.com/internMichael-JS/eCommerce-Application/">Link to project: https://github.com/internMichael-JS/eCommerce-Application/</a></h4>

<div align="right">(<a href="#summary">to the table of contents</a>)</div>

<a name="technologies"><h2>2. Technology stack</h2></a>
<span>
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React Logo">
  <img src="https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white" alt="React Router Logo">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3 Logo">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5 Logo">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript Logo">
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite Logo">
  <img src="https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white" alt="Vitest Logo">
  <img src="https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" alt="ESLint Logo">
  <img src="https://img.shields.io/badge/Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=white" alt="Prettier Logo">
  <img src="https://img.shields.io/badge/Stylelint-263238?style=for-the-badge&logo=stylelint&logoColor=white" alt="Stylelint Logo">
  <img src="https://img.shields.io/badge/Husky-000000?style=for-the-badge&logo=github&logoColor=white" alt="Husky Logo">
  <img src="https://img.shields.io/badge/Dotenv-ECD53F?style=for-the-badge&logo=dotenv&logoColor=black" alt="Dotenv Logo">
  <img src="https://img.shields.io/badge/SASS-CC6699?style=for-the-badge&logo=sass&logoColor=white" alt="Sass Logo">
</span>

<div align="right">(<a href="#summary">to the table of contents</a>)</div>

<a name="installation"><h2>3. Installing and running the application in a local repository, operation</h2></a>

<a name="scripts"><h3>Available Scripts</h3></a>

<ul>
  <li>
    <code>npm run dev</code> – Starts the development server using Vite.
  </li>
  <li>
    <code>npm run build</code> – Compiles TypeScript and builds the project for production.
  </li>
  <li>
    <code>npm run preview</code> – Previews the production build locally.
  </li>
  <li>
    <code>npm run lint</code> – Runs ESLint to analyze code for problems.
  </li>
  <li>
    <code>npm run lint:fix</code> – Automatically fixes linting errors using ESLint.
  </li>
   <li>
    <code>npm run format</code> – Formats all files using Prettier.
  </li>
  <li>
    <code>npm run format:check</code> – Lists files with formatting differences (without applying changes).
  </li>
  <li>
    <code>npm run stylelint</code> – Checks all CSS and SCSS files for style issues.
  </li>
  <li>
    <code>npm run stylelint:fix</code> – Automatically fixes style issues in CSS and SCSS files.
  </li>
  <li>
    <code>npm run prepare</code> – Prepares the project for Husky Git hooks.
  </li>
  <li>
    <code>npm run test</code> – Run tests using Vitest.
  </li>
  <li>
    <code>npm run precommit</code> – Run lint-staged before commit.
  </li>
</ul>

<div align="right">(<a href="#summary">to the table of contents</a>)</div>

<a name="setup"><h3>Setup & Run Locally</h3></a>

<ol>
  <li>
    <strong>Clone the repository:</strong>
    <pre><code>git clone https://github.com/internMichael-JS/eCommerce-Application.git
    cd eCommerce-Application</code></pre>
  </li>
  <li>
    <strong>Install dependencies:</strong>
    <pre><code>npm install</code></pre>
  </li>
  <li>
    <strong>Create <code>.env</code> file:</strong>
    <pre><code>CTP_API_URL=https://api.europe-west1.gcp.commercetools.com</code></pre>
  </li>
  <li>
    <strong>Run in development mode:</strong>
    <pre><code>npm run dev</code></pre>
  </li>
  <li>
    <strong>Build for production:</strong>
    <pre><code>npm run build</code></pre>
  </li>
  <li>
    <strong>Preview build locally:</strong>
    <pre><code>npm run preview</code></pre>
  </li>
</ol>

<div align="right">(<a href="#summary">to the table of contents</a>)</div>

<a name="api"><h3>Getting API client data</h3></a>

<ul>
  <li>Subscribe to Composable Commerce.</li>
  <li>In the Merchant Center, click Settings &gt; Developer settings.</li>
  <li>
    On the API clients tab, click Create new API client:
    <ul>
      <li>Enter a name for your API client.</li>
      <li>Select the scopes for your API Client.</li>
    </ul>
  </li>
  <li>Click Create API client.</li>
  <li>From the drop-down, select Environment Variables (.env) and click the download icon.</li>
  <li>Add the downloaded <code>.env</code> file to the project.</li>
</ul>

<div align="right">(<a href="#summary">to the table of contents</a>)</div>
