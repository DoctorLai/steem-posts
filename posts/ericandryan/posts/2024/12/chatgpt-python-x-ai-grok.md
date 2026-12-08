---
type: post
author: ericandryan
permlink: chatgpt-python-x-ai-grok
title: '教娃编程之: ChatGPT写了一个Python交互程序调用x.ai的Grok大语言模型'
category: cn
tags: [cn, xai, grok, llm, youtube, video, blog]
created: '2024-12-06T16:25:48Z'
updated: '2024-12-06T16:25:48Z'
url: /cn/@ericandryan/chatgpt-python-x-ai-grok
app: steemit/0.2
format: markdown
image: https://img.youtube.com/vi/OgugJFskWd8/0.jpg
children: 2
votes: 70
payout: 24.431
---

https://www.youtube.com/embed/OgugJFskWd8

视频：<a href="https://www.youtube.com/watch?v=OgugJFskWd8" title="ChatGPT writes a Python Script to Interact with Grok LLM from x.ai (Free $25 Credit) | 调用x.ai的Grok" rel="noopener nofollow " target="_blank">油管/Youtube</a> | <a href="https://www.bilibili.com/video/BV1SS6cYfEWU/" title="教娃编程之: ChatGPT写了一个Python交互程序调用x.ai的Grok大语言模型" rel="noopener nofollow " target="_blank">B站/小破站</a> | 微博视频 | 西瓜视频 | <a href="https://weixin.qq.com/sph/AJx0bNoac" title="教娃编程之: ChatGPT写了一个Python交互程序调用x.ai的Grok大语言模型" rel="noopener nofollow " target="_blank">微信视频号</a> | X/推特 | <a href="https://www.xiaohongshu.com/explore/674cd0b70000000002038c76?xsec_token=GBG1O4gMpAtE61hhr1UYELo_LBHL8A8M4XMYc5K2u21SM%3D&xsec_source=pc_creatormng" title="教娃编程之调用x.ai的Grok大语言模型" rel="noopener nofollow " target="_blank">小红书</a>

<h3>马斯克的x.ai到年底有免费的25美元的credit可以使用Grok大语言模型</h3>
前不久（今年初），<a href="https://justyy.com/archives/66401" title="Elon Musk的SpaceX在2024年下半年实现火箭回收用筷子夹住">伊隆·马斯克</a>/Elon Musk的X公司<a href="https://github.com/xai-org/grok-1" title="开源了Grok大语言模型" rel="noopener" target="_blank">开源了Grok大语言模型</a>，并且给免费提供了25美元的credit可以调用。可以在其官网<a href="https://x.ai/" title="X AI" rel="noopener nofollow " target="_blank">x.ai</a>注册一个帐号，申请API KEY即可，官网还贴心的的给出了调用的例子。

<pre lang=bash>
curl https://api.x.ai/v1/chat/completions -H "Content-Type: application/json" -H "Authorization: Bearer xai-......" -d '{
  "messages": [
    {
      "role": "system",
      "content": "You are a test assistant."
    },
    {
      "role": "user",
      "content": "Testing. Just say hi and hello world and nothing else."
    }
  ],
  "model": "grok-beta",
  "stream": false,
  "temperature": 0
}'
</pre>

孩子们由于未成年，所以无法申请ChatGPT、X AI等大语言模式的帐号，平时他们只能在免费的微软<a href="https://justyy.com/archives/62449" title="妥妥的”被动”收入: 用微软Edge浏览器+必应Bing搜索挣Microsoft Rewards Points点数">冰/BING</a>搜索引擎上使用集成的免费Copilot。不过今天听弟弟说，ChatGPT现在已经不需要登陆就可以使用，不过他说这个版本有点受限制。

平均长度来算的话，一句话的Prompt大概是0.0012美元。当然越长的句子花费越贵，毕竟价格是按Token来算的。可以粗略的估计一个单词是一个Token。
<a href="https://justyy.com/wp-content/uploads/2024/12/x.ai-usage.jpg"><img src="https://justyy.com/wp-content/uploads/2024/12/x.ai-usage.jpg" alt="目测每条Prompt的费用是0.0012美元，25美元可以使用大概2万次" width="1302" height="1008" class="size-full wp-image-66776" /></a> 
目测每条Prompt的费用是0.0012美元，25美元可以使用大概2万次

<a href="https://justyy.com/wp-content/uploads/2024/12/x.ai-free-25-credit.jpg"><img src="https://justyy.com/wp-content/uploads/2024/12/x.ai-free-25-credit.jpg" alt="每个帐号有免费的25美元API费用" width="1304" height="702" class="size-full wp-image-66775" /></a> 
每个帐号有免费的25美元API费用

