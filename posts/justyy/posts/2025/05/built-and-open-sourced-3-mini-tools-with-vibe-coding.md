---
type: post
author: justyy
permlink: built-and-open-sourced-3-mini-tools-with-vibe-coding
title: Built and Open-Sourced 3 Mini Tools with Vibe Coding
category: blog
tags: [blog, vibecoding, ai, coding, development, softwareengineer]
created: '2025-05-15T19:44:57Z'
updated: '2025-05-15T19:44:57Z'
url: /blog/@justyy/built-and-open-sourced-3-mini-tools-with-vibe-coding
app: steemit/0.2
format: markdown
image: https://helloacm.com/wp-content/uploads/2025/05/yaml-json-converter.png
children: 0
votes: 151
payout: 22.117
---

Recently, I used ChatGPT-4o and o4-mini to quickly build and open-source three handy tools. The motivation was simple—every time I needed to convert YAML/JSON or do Base64 encoding, I found myself Googling for some online tools. Then I thought, why not just build my own?

At the same time, I’ve been learning frontend development with React, so it felt like the perfect opportunity to put that into practice.

So I basically played the role of a product manager—gave my requirements to <a href="https://helloacm.com/why-and-how-you-should-stop-the-chatgpt-and-bytedance-bots-crawling-your-pages/" title="Why and How You Should Stop the ChatGPT and Bytedance Bots Crawling Your Pages?">ChatGPT</a>, and it quickly set up the entire framework for me. That included project scaffolding, unit testing, ESLint (which I later replaced with Prettier), README docs, and even CI/CD with GitHub Actions for automated testing and deployment.

All three tools are deployed on <a href="https://helloacm.com/how-to-setup-and-create-github-pages-serverless-static-apps/" title="How to Setup and Create GitHub Pages (Serverless Static Apps)">GitHub Pages</a>—fully open-source, with tests and documentation. They’re small, but complete. And since they’re static web tools, there’s no need for a backend server at all.

<h4>YAML/JSON Converter</h4>
A simple and clean tool for converting between YAML and JSON formats. It supports both prettified and minified output.

[caption id="attachment_156997" align="alignnone" width="1321"]<a href="https://helloacm.com/from-idea-to-github-pages-building-tools-with-ai-and-vibe-coding/yaml-json-converter/" rel="attachment wp-att-156997"><img src="https://helloacm.com/wp-content/uploads/2025/05/yaml-json-converter.png" alt="Yaml Json Converter (Vibe Coding), React Js Web App" width="1321" height="867" class="size-full wp-image-156997" /></a> Yaml Json Converter (Vibe Coding), React Js Web App[/caption]

<a href="https://github.com/DoctorLai/yaml-json-converter" title="yaml-json-converter Github Repo" target=_blank>Github Repo</a> | <a href="https://doctorlai.github.io/yaml-json-converter/" title="yaml-json-converter Github Pages Tool" target=_blank>Github Pages Tool</a>

<h4>Base64 Encoder/Decoder</h4>
Supports both plain text and file encoding/decoding. You can drop in a file to get a Base64 string, or paste a Base64 string to recover the original file.

[caption id="attachment_156998" align="alignnone" width="1236"]<a href="https://helloacm.com/from-idea-to-github-pages-building-tools-with-ai-and-vibe-coding/base64-converter/" rel="attachment wp-att-156998"><img src="https://helloacm.com/wp-content/uploads/2025/05/base64-converter.png" alt="Base 64 Converter (Vibe Coding), React Js Web App" width="1236" height="662" class="size-full wp-image-156998" /></a> Base 64 Converter (Vibe Coding), React Js Web App[/caption]

<a href="https://github.com/DoctorLai/base64-converter" title="base64-converter Github Repo" target=_blank>Github Repo</a> | <a href="https://doctorlai.github.io/base64-converter/" title="base64-converter Github Pages Tool" target=_blank>Github Pages Tool</a>

<h4>ROT47 Obfuscation Tool</h4>
ROT47 is a reversible character substitution cipher—just like XOR, applying it twice gives you back the original text. Fun for light obfuscation.

