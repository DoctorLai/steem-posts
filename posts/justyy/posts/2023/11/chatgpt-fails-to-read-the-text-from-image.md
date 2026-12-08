---
type: post
author: justyy
permlink: chatgpt-fails-to-read-the-text-from-image
title: ChatGPT Fails to Read the Text from Image
category: blog
tags: [blog, chatgpt, ocr, jpg2csv, text2csv, image2text, tools, agi]
created: '2023-11-18T19:56:09Z'
updated: '2023-11-18T19:57:09Z'
url: /blog/@justyy/chatgpt-fails-to-read-the-text-from-image
app: steemit/0.2
format: markdown
image: https://cdn.steemitimages.com/DQmXWmhi34ij8UD32M6YKkFwkP3NavbWY2rfTw8H2jSQcmM/image.png
children: 5
votes: 112
payout: 28.087
---

I wanted to scan a JPEG that contains a table into a CSV file, what is the quickest way? ChatGPT seems to fail the tasks, trying a few times, but can't read the data.

![image.png](https://cdn.steemitimages.com/DQmXWmhi34ij8UD32M6YKkFwkP3NavbWY2rfTw8H2jSQcmM/image.png)

The code from ChatGPT is:

```python
import pytesseract
from PIL import Image
import pandas as pd

# Load the image from file
image_path = '/mnt/data/image.png'
image = Image.open(image_path)

# Use tesseract to do OCR on the image
text = pytesseract.image_to_string(image)

# Since the user asked for a CSV, we will need to parse the text into a DataFrame and then save it as CSV
# First, we need to split the text into lines
lines = text.split('\n')

# Find the line that contains column headers to determine the structure of the table
column_headers = []
for line in lines:
    if 'Item No.' in line and 'Amount' in line:
        column_headers = line.split()
        break

# Check if column headers have been found
if column_headers:
    # Initialize a dictionary to hold our columns
    columns = {header: [] for header in column_headers}
    
    # Now go through all lines and if a line has the same number of elements as the headers, add it to columns
    for line in lines:
        elements = line.split()
        if len(elements) == len(column_headers):
            for header, element in zip(column_headers, elements):
                columns[header].append(element)
    
    # Convert the dictionary to a DataFrame
    df = pd.DataFrame(columns)
    
    # Save the DataFrame to a CSV file
    csv_path = '/mnt/data/extracted_table.csv'
    df.to_csv(csv_path, index=False)

    csv_path
else:
    'Could not find the column headers in the text.'

```

<img src="https://helloacm.com/wp-content/uploads/2017/10/whale-300x200.png" alt="Steem Blockchain" title="Steem Blockchain"/>

<h3><a href="https://steemyy.com/" rel="noopener" target="_blank">Steem</a> to the Moon🚀!</h3>
<ul>
<li>You can swap the STEEM/SBD to ETH (Ethereum) via <a href="https://steemyy.com/steem2eth.php" rel="noopener" target="_blank">steem2eth</a>!</li>
<li>You can swap the STEEM/SBD to Tether USDT (TRC-20) via <a href="https://steemyy.com/steem2usdt.php" rel="noopener" target="_blank">steem2usdt</a>!</li>
<li>You can swap the STEEM/SBD to TRX (TRON) via <a href="https://steemyy.com/steem2trx.php" rel="noopener" target="_blank">steem2trx</a>!</li>
<li>You can swap the STEEM/SBD to BTS (BitShares) via <a href="https://steemyy.com/steem2bts.php" rel="noopener" target="_blank">steem2bts</a>!</li>
<li>Register a free STEEM account at <a href="https://steemyy.com/reg.php" rel="noopener" target="_blank">SteemYY</a>!</li>
</ul>


<h4>ChatGPT Use Cases</h4>
<ul>
<li><a href="https://helloacm.com/how-chatgpt-solves-a-math-puzzle/" title="How ChatGPT Solves a Math Puzzle?">How ChatGPT Solves a Math Puzzle?</a></li>
<li><a href="https://helloacm.com/chatgpt-designs-a-health-check-tool-in-node-js-to-run-on-free-vps-instance/" title="ChatGPT Designs a Health Check Tool in Node.Js to Run on Free VPS Instance">ChatGPT Designs a Health Check Tool in Node.Js to Run on Free VPS Instance</a></li>
<li><a href="https://helloacm.com/chatgpt-4-uses-math-wolfram-plugin-to-solve-a-math-brain-teaser-question/" title="ChatGPT-4 uses Math Wolfram Plugin to Solve a Math Brain Teaser Question">ChatGPT-4 uses Math Wolfram Plugin to Solve a Math Brain Teaser Question</a></li>
<li><a href="https://helloacm.com/chatgpt-refactors-rewrites-the-code-using-promise-all-sending-requests-in-parallel/" title="ChatGPT Refactors/Rewrites the Code using Promise.All - Sending Requests in Parallel">ChatGPT Refactors/Rewrites the Code using Promise.All - Sending Requests in Parallel</a></li>
<li><a href="https://helloacm.com/chatgpt-use-case-a-good-personal-ai-assistant-to-help-you-write-emails/" title="ChatGPT Use Case: A Good Personal AI Assistant to Help You Write Emails">ChatGPT Use Case: A Good Personal AI Assistant to Help You Write Emails</a></li>
<li><a href="https://helloacm.com/programming-language-conversion-tool-based-on-chatgpt-ai/" title="Programming Language Conversion Tool based on ChatGPT AI">Programming Language Conversion Tool based on ChatGPT AI</a></li>
</ul>

<h4>ChatGPT - AGI (Artificial General Intelligence)</h4>
<ul>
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

<h4>ChatGPT Fails to</h4>
<ul>
<li><a href="https://steemit.com/blog/@justyy/chatgpt-fails-to-read-the-text-from-image" target=_blank rel=nofollow title="ChatGPT Fails to Read the Text from Image">ChatGPT Fails to Read the Text from Image</a></li>
</ul>