<a href="https://justyy.com/wp-content/uploads/2024/12/x.ai-dashboard.jpg"><img src="https://justyy.com/wp-content/uploads/2024/12/x.ai-dashboard.jpg" alt="X.AI 的API网站界面" width="1300" height="1033" class="size-full wp-image-66774" /></a> 
X.AI 的API网站界面

<a href="https://justyy.com/wp-content/uploads/2024/12/x.ai-api-models.jpg"><img src="https://justyy.com/wp-content/uploads/2024/12/x.ai-api-models.jpg" alt="API 的 X AI 模型：grok-beta 和 grok-vision-beta" width="1310" height="713" class="size-full wp-image-66773" /></a> 
API 的 X AI 模型：grok-beta 和 grok-vision-beta

<a href="https://justyy.com/wp-content/uploads/2024/12/grok-x-ai-api-keys.jpg"><img src="https://justyy.com/wp-content/uploads/2024/12/grok-x-ai-api-keys.jpg" alt="由 X AI 为 Grok LLM 创建 API 密钥。 Create API Keys for Grok LLM by X AI." width="1299" height="507" class="size-full wp-image-66772" /></a> 
由 X AI 为 Grok LLM 创建 API 密钥。 Create API Keys for Grok LLM by X AI.

<h3>ChatGPT写了一个Python交互程序调用x.ai的Grok大语言模型</h3>
反正是免费的25美元，于是想着给娃做一个简单的PYTHON程序，然后人机交互，每次调用x.ai的Grok大语言模式，也正好让娃学一学实际的编程应用。于是让ChatGPT写了个程序，这种简单的程序ChatGPT基本上是Bug Free，生成的<a href="https://justyy.com/archives/66149" title="迭代幂运算/重幂的介绍与其Python代码实现">代码</a>拿来就能用。

<pre lang=py>
import requests
import json

api_key = "x_ai ..."

# Define the API endpoint and headers
url = "https://api.x.ai/v1/chat/completions"
headers = {
    "Content-Type": "application/json",
    f"Authorization": "Bearer {api_key}",
}

# Define a system message for context
system_message = {"role": "system", "content": "You are a test assistant."}

print("Welcome to the Grok, an AI chatbot. Type 'bye' to exit.\n")

while True:
    # Prompt the user for input
    user_input = input("You: ").strip()

    # Check if the user wants to exit
    if user_input.lower() == "bye":
        print("Goodbye!")
        break

    if user_input == "":
        continue

    # Define the payload
    payload = {
        "messages": [
            system_message,
            {"role": "user", "content": user_input}
        ],
        "model": "grok-beta",
        "stream": False,
        "temperature": 0
    }

    try:
        # Make the request
        response = requests.post(url, headers=headers, json=payload)

        # Check the response status
        if response.status_code == 200:
            data = response.json()
            assistant_response = data["choices"][0]["message"]["content"]
            print(f"Grok: {assistant_response}\n")
        else:
            print(f"Error: {response.status_code} - {response.text}")
    except Exception as e:
        print(f"An error occurred: {e}")
</pre>

之后 简单做了些修改，比如避免空的<a href="https://justyy.com/archives/61659" title="我儿子也会 Prompt Engineering">Prompt</a>，并且用strip函数去除句首和句尾的空格。娃使用的是Mac苹果电脑，还得在Terminal装个Homebrew，然后安装Python，并且用 pip3 install requests 安装上请求包，就可以使用了。

<a href="https://justyy.com/wp-content/uploads/2024/12/x-ai-prompt-python-2024-12-01-12.53.31-scaled.jpg"><img src="https://justyy.com/wp-content/uploads/2024/12/x-ai-prompt-python-2024-12-01-12.53.31-scaled.jpg" alt="虽然界面有点素，也就是个简单的终端，但是对于孩子来说已经是个很强大的软件了。" width="2048" height="1152" class="size-full wp-image-66778" /></a> 
虽然界面有点素，也就是个简单的终端，但是对于孩子来说已经是个很强大的软件了。

<a href="https://justyy.com/wp-content/uploads/2024/12/kid-plays-x-ai-grok-llm-2024-12-01-12.53.26-scaled.jpg"><img src="https://justyy.com/wp-content/uploads/2024/12/kid-plays-x-ai-grok-llm-2024-12-01-12.53.26-scaled.jpg" alt="弟弟在苹果电脑上成功跑起了x.ai的大语言模式 Grok" width="2048" height="1152" class="size-full wp-image-66777" /></a>
 弟弟在苹果电脑上成功跑起了x.ai的大语言模式 Grok

英文：<a href="https://helloacm.com/chatgpt-writes-a-python-script-to-interact-with-grok-llm-from-x-ai-free-25-credit/" title="ChatGPT writes a Python Script to Interact with Grok LLM from x.ai (Free $25 Credit)">ChatGPT writes a Python Script to Interact with Grok LLM from x.ai (Free $25 Credit)</a>

同步到<a href="https://justyy.com/archives/66769">博客</a>