[caption id="attachment_156999" align="alignnone" width="900"]<a href="https://helloacm.com/from-idea-to-github-pages-building-tools-with-ai-and-vibe-coding/rot47-converter/" rel="attachment wp-att-156999"><img src="https://helloacm.com/wp-content/uploads/2025/05/rot47-converter.png" alt="ROT47 Ciper Converter (Vibe Coding), React Js Web App" width="900" height="574" class="size-full wp-image-156999" /></a> ROT47 Ciper Converter (Vibe Coding), React Js Web App[/caption]

<a href="https://github.com/DoctorLai/rot47-converter" title="rot47-converter Github Repo" target=_blank>Github Repo</a> | <a href="https://doctorlai.github.io/rot47-converter/" title="rot47-converter Github Pages Tool" target=_blank>Github Pages Tool</a>

<h3>The Barrier to Entry for Programming Is Dropping</h3>
AI is evolving at an insane pace. It writes better code now, and with much higher accuracy. Even if there are bugs, you can just copy-paste the error into ChatGPT and get a fix. In many cases, you no longer need to know how to write code line by line—just understand the requirement and know how to communicate clearly with AI.

For me, starting a new project used to be the hardest part—it's often the biggest source of procrastination. But that’s exactly what ChatGPT excels at: bootstrapping boilerplate code. It significantly boosts <a href="https://codingforspeed.com/measuring-developer-productivity/" title="productivity" rel="noopener" target="_blank">productivity</a> by removing the friction from getting started.

I now rely on AI daily. It’s become a habit. I hardly Google things anymore—if I run into a problem, I just ask ChatGPT.

<h3>Vibe Coding: Letting the AI Handle the Details</h3>
"Vibe Coding" is a hot trend this year. The idea is: describe what you want in natural language, and let the AI write the code. It’s an AI-assisted coding practice where large language models (LLMs) take care of the implementation, while you guide the direction.

<blockquote>
Andrej Karpathy (2025)

TLDR; Vibe coding is the emerging practice of building software by describing what you want in plain language - and letting AI handle the code and test.
</blockquote>

I noticed I’m increasingly coding in this way—if there's a bug, I throw the stack trace into ChatGPT. While this is super efficient, it does take away some of the thinking process and the fun of debugging.

There are now tools built specifically for Vibe Coding—like Cursor, or AI Agents in <a href="https://helloacm.com/work-everywhere-build-a-serverless-visual-studio-code-in-browser-using-railway/" title="Work Everywhere: Build a Serverless Visual Studio Code in Browser using Railway">VSCode</a>. Just tell the agent what you want, and it’ll scaffold your project or write the logic for you. Your role shifts to reviewing and approving its changes—or asking it to tweak things further.

Isn’t that basically what a product manager does?

<h3>Entry-Level Developers Might Be at Risk</h3>
The most important thing now is to know how to use AI tools to improve your <a href="https://codingforspeed.com/maximizing-dev-productivity/" title="productivity" rel="noopener" target="_blank">productivity</a>. Just following tutorials and copying code is no longer enough.

You need to think more, design more, and learn how to work with AI, not against it.

AI can be a superpower—but only if you learn how to wield it. While the definition of “coding” may be changing, the essence of solving problems remains the same.

What is more important for Software Engineer? Probably creativity, execution, debugging and solving problems and knowing how to talk to AI (asking AI to do the work).

<h4>ChatGPT Use Cases</h4>
<ul>
<li><a href="https://helloacm.com/chatgpt-writes-a-python-script-to-interact-with-grok-llm-from-x-ai-free-25-credit/" title="ChatGPT writes a Python Script to Interact with Grok LLM from x.ai (Free $25 Credit)">ChatGPT writes a Python Script to Interact with Grok LLM from x.ai (Free $25 Credit)</a></li>
<li><a href="https://helloacm.com/chatgpt-use-case-for-software-engineer-review-pull-requests-code-reviews/" title="ChatGPT Use Case for Software Engineer: Review Pull Requests (Code Reviews)">ChatGPT Use Case for Software Engineer: Review Pull Requests (Code Reviews)</a></li>
<li><a href="https://helloacm.com/how-chatgpt-solves-a-math-puzzle/" title="How ChatGPT Solves a Math Puzzle?">How ChatGPT Solves a Math Puzzle?</a></li>
<li><a href="https://helloacm.com/chatgpt-designs-a-health-check-tool-in-node-js-to-run-on-free-vps-instance/" title="ChatGPT Designs a Health Check Tool in Node.Js to Run on Free VPS Instance">ChatGPT Designs a Health Check Tool in Node.Js to Run on Free VPS Instance</a></li>
<li><a href="https://helloacm.com/chatgpt-4-uses-math-wolfram-plugin-to-solve-a-math-brain-teaser-question/" title="ChatGPT-4 uses Math Wolfram Plugin to Solve a Math Brain Teaser Question">ChatGPT-4 uses Math Wolfram Plugin to Solve a Math Brain Teaser Question</a></li>
<li><a href="https://helloacm.com/chatgpt-refactors-rewrites-the-code-using-promise-all-sending-requests-in-parallel/" title="ChatGPT Refactors/Rewrites the Code using Promise.All - Sending Requests in Parallel">ChatGPT Refactors/Rewrites the Code using Promise.All - Sending Requests in Parallel</a></li>
<li><a href="https://helloacm.com/chatgpt-use-case-a-good-personal-ai-assistant-to-help-you-write-emails/" title="ChatGPT Use Case: A Good Personal AI Assistant to Help You Write Emails">ChatGPT Use Case: A Good Personal AI Assistant to Help You Write Emails</a></li>
<li><a href="https://helloacm.com/programming-language-conversion-tool-based-on-chatgpt-ai/" title="Programming Language Conversion Tool based on ChatGPT AI">Programming Language Conversion Tool based on ChatGPT AI</a></li>
<li><a href="https://steemit.com/blog/@justyy/chatgpt4-integrated-with-dall-e-generate-a-merry-christmas-theme-girl-in-red-dress" title="ChatGPT4: integrated with  DALL.E: Generate a Merry Christmas theme girl in Red Dress">ChatGPT4: integrated with  DALL.E: Generate a Merry Christmas theme girl in Red Dress</a></li>
<li><a href="https://steemit.com/blog/@justyy/have-you-started-using-chatgpt-4o" title="Have you started using ChatGPT-4o?">Have you started using ChatGPT-4o?</a></li>
<li><a href="https://helloacm.com/from-idea-to-github-pages-building-tools-with-ai-and-vibe-coding/" title="From Idea to GitHub Pages: Building Tools with AI and Vibe Coding">From Idea to GitHub Pages: Building Tools with AI and Vibe Coding</a></li>
</ul>

<h4>ChatGPT - AGI (Artificial General Intelligence)</h4>
<ul>
<li><a href="https://helloacm.com/blog-traffic-declines-after-chatgpt-is-widely-adopted/" title="Blog Traffic Declines after ChatGPT is Widely Adopted">Blog Traffic Declines after ChatGPT is Widely Adopted</a></li>
<li><a href="https://helloacm.com/what-is-going-to-be-the-next-trend-in-technology-in-the-next-10-years/" title="What is going to be the next trend in technology in the next 10 years?">What is going to be the next trend in technology in the next 10 years?</a></li>
<li><a href="https://helloacm.com/asking-chatgpt-the-price-of-a-bitcoin-does-chatgpt-predict-or-estimate/" title="Asking ChatGPT the Price of a Bitcoin (Does ChatGPT Predict or Estimate?)">Asking ChatGPT the Price of a Bitcoin (Does ChatGPT Predict or Estimate?)</a></li>
<li><a href="https://helloacm.com/on-waiting-list-of-chatgpt-4-api/" title="On Waiting List of ChatGPT 4 API">On Waiting List of ChatGPT 4 API</a></li>
<li><a href="https://helloacm.com/the-system-design-of-steem-blockchain-bots/" title="The System Design of Steem Blockchain (ChatGPT DApps) Bots">The System Design of Steem Blockchain (ChatGPT DApps) Bots</a></li>
<li><a href="https://helloacm.com/integrating-chatgpt-prompt-ai-to-steem-blockchain/" title="Integrating ChatGPT Prompt AI to STEEM blockchain">Integrating ChatGPT Prompt AI to STEEM blockchain</a></li>
<li><a href="https://helloacm.com/chatgpt-gives-a-correct-leetcode-solution-rust-binary-search-algorithm-after-several-attempts/" title="ChatGPT Gives a Correct Leetcode Solution (Rust: Binary Search Algorithm) after Several Attempts">ChatGPT Gives a Correct Leetcode Solution (Rust: Binary Search Algorithm) after Several Attempts</a></li>
<li><a href="https://helloacm.com/chatgpt-fails-to-solve-the-sudoku/" title="ChatGPT Fails to Solve the Sudoku">ChatGPT Fails to Solve the Sudoku</a></li>
<li><a href="https://helloacm.com/openai-text-classifier-fails-to-detect-chatgpt-text/" title="OpenAI Text Classifier Fails to Detect ChatGPT Text">OpenAI Text Classifier Fails to Detect ChatGPT Text</a></li>
<li><a href="https://helloacm.com/quantum-computing-in-simple-terms-chatgpt-vs-notion-ai/" title="Quantum Computing in Simple Terms (ChatGPT vs Notion AI)">Quantum Computing in Simple Terms (ChatGPT vs Notion AI)</a></li>
<li><a href="https://helloacm.com/how-chatgpt-impacts-ugc-user-generate-content/" title="How ChatGPT Impacts UGC (User Generate Content)?">How ChatGPT Impacts UGC (User Generate Content)?</a></li>
<li><a href="https://helloacm.com/the-young-prompt-engineers/" title="The Young Prompt Engineers">The Young Prompt Engineers</a></li>
</ul>

<h4>Grok 3 AI</h4>
<ul>
<li><a href="https://helloacm.com/ai-transforms-photos-into-ghibli-style-chatgpt-4o-costs-money-but-heres-a-free-method/" title="AI Transforms Photos into Ghibli Style? ChatGPT-4o Costs Money, But Here's a Free Method!">AI Transforms Photos into Ghibli Style? ChatGPT-4o Costs Money, But Here's a Free Method!</a></li>
</ul>

<h4>ChatGPT Fails to</h4>
<ul>
<li><a href="https://steemit.com/blog/@justyy/chatgpt-fails-to-read-the-text-from-image" target=_blank rel=nofollow title="ChatGPT Fails to Read the Text from Image">ChatGPT Fails to Read the Text from Image</a></li>
<li><a href="https://steemit.com/blog/@justyy/chatgpt-ai-is-not-able-to-solve-this-math-problem-rhombus-inside-sqaure" target=_blank rel=nofollow title="ChatGPT AI is not able to solve this Math Problem: Rhombus inside Sqaure">ChatGPT AI is not able to solve this Math Problem: Rhombus inside Sqaure</a></li>
</ul>



![image.png](https://cdn.steemitimages.com/DQmcxoTskKYK2vTNZxuSMbHsGeiBhtbW8iGcTvg7Hiqa1km/image.png)

![](https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png)
## [Steem to the Moon🚀!](https://steemyy.com)
- **You can rent Steem Power via [rentsp](https://steemyy.com/rent-sp.php)!**
- You can swap the TRON:TRX/USDT/USDD to STEEM via [tron2steem](https://steemyy.com/tron2steem.php)!
- You can swap the STEEM/SBD to SUI via [steem2sui](https://steemyy.com/steem2sui.php)!
- You can swap the STEEM/SBD to SOL Solana via [steem2sol](https://steemyy.com/steem2sol.php)!
- You can swap the STEEM/SBD to ETH Ethereum via [steem2eth](https://steemyy.com/steem2eth.php)!
- You can swap the STEEM/SBD to Tether USDT (TRC-20) via [steem2usdt](https://steemyy.com/steem2usdt.php)!
- You can swap the STEEM/SBD to TRX (TRON) via [steem2trx](https://steemyy.com/steem2trx.php)!
- You can swap the STEEM/SBD to BTS (BitShares) via [steem2bts](https://steemyy.com/steem2bts.php)!
- Register a free STEEM account at [SteemYY](https://steemyy.com/reg.php)!
- [Steem Block Explorer](https://steemyy.com/block.php)
- ChatGPT/Steem Integration: [You can type !ask command to invoke ChatGPT](https://helloacm.com/integrating-chatgpt-prompt-ai-to-steem-blockchain/)
- [Steem Witness Table and API](https://steemyy.com/witness-ranking/)
- Other [Steem Tools](https://steemyy.com/list-of-tools.php)
